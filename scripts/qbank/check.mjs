// Self-check tool: `node scripts/qbank/check.mjs <slug>` (slug = file name in subjects/)
import { validateSubject } from "./engine.mjs";
import { topicList } from "./curriculum.mjs";

const slug = process.argv[2];
if (!slug) {
  console.error("Usage: node scripts/qbank/check.mjs <slug>");
  process.exit(2);
}

const mod = await import(`./subjects/${slug}.mjs`);
const questions = mod.generate();
const v = validateSubject(slug, questions);

const known = new Set(topicList(slug));
const unknownTopics = [...v.topics.keys()].filter((t) => !known.has(t));

console.log(`── ${slug} ──`);
console.log(`Total questions: ${v.count}  (need >= 1030 before build trim)`);
console.log(`Topics used: ${v.topics.size} of ${known.size} curriculum topics`);
for (const [t, n] of [...v.topics.entries()].sort((a, b) => b[1] - a[1])) {
  console.log(`   ${known.has(t) ? "✓" : "✗ UNKNOWN"} ${t}: ${n}`);
}
if (unknownTopics.length) console.log(`UNKNOWN TOPICS: ${unknownTopics.join(" | ")}`);
if (v.errors.length) {
  console.log(`ERRORS (${v.errors.length}):`);
  for (const e of v.errors.slice(0, 30)) console.log(`   ${e}`);
  if (v.errors.length > 30) console.log(`   ... and ${v.errors.length - 30} more`);
}
const ok = v.errors.length === 0 && v.count >= 1030 && unknownTopics.length === 0;
console.log(ok ? "PASS" : "FAIL");
process.exit(ok ? 0 : 1);
