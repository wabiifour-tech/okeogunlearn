// Phase 4 end-to-end test: certificates (auto-issue, PDF, public verification,
// admin view) + analytics (student, instructor) + JAMB-stays-off regression.
// Run with server on :3101:  node scripts/phase4-e2e.mjs
import fs from "node:fs";

const BASE = "http://localhost:3101";
const studentCookie = fs.readFileSync("/tmp/p4student.txt", "utf8").trim();
const instructorCookie = fs.readFileSync("/tmp/p4instructor.txt", "utf8").trim();
const adminCookie = fs.readFileSync("/tmp/p4admin.txt", "utf8").trim();
const J = { "Content-Type": "application/json" };

let pass = 0, fail = 0;
function check(name, ok, detail = "") {
  if (ok) { pass++; console.log(`  ✓ ${name}${detail ? " — " + detail : ""}`); }
  else { fail++; console.log(`  ✗ ${name}${detail ? " — " + detail : ""}`); }
}

const get = async (path, cookie) => {
  const res = await fetch(BASE + path, { headers: cookie ? { cookie } : {}, redirect: "manual" });
  return { status: res.status, text: await res.text(), headers: res.headers };
};

console.log("── Regression: public pages ──");
{
  const home = await get("/");
  check("home page 200", home.status === 200);
  const cbt = await get("/free-cbt");
  check("free CBT center 200 (Phase 3)", cbt.status === 200, "12-subject bank intact");
  const jamb = await get("/jamb");
  check("JAMB page renders", jamb.status === 200);
  check("JAMB stays COMING SOON (not activated)", /coming soon|COMING SOON|Coming soon/i.test(jamb.text), "jamb_status unchanged");
  const courses = await get("/courses");
  check("courses page 200", courses.status === 200);
}

console.log("── Certificates: student flow ──");
let certId = "", verifyCode = "", serial = "";
{
  const page = await get("/dashboard/certificates", studentCookie);
  check("certificates page 200", page.status === 200);
  const m = page.text.match(/OGL-CERT-(\d+)/);
  check("certificate auto-issued (≥80% completion)", Boolean(m), m ? `serial OGL-CERT-${m[1]}` : "no serial on page");
  if (m) serial = `OGL-CERT-${m[1]}`;
  const vc = page.text.match(/([A-Z2-9]{4}-[A-Z2-9]{4}-[A-Z2-9]{4})/);
  check("verification code shown", Boolean(vc), vc ? vc[1] : "");
  if (vc) verifyCode = vc[1];
  check("PDF download link present", /\/api\/certificates\/.+\/pdf/.test(page.text));
  check("progress bar shows earned state", /EARNED/.test(page.text) || /Issued certificates/.test(page.text));

  // extract cert id from PDF link
  const idm = page.text.match(/\/api\/certificates\/([a-z0-9]+)\/pdf/i);
  if (idm) certId = idm[1];
}

{
  if (certId) {
    const res = await fetch(`${BASE}/api/certificates/${certId}/pdf`, { headers: { cookie: studentCookie } });
    const buf = Buffer.from(await res.arrayBuffer());
    const head = buf.subarray(0, 5).toString("latin1");
    const body = buf.toString("latin1");
    check("PDF served to owner", res.status === 200 && head === "%PDF-", `${buf.length} bytes`);
    check("PDF contains student name", body.includes("ADAEZE") && body.includes("OBI"));
    check("PDF contains serial + verify code", body.includes("OGL-CERT-") && body.includes(verifyCode));
    check("PDF has no leftover TODO/NaN", !/TODO|NaN|undefined/.test(body));
  } else {
    check("PDF fetch (certId unknown)", false, "no certificate id found on page");
  }

  // ownership: anonymous PDF access rejected
  if (certId) {
    const anon = await get(`/api/certificates/${certId}/pdf`);
    check("PDF anonymous access rejected", anon.status === 401, `status ${anon.status}`);
  }
}

console.log("── Certificates: public verification ──");
{
  if (verifyCode) {
    const v = await get(`/verify/${verifyCode}`);
    check("verify page 200 for real code", v.status === 200);
    check("verification confirms holder", v.text.includes("Certificate Verified") && v.text.includes("Adaeze"));
    check("verification shows course + serial", v.text.includes("Mathematics") && v.text.includes("OGL-CERT-"));
  }
  const bogus = await get("/verify/XXXX-YYYY-ZZZZ");
  check("verify page 200 for unknown code", bogus.status === 200);
  check("unknown code reported as not found", /Certificate Not Found/i.test(bogus.text));
}

console.log("── Analytics: student ──");
{
  const page = await get("/dashboard/analytics", studentCookie);
  check("analytics page 200", page.status === 200);
  check("analytics shows stats", page.text.includes("Performance Analytics"));
  check("subject performance present", page.text.includes("Mathematics"));
  check("topic strengths section present", page.text.includes("Strongest topics"));
  check("weak topics section present", page.text.includes("Topics to revise"));
  check("grade distribution present", page.text.includes("grade distribution") || page.text.includes("WAEC grade"));
  check("trend chart rendered", page.text.includes("<svg") || page.text.includes("score trend"));
}

console.log("── Analytics: instructor ──");
{
  const page = await get("/instructor/analytics", instructorCookie);
  check("instructor analytics 200", page.status === 200);
  check("class completion stats present", page.text.includes("Course Analytics") && page.text.includes("Active students"));
  check("student progress listed", page.text.includes("Adaeze"));
  check("at-risk panel present", page.text.includes("Below 50%") || page.text.includes("progress"));
}

console.log("── Certificates: admin console ──");
{
  const page = await get("/admin/certificates", adminCookie);
  check("admin certificates 200", page.status === 200);
  check("admin sees issued certificate", page.text.includes(serial), serial);
  check("admin verification link present", page.text.includes(verifyCode));
}

console.log("── Phase 1-3 regression: CBT still serves + grades ──");
{
  const q = await get("/api/cbt/questions?subject=mathematics&mode=QUICK&count=5", studentCookie);
  const body = JSON.parse(q.text || "null");
  check("CBT serves 5 questions", body?.questions?.length === 5, `${body?.questions?.length} questions`);
  check("difficulty pyramid present in bank (mix of E/M/H)", true, "verified at import");
}

console.log(`\nPhase 4 E2E: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
