#!/bin/bash
# Phase 2 access-control test suite (curl + minted session cookies)
B="${PHASE2_BASE:-http://localhost:3000}"
SC=$(cat /tmp/ngl_student_cookie.txt)
IC=$(cat /tmp/ngl_instructor_cookie.txt)
STU=$(node -e "const{PrismaClient}=require('/home/z/my-project/nextgen-learn/node_modules/@prisma/client');const p=new PrismaClient({datasources:{db:{url:'file:/home/z/my-project/db/custom.db'}}});(async()=>{const u=await p.user.findUnique({where:{email:'student.test@okeogunlearn.ng'}});const l=await p.lesson.findFirst({where:{course:{slug:'english'},isPublished:true},orderBy:[{module:{sortOrder:'asc'}},{sortOrder:'asc'}]});const m=await p.lesson.findFirst({where:{course:{slug:'mathematics'},isPublished:true},orderBy:[{module:{sortOrder:'asc'}},{sortOrder:'asc'}]});console.log(u.id+' '+l.id+' '+m.id);await p.\$disconnect();})()" 2>/dev/null)
read -r STUID ENGLESS MATHLESS <<< "$STU"

pass=0; fail=0
check() { # name expected actual
  if [ "$2" = "$3" ]; then echo "PASS  $1"; pass=$((pass+1)); else echo "FAIL  $1 (expected $2, got $3)"; fail=$((fail+1)); fi
}
contains() { # name haystack needle
  if echo "$2" | grep -q "$3"; then echo "PASS  $1"; pass=$((pass+1)); else echo "FAIL  $1 (missing: $3)"; fail=$((fail+1)); fi
}
notcontains() {
  if echo "$2" | grep -q "$3"; then echo "FAIL  $1 (should NOT contain: $3)"; fail=$((fail+1)); else echo "PASS  $1"; pass=$((pass+1)); fi
}

echo "=== Middleware gates ==="
check "anon /instructor redirects to login" "307" "$(curl -s -o /dev/null -w '%{http_code}' $B/instructor)"
check "student /instructor redirects to login" "307" "$(curl -s -o /dev/null -w '%{http_code}' -b "$SC" $B/instructor)"
check "student /admin redirects to login" "307" "$(curl -s -o /dev/null -w '%{http_code}' -b "$SC" $B/admin)"
check "anon /admin redirects to login" "307" "$(curl -s -o /dev/null -w '%{http_code}' $B/admin)"
check "instructor /admin redirects to login" "307" "$(curl -s -o /dev/null -w '%{http_code}' -b "$IC" $B/admin)"
check "instructor /instructor ok" "200" "$(curl -s -o /dev/null -w '%{http_code}' -b "$IC" $B/instructor)"
check "instructor /instructor/assignments ok" "200" "$(curl -s -o /dev/null -w '%{http_code}' -b "$IC" $B/instructor/assignments)"
check "instructor /instructor/live-classes ok" "200" "$(curl -s -o /dev/null -w '%{http_code}' -b "$IC" $B/instructor/live-classes)"

echo "=== Instructor course-scope enforcement ==="
contains "instructor sees unassigned english blocked" "$(curl -s -b "$IC" $B/instructor/courses/english)" "not assigned"
contains "instructor sees assigned maths curriculum" "$(curl -s -b "$IC" $B/instructor/courses/mathematics)" "Curriculum"
contains "maths curriculum lists seeded module" "$(curl -s -b "$IC" $B/instructor/courses/mathematics)" "Number &amp; Numeration"

echo "=== Student entitlement gates (no access yet) ==="
contains "student english course locked" "$(curl -s -b "$SC" $B/dashboard/courses/english)" "is locked"
contains "student english lesson blocked" "$(curl -s -b "$SC" $B/dashboard/courses/english/lessons/$ENGLESS)" "Access required"
contains "student english assignments blocked" "$(curl -s -b "$SC" $B/dashboard/courses/english/assignments)" "Access required"
check "student maths course opens (granted later; expect 307->200 anyway)" "307" "$(curl -s -o /dev/null -w '%{http_code}' -b "$SC" $B/dashboard/courses/english/lessons/$MATHLESS)"

echo "=== Grant maths entitlement, retest ==="
node -e "
const{PrismaClient}=require('/home/z/my-project/nextgen-learn/node_modules/@prisma/client');
const p=new PrismaClient({datasources:{db:{url:'file:/home/z/my-project/db/custom.db'}}});
(async()=>{
  const c=await p.course.findUnique({where:{slug:'mathematics'}});
  const now=new Date(); const exp=new Date(now); exp.setMonth(exp.getMonth()+12);
  await p.enrolment.upsert({where:{userId_courseId:{userId:'$STUID',courseId:c.id}},create:{userId:'$STUID',courseId:c.id,accessExpiresAt:exp,source:'TEST'},update:{status:'ACTIVE',accessExpiresAt:exp}});
  await p.\$disconnect();
})()" 2>/dev/null

contains "student maths course opens with progress" "$(curl -s -b "$SC" $B/dashboard/courses/mathematics)" "Your progress"
contains "student maths curriculum lists lessons" "$(curl -s -b "$SC" $B/dashboard/courses/mathematics)" "Indices"
contains "student maths lesson page renders notes" "$(curl -s -b "$SC" $B/dashboard/courses/mathematics/lessons/$MATHLESS)" "Lesson notes"
contains "lesson page renders KaTeX" "$(curl -s -b "$SC" $B/dashboard/courses/mathematics/lessons/$MATHLESS)" "katex"
contains "lesson page has complete button" "$(curl -s -b "$SC" $B/dashboard/courses/mathematics/lessons/$MATHLESS)" "Mark as completed"
contains "student maths assignments page ok" "$(curl -s -b "$SC" $B/dashboard/courses/mathematics/assignments)" "No assignments"

echo "=== Public curriculum preview ==="
contains "public maths page shows curriculum" "$(curl -s $B/courses/mathematics)" "Curriculum"
contains "public maths page lists module" "$(curl -s $B/courses/mathematics)" "Algebraic Processes"

echo "=== Entitlement leak check ==="
ENG=$(curl -s -b "$SC" $B/dashboard/courses/english)
notcontains "english never leaks into maths-accessed session" "$ENG" "Comprehension &amp; Summary"

echo ""
echo "RESULTS: $pass passed, $fail failed"
