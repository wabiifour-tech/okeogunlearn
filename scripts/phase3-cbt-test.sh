#!/usr/bin/env bash
# Phase 3 end-to-end CBT test — guest + student flows
BASE=http://localhost:3101
J="Content-Type: application/json"

echo "=== 1. Guest QUICK practice (10 questions, shuffled) ==="
R1=$(curl -s "$BASE/api/cbt/questions?subject=mathematics&mode=QUICK&count=10")
A1=$(echo "$R1" | node -e "let d='';process.stdin.on('data',c=>d+=c).on('end',()=>{const j=JSON.parse(d);console.log(j.questions.length, j.attemptId)})")
N1=$(echo $A1 | cut -d' ' -f1); ATT1=$(echo $A1 | cut -d' ' -f2)
echo "guest got $N1 questions"

echo "=== 2. Second guest session has DIFFERENT questions (reshuffle) ==="
R2=$(curl -s "$BASE/api/cbt/questions?subject=mathematics&mode=QUICK&count=10")
SAME=$(node -e "
const a='$R1', b='$R2';
const A=JSON.parse(a).questions.map(q=>q.id), B=JSON.parse(b).questions.map(q=>q.id);
const s=new Set(A); let same=0; for (const id of B) if (s.has(id)) same++;
console.log(same + '/' + B.length);")
echo "overlap: $SAME (0-2 expected due to random draw from 1000)"

echo "=== 3. WAEC-style + NECO-style filters ==="
for S in WAEC NECO; do
  N=$(curl -s "$BASE/api/cbt/questions?subject=physics&mode=WAEC&style=$S&count=6" | node -e "let d='';process.stdin.on('data',c=>d+=c).on('end',()=>{const j=JSON.parse(d);const ok=j.questions.every(q=>q.examType==='$S');console.log(j.questions.length + ' all-'+'$S'+':'+ok)})")
  echo "$S: $N"
done

echo "=== 4. YEAR mode (SS1/SS2/SS3) ==="
for L in SS1 SS2 SS3; do
  N=$(curl -s "$BASE/api/cbt/questions?subject=chemistry&mode=YEAR&level=$L&count=8" | node -e "let d='';process.stdin.on('data',c=>d+=c).on('end',()=>{const j=JSON.parse(d);console.log(j.questions? j.questions.length : 'ERR:'+j.error)})")
  echo "$L: $N"
done

echo "=== 5. MOCK exam (40 questions across topics) ==="
MOCK=$(curl -s "$BASE/api/cbt/questions?subject=biology&mode=MOCK&count=40")
echo "$MOCK" | node -e "let d='';process.stdin.on('data',c=>d+=c).on('end',()=>{const j=JSON.parse(d);const topics=new Set(j.questions.map(q=>q.topic));console.log('mock questions:', j.questions.length, 'distinct topics:', topics.size)})"

echo "=== 6. DAILY mode is stable (same set twice) ==="
D1=$(curl -s "$BASE/api/cbt/questions?subject=economics&mode=DAILY&count=5")
D2=$(curl -s "$BASE/api/cbt/questions?subject=economics&mode=DAILY&count=5")
node -e "
const A=JSON.parse(process.argv[1]).questions.map(q=>q.id).sort().join();
const B=JSON.parse(process.argv[2]).questions.map(q=>q.id).sort().join();
console.log('daily stable:', A===B);" "$D1" "$D2"

echo "=== 7. Guest submit → grade ==="
IDS=$(echo "$MOCK" | node -e "let d='';process.stdin.on('data',c=>d+=c).on('end',()=>{const j=JSON.parse(d);console.log(JSON.stringify(j.questions.slice(0,5).map(q=>({id:q.id,choice:0}))))})")
ATT=$(echo "$MOCK" | node -e "let d='';process.stdin.on('data',c=>d+=c).on('end',()=>{console.log(JSON.parse(d).attemptId)})")
curl -s -X POST -H "$J" -d "{\"attemptId\":\"$ATT\",\"timeSpentSec\":120,\"answers\":$IDS}" "$BASE/api/cbt/submit" | node -e "let d='';process.stdin.on('data',c=>d+=c).on('end',()=>{const j=JSON.parse(d);console.log('submit: score', j.scorePercent+'%', 'grade', j.grade, 'correct', j.correctCount+'/'+j.total)})"

echo "=== 8. Student register → mistakes/bookmarks flow ==="
EMAIL="p3test$RANDOM@okeogunlearn.ng"
REG=$(curl -s -c /tmp/p3cookies.txt -X POST -H "$J" -d "{\"firstName\":\"Phase\",\"lastName\":\"Three\",\"email\":\"$EMAIL\",\"password\":\"TestPass123!\",\"phone\":\"08012345678\",\"whatsapp\":\"08012345678\",\"state\":\"Lagos\",\"school\":\"Phase Test College\",\"currentClass\":\"SS2\",\"examType\":\"WAEC\",\"examYear\":\"2027\"}" "$BASE/api/register")
echo "register: $(echo $REG | head -c 120)"
BOOK=$(curl -s "$BASE/api/cbt/questions?subject=government&mode=QUICK&count=4" -b /tmp/p3cookies.txt)
QID=$(echo "$BOOK" | node -e "let d='';process.stdin.on('data',c=>d+=c).on('end',()=>{console.log(JSON.parse(d).questions[0].id)})")
TOGG=$(curl -s -b /tmp/p3cookies.txt -X POST -H "$J" -d "{\"questionId\":\"$QID\"}" "$BASE/api/cbt/bookmarks")
echo "bookmark toggle: $TOGG"
BM=$(curl -s "$BASE/api/cbt/bookmarks?subject=government" -b /tmp/p3cookies.txt | node -e "let d='';process.stdin.on('data',c=>d+=c).on('end',()=>{console.log('bookmarks stored:', JSON.parse(d).bookmarks.length)})")
echo "$BM"
BMMODE=$(curl -s "$BASE/api/cbt/questions?subject=government&mode=BOOKMARKS&count=5" -b /tmp/p3cookies.txt | node -e "let d='';process.stdin.on('data',c=>d+=c).on('end',()=>{const j=JSON.parse(d);console.log('BOOKMARKS mode serves', j.questions ? j.questions.length : 'ERR', j.questions && j.questions.length ? 'ids-match:'+(j.questions.some(q=>q.id==='$QID')) : '')})")
echo "$BMMODE"
echo "=== 9. Mistake bank flow ==="
M=$(curl -s "$BASE/api/cbt/questions?subject=english-language&mode=QUICK&count=5" -b /tmp/p3cookies.txt)
MA=$(echo "$M" | node -e "let d='';process.stdin.on('data',c=>d+=c).on('end',()=>{const j=JSON.parse(d);console.log(j.attemptId+' '+JSON.stringify(j.questions.map(q=>({id:q.id,choice:1}))))})")
MATT=$(echo $MA | cut -d' ' -f1); MANS=$(echo $MA | cut -d' ' -f2-)
curl -s -X POST -H "$J" -b /tmp/p3cookies.txt -d "{\"attemptId\":\"$MATT\",\"timeSpentSec\":60,\"answers\":$MANS}" "$BASE/api/cbt/submit" > /tmp/p3submit.json
node -e "const j=require('/tmp/p3submit.json');console.log('submitted session: wrong answers recorded —', j.results.filter(r=>!r.correct).length, 'wrong of', j.total)"
MK=$(curl -s "$BASE/api/cbt/questions?subject=english-language&mode=MISTAKES&count=6" -b /tmp/p3cookies.txt)
echo "$MK" | node -e "let d='';process.stdin.on('data',c=>d+=c).on('end',()=>{const j=JSON.parse(d);console.log('MISTAKES mode serves', j.questions ? j.questions.length + ' questions from the mistake bank' : 'ERR: '+j.error)})"
echo "=== 10. Topic practice ==="
curl -s "$BASE/api/cbt/questions?subject=further-mathematics&mode=TOPIC&topic=Matrices%20and%20Determinants&count=5" | node -e "let d='';process.stdin.on('data',c=>d+=c).on('end',()=>{const j=JSON.parse(d);const ok=j.questions && j.questions.every(q=>q.topic==='Matrices and Determinants');console.log('topic practice:', j.questions ? j.questions.length + ' correct-topic:' + ok : 'ERR:'+j.error)})"
echo "DONE"
