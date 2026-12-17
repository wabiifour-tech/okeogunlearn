"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Narration controller — the AI Classroom's voice.
 *
 * Uses the browser's built-in SpeechSynthesis (zero API cost, works offline)
 * with a configurable voice-preference chain (default: en-NG first, i.e.
 * Nigerian English, then en-GB / en-US / any English). If the device has no
 * speech engine, the classroom falls back to timed captions so playback
 * still works everywhere.
 *
 * An optional instructor-supplied studio-audio URL can replace synthesis
 * entirely (the <audio> element is controlled by the same play/pause/speed
 * interface).
 */

export type NarrationOptions = {
  voicePref: string; // e.g. "en-NG"
  audioUrl?: string | null;
};

function pickVoice(voices: SpeechSynthesisVoice[], pref: string): SpeechSynthesisVoice | null {
  if (voices.length === 0) return null;
  const prefNorm = pref.toLowerCase();
  const exact = voices.find((v) => v.lang.toLowerCase().replace("_", "-") === prefNorm);
  if (exact) return exact;
  const prefLang = prefNorm.split("-")[0];
  const chain = [`${prefLang}-ng`, "en-ng", "en-gb", "en-us", "en-gb", "en"];
  for (const lang of chain) {
    const v = voices.find((voice) => voice.lang.toLowerCase().replace("_", "-").startsWith(lang.slice(0, lang.length)));
    if (v) return v;
  }
  return voices[0] ?? null;
}

function splitSentences(text: string): string[] {
  const chunks = text
    .split(/(?<=[.!?;:])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  return chunks.length ? chunks : [text];
}

export function useNarration({ voicePref, audioUrl }: NarrationOptions) {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [supported, setSupported] = useState(true);
  const [spokenChunk, setSpokenChunk] = useState(-1); // index of sentence being spoken
  const [hasAudioTrack, setHasAudioTrack] = useState(Boolean(audioUrl));
  const rateRef = useRef(1);
  const tokenRef = useRef(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const chunksRef = useRef<string[]>([]);
  const chunkIdxRef = useRef(0);
  const endedRef = useRef<(() => void) | null>(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!("speechSynthesis" in window)) {
      setSupported(false);
      setHasAudioTrack(Boolean(audioUrl));
      return;
    }
    const load = () => setVoices(window.speechSynthesis.getVoices());
    load();
    window.speechSynthesis.onvoiceschanged = load;
    return () => {
      window.speechSynthesis.onvoiceschanged = null;
      window.speechSynthesis.cancel();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const clearTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  /** Timed fallback: advance sentence-by-sentence on an interval. */
  const startTimed = useCallback((chunks: string[], rate: number, onEnded: () => void) => {
    clearTimer();
    const tick = () => {
      if (pausedRef.current) return;
      chunkIdxRef.current += 1;
      if (chunkIdxRef.current >= chunks.length) {
        clearTimer();
        setSpokenChunk(-1);
        endedRef.current?.();
        endedRef.current = null;
        return;
      }
      setSpokenChunk(chunkIdxRef.current);
    };
    const perChunk = Math.max(1400, (chunks[chunkIdxRef.current]?.length ?? 80) * 55 / rate);
    timerRef.current = setInterval(tick, perChunk);
  }, []);

  /** Speech-synthesis path: queue one utterance per sentence. */
  const speakWithoutAudio = useCallback(
    (text: string, rate: number, finish: () => void) => {
      const chunks = splitSentences(text);
      chunksRef.current = chunks;
      chunkIdxRef.current = 0;
      setSpokenChunk(0);

      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        startTimed(chunks, rate, finish);
        return;
      }

      // Some environments expose the API but ship no voices (headless, kiosk
      // browsers) — utterances would error instantly and skip whole scenes.
      // Pace by timer instead so captions remain readable.
      const available = window.speechSynthesis.getVoices();
      if (!available || available.length === 0) {
        startTimed(chunks, rate, finish);
        return;
      }

      const voice = pickVoice(available, voicePref);
      chunks.forEach((chunk, i) => {
        const u = new SpeechSynthesisUtterance(chunk);
        if (voice) u.voice = voice;
        u.lang = voice?.lang ?? voicePref;
        u.rate = Math.min(2, Math.max(0.5, rate));
        u.pitch = 1;
        u.onstart = () => {
          chunkIdxRef.current = i;
          setSpokenChunk(i);
        };
        if (i === chunks.length - 1) {
          u.onend = finish;
          u.onerror = finish;
        }
        window.speechSynthesis.speak(u);
      });
    },
    [startTimed, voicePref],
  );

  const speak = useCallback(
    (text: string, rate: number, onEnded: () => void) => {
      // Invalidate any previous narration first (stale onend/onerror callbacks
      // from cancelled utterances must not advance the classroom).
      tokenRef.current += 1;
      const token = tokenRef.current;
      const finish = () => {
        if (tokenRef.current !== token) return; // stale
        tokenRef.current += 1;
        endedRef.current = null;
        setSpokenChunk(-1);
        onEnded();
      };

      clearTimer();
      endedRef.current = null;
      pausedRef.current = false;
      rateRef.current = rate;
      try {
        window.speechSynthesis?.cancel();
      } catch { /* ignore */ }
      audioRef.current?.pause();
      endedRef.current = onEnded;
      setSpokenChunk(0);

      if (audioUrl) {
        let el = audioRef.current;
        if (!el) {
          el = new Audio();
          audioRef.current = el;
        }
        el.src = audioUrl;
        el.playbackRate = rate;
        el.onended = finish;
        el.play().catch(() => {
          if (tokenRef.current !== token) return;
          // autoplay blocked or file missing → fall back to synthesis/timer
          setHasAudioTrack(false);
          if ("speechSynthesis" in window) {
            speakWithoutAudio(text, rate, finish);
          } else {
            const chunks = splitSentences(text);
            chunksRef.current = chunks;
            chunkIdxRef.current = 0;
            startTimed(chunks, rate, finish);
          }
        });
        return;
      }

      speakWithoutAudio(text, rate, finish);
    },
    [audioUrl, startTimed],
  );

  const pause = useCallback(() => {
    pausedRef.current = true;
    try {
      window.speechSynthesis?.pause();
    } catch { /* ignore */ }
    audioRef.current?.pause();
  }, []);

  const resume = useCallback(() => {
    pausedRef.current = false;
    try {
      window.speechSynthesis?.resume();
    } catch { /* ignore */ }
    audioRef.current?.play().catch(() => {});
  }, []);

  const stop = useCallback(() => {
    pausedRef.current = false;
    endedRef.current = null;
    clearTimer();
    try {
      window.speechSynthesis?.cancel();
    } catch { /* ignore */ }
    audioRef.current?.pause();
    setSpokenChunk(-1);
  }, []);

  return {
    speak,
    pause,
    resume,
    stop,
    supported,
    voices,
    spokenChunk,
    hasAudioTrack,
    audioEl: audioRef,
    setHasAudioTrack,
  };
}
