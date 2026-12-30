/* What the assistant is allowed to rely on. Same facts as the site pages; update both together. Checked 2026-12-30. */
import { readFileSync } from 'node:fs';
const load = f => { const t = readFileSync(new URL('../web/' + f, import.meta.url), 'utf8'); return JSON.parse(t.slice(t.indexOf('=') + 1).trim().replace(/;$/, '')); };

export const GUIDE = `
[phone] HELP NUMBERS
119 fire/ambulance 24h. 112 police (SMS possible). 1345 immigration/visa, weekdays 9-22, Burmese only until 18:00; press 1 to report abuse of foreigners (unpaid wages, assault, sexual violence, passport taken). 1577-0071 foreign worker counselling (E-9, job change, wages), 17 languages. 1350 labour ministry. 1588-0075 industrial accident insurance (근로복지공단). 1577-1366 Danuri, violence and shelter, 24h, 13+ languages, Burmese not confirmed. 132 free legal aid. 1577-1000 health insurance. 1394 voice-phishing report. 1332 financial supervisor. 109 crisis line, 24h, Korean. Myanmar Embassy Seoul 02-790-3814 (서울 용산구 한남대로28길 12).
[phone] DATA LEAK: On 2026-12-13..19 visa.go.kr, HiKorea and K-ETA leaked about 398,000 foreigners' records (name, birth date, passport no., contact, visa expiry). A caller knowing your passport number is not proof it is immigration. Never give money, bank details, password, OTP. Hang up and call 1345 yourself. Change the HiKorea password.
[phone] SCAMMED OUT OF MONEY: call 112 and your bank at once and ask 지급정지; keep evidence; 1332 for the refund procedure. Never lend or sell bank book, card or SIM.
[phone] UNPAID WAGES: keep contract, payslips, bank records, hours, messages. File 임금체불 진정 at the labour office or 1350, free. With a 체불확인서 the state can advance money (간이대지급금, max 10,000,000 won in total). Claim expires after 3 years. People without a visa can file too: since 2025-11-06 officials handling unpaid wages need not notify immigration. Free lawyer via 132.
[phone] INJURED AT WORK: 119; tell the hospital it happened at work; photos, witnesses; apply 산재 요양급여 at 1588-0075 yourself, employer consent not needed, also if uninsured or undocumented; within 3 years.
[phone] VISA EXPIRING: extension can be filed from 4 months before expiry until the expiry day, HiKorea online or 방문예약. Expired: call 1345 immediately, do not hide.
[phone] LOST ARC (외국인등록증): reissue soon at immigration or HiKorea: passport, 1 photo 3.5x4.5, form, 35,000 won. LOST PASSPORT: police 분실신고, then Myanmar embassy; report the new passport number to immigration within 15 days. Employers may not keep your passport.
[phone] CANNOT PAY HOSPITAL: for emergencies ask the hospital desk for 응급의료비 대지급제도 (state pays first, you repay, only real emergencies). Uninsured workers: ask about 외국인근로자 의료지원. National health insurance: D-2 from the alien registration day, D-4 language from 6 months after entry; students about 79,320 won/month in 2026.
[work] E-9: change workplace only through 고용센터; apply within 1 month after the contract ends and get the new permit within 3 months of applying; number of changes limited, ask 1577-0071. D-2/D-4 part-time work: see STUDENT WORK. G-1, F-1, F-3, D-10 usually need separate permission; F-2, F-5, F-6 broader. E-9 jobs only via the government EPS (eps.go.kr).
[work] STUDENT WORK (시간제취업 허가), permission BEFORE starting. Hours per week while term is on, by Korean level:
 CASE diploma, or bachelor year 1 or 2, with TOPIK 3 or higher (or KIIP 3, 사전평가 61+, Sejong intermediate 1): 25 hours a week on weekdays (30 at a certified school 인증대, or with top grades or top Korean).
 CASE diploma, or bachelor year 1 or 2, below TOPIK 3: 10 hours.
 CASE bachelor year 3 or 4 with TOPIK 4 or higher (or KIIP 4, 사전평가 81+): 25 hours (30 certified).
 CASE bachelor year 3 or 4 below TOPIK 4: 10 hours.
 CASE master or PhD with TOPIK 4 or higher: 30 hours (35 certified). Below TOPIK 4: 15 hours.
 CASE D-4 language course, only 6+ months after entry and attendance 90%+: TOPIK 2 or higher 20 hours (25 certified); below TOPIK 2 10 hours.
 Find the one CASE that fits the person and copy its hours exactly.
 With the Korean level met, D-2 weekends, holidays and vacation are unlimited. Without it the small limit counts all days.
 Conditions: last semester GPA C (2.0)+, at most 2 workplaces at a time, permit up to 1 year, new permit when the employer changes. Works near home/school (about 1h30 in the capital area, 1h elsewhere).
 Not allowed: construction; manufacturing unless TOPIK 4+; remote work; delivery/rider, substitute driving, insurance or door-to-door sales; dispatch/broker work; entertainment and anything against public morals.
 Steps: 1) find the job and sign a 표준근로계약서 with the hourly wage 2) fill in 시간제취업 확인서 with the employer 3) signature of the school's international office 4) apply on HiKorea (전자민원) or at the immigration office 5) start only after approval.
 Papers: passport, ARC, 통합신청서, 시간제취업 확인서, 재학증명서 and 성적증명서 (D-4: attendance), TOPIK/KIIP certificate, 표준근로계약서, employer's 사업자등록증 copy.
 Without permission: up to 3 years prison or 30M won fine by law, in practice penalty, refused extension or departure order. Minimum wage 10,320 won/h in 2026, 10,700 won/h in 2027.
 Reform announced 2026-10-07: a Korean level of about KIIP 3 will become a condition for the permit; start date not known here, so say: check with the school or 1345 before applying.
[office] FEES (won): change of status, for example E-9 to E-7-4 or D-4 to D-2: 100,000 plus 35,000 for the new card; extension of stay 60,000; new or replacement ARC 35,000; address report free. Amounts at the counter, may change: 1345.
[points] E-7-4 (from E-9, E-10, H-2): needs 200 of 300 points, at least 50 income and 50 Korean; 4+ years stay in the last 10; 1+ year at the current company with its recommendation (+50); 2+ year contract with yearly pay 26M won+ (farming, livestock, fishing 25M). 3 years stay is enough outside the capital area with a province/metropolitan recommendation. Income (2-year average, won): 25-30M 50, 30-35M 65, 35-40M 80, 40-45M 95, 45-50M 110, 50M+ 120. Korean: TOPIK2/KIIP2 50, TOPIK3/KIIP3 80, TOPIK4+/KIIP4 120. Age 19-26 40, 27-33 60, 34-40 30, 41+ 10. Bonus: ministry or province recommendation 30, 3+ years at the same company 20, 3+ years working in a depopulation area or eup/myeon 20, Korean skill licence (기능사+) or Korean degree 20, Korean driving licence 10. Minus: fines under 1M won 5/10/20, tax arrears restriction, immigration violations 5/10/15. Excluded: a fine of 1M won+, unpaid tax, 4+ immigration violations, 3+ months overstay. Papers: ARC, passport, 소득금액증명 (2 years, hometax.go.kr), TOPIK/KIIP certificate, contract, company recommendation, 사업자등록증, bonus proofs. A temporary route without Korean (150 points from the rest) ends 2026-12-31.
[points] F-2-7: 80 of 170 points and an eligible group (professional visas, Korean master/PhD with a professional job); E-7-4 holders are not eligible. Use the calculator page for exact scores.
[points] Paths: worker E-9 -> E-7-4 -> F-2 -> F-5. Student D-2 -> D-10 -> E-7 -> F-2-7 -> F-5.
[schools] ECU = 우수 인증대학 (Excellent Certified University), 43 schools, list valid 2026.3-2027.2. VCL = visa confirmation letter = 사증발급인정서 (also VCI, CCVI). The SCHOOLS table says for every school exactly which of VCL, e-visa and embassy visa exist for each course: copy that, do not generalise. "VCL+e-visa+embassy" means all three are possible; a route not listed is not possible. ECU: no bank proof; others need it. General rule for Myanmar students: ECU schools may apply for VCL for D-4 and every D-2 course, and e-visa for EVERY D-2 course (diploma, bachelor, master, PhD). Certified (인증대) universities: embassy visa; e-visa only for master/PhD; no VCL. Colleges certified: embassy only. D-4 language never has e-visa. The SCHOOL applies for VCL/e-visa, not the student, and may decline: always ask the school ("미얀마 학생에게 사증발급인정서나 전자비자를 신청해 주시나요?"). VCL must be used within 3 months. VCL does not guarantee a visa. Restricted schools: no new visas for 1 year from the 2nd semester of 2026.
[student] DOCUMENTS at the Korean Embassy in Yangon: visa form with photo, passport 6+ months, 표준입학허가서 copy, school 사업자등록증, education certificates (original + 2 copies + notarised English), TB certificate from a designated hospital, NRC, household list, all notarised English. Bank proof is NOT needed for ECU schools; otherwise two sets: bank book copy, balance certificate and 6+ months of transactions, issued within 30 days, same date. Amount for one year: D-2 20M won in the capital area, 16M elsewhere; D-4 10M in the capital area, 8M elsewhere. If the parents' account is used: parents' NRC copies and proof of work (employee: letter, SSB card, company DICA extract; owner: licence, DICA extract, income tax papers). Papers must be Korean or English, else notarised English; A4 colour copies, issued within 3 months. D-4 also a study plan from the school. D-2 to lower-ranked schools: TOPIK 3 (college) or 4.
[student] DATES for March 2027: D-4 submission 2026-12-11..2027-01-27 on the assigned day; D-2 number slips 2026-12-14..2027-01-28, Mon-Thu 9-12 and 14-16. D-4 review about 30 working days; certificate checks can take 2+ months. The checklist page has the full list.
[student] TB hospitals (2026.4, call first): Nine Star Polyclinic Yangon 01-245014 (about 37,000 kyat), Sakura Hospital Yangon 09-793437200 (38,000), Mandalar Hospital Mandalay 09-796188100 (57,000), Bawga Theiddhi Naypyidaw 067-432362 (65,000).
[student] AFTER ARRIVAL: 외국인등록 within 90 days of entry at the immigration office for your address, book on HiKorea first. Papers: passport, 통합신청서, 1 photo 3.5x4.5, 재학증명서, proof of address (dormitory letter or lease), fee about 35,000 won; many schools apply for the whole group, ask the international office. Report an address change within 15 days. Get permission before part-time work. Health insurance starts by itself.
[student] EXTENDING D-2/D-4: from 4 months before expiry to the expiry day; HiKorea (전자민원) or the counter, fee about 60,000 won; takes about 2-4 weeks, do not leave Korea before it is decided. Papers: 통합신청서, passport, ARC, 재학증명서, 성적증명서 (D-4: attendance), 등록금 납입증명서, proof of address. Usually also a balance certificate: D-4 commonly 5M won+; D-2 only if GPA is under 2.0 or attendance under 70% (about 10M won capital area, 8M elsewhere for one year) plus a written reason. Schools differ a little: ask the international office for their list.
[home] RENTING: licensed 공인중개사; check 등기부등본 at iros.go.kr (owner, 근저당); pay only to the owner's account. After moving: 체류지 변경신고 within 15 days, 확정일자 the same day, 주택임대차 신고 within 30 days if deposit over 60M won or rent over 300,000. Renewal request once, 6 to 2 months before the end. Do not move out or change address before the deposit is returned; ask 132.
[office] You must use the immigration office in charge of your registered address (관할), not the nearest. Book on HiKorea first.
[korean] Free Korean class: KIIP (사회통합프로그램), socinet.go.kr. The Korean page has phrases with sound and a message writer.
`.trim();

/* what a Myanmar student can use at one school, spelled out so the model never has to work it out */
export function rights(s) {
  if (s.s === 'x') return 'RESTRICTED, no new D-4/D-2 visas';
  const a = s.s === 'a', out = [], way = (v, e) => (v || e ? [v && 'VCL', e && 'e-visa', 'embassy'].filter(Boolean).join('+') : 'embassy only');
  out.push('D-4 ' + (s.l === 2 ? 'RESTRICTED' : s.l === 1 ? way(a, false) : 'uncertified, ask school'));
  if (s.k !== 'g') out.push(`D-2 ${s.k === 'c' ? 'diploma' : 'bachelor'} ${way(a, a)}`);
  if (s.k !== 'c') out.push(`D-2 master/PhD ${way(a, a || s.s === 'b')}`);
  return (a ? 'ECU' : s.s === 'b' ? 'certified' : 'NOT certified') + '; ' + out.join('; ');
}
const line = (s, G) => {
  const st = G.R[s.n]?.s?.[0], t = st && G.S[st[0]];
  return `${s.n}/${s.e}|${s.a.split(' ').slice(0, 2).join(' ')}|${rights(s)}|${s.p}` + (t ? `|${t[0]}역 ${st[2] ? st[1] + 'km car ' + st[2] + 'min' : 'walk ' + st[3] + 'min'}` : '');
};
/* schools named in the question (Korean or English), repeated next to it */
/* full page texts on the subject of the question, so that long answers have something to stand on */
const strip = h => h.replace(/<\/t[dh]>/g, ' | ').replace(/<tr/g, '\n<tr').replace(/<(h1|h2|h3|li|p|summary|div|br|ol|ul)[^>]*>/g, '\n').replace(/<[^>]+>/g, '').replace(/&#(\d+);/g, (_, n) => String.fromCharCode(n)).replace(/[ \t]+/g, ' ').replace(/\n\s*/g, '\n').trim();
const file = f => readFileSync(new URL('../web/' + f, import.meta.url), 'utf8');
let pages;
function texts() {
  if (pages) return pages;
  const html = file('index.html'), out = {};
  for (const t of ['work', 'home']) out[t] = strip((new RegExp(`<div data-tab="${t}"[\\s\\S]*?\\n</div>`).exec(html) || [''])[0]);
  const box = {}; new Function('document', file('sos.js'))({ getElementById: i => box[i] ??= {} });     // the guide builds its own HTML
  for (const m of (box['box-sos'].innerHTML || '').matchAll(/<details id="sos-(\w+)">([\s\S]*?)<\/details>/g)) out[m[1]] = strip(m[2]);
  return pages = out;
}
const TOPIC = {
  wage: /လစာ|လုပ်ခ|အနားယူကြေး|임금|월급|퇴직금|wage|salary/i, hurt: /ထိခိုက်|ဒဏ်ရာ|ပြတ်|မတော်တဆ|산재|injur|accident/i, money: /လိမ်|ငွေလွှဲ|scam|사기|피싱/i, leak: /ပေါက်ကြား|လဝက.{0,20}ဖုန်း|ဖုန်း.{0,20}(ငွေ|ဘဏ်)|OTP|해킹/i,
  visa: /သက်တမ်း|ကုန်|တိုး|overstay|연장|만료/i, card: /ARC|등록증|မှတ်ပုံတင်ကတ်|ကတ်.{0,8}ပျောက်/i, pass: /passport|ပတ်စပို့|ပတ်စ်ပို့|နိုင်ငံကူး|여권/i, sick: /ဆေးရုံ|နေမကောင်း|ဖျား|အာမခံ|병원|보험|insurance|hospital/i,
  agent: /ပွဲစား|အေးဂျင့်|အေဂျင်|အေးဂျင်|agen[ct]|အတု|유학원/i, hit: /ရိုက်|နှိပ်စက်|ခြိမ်းခြောက်|စော်ကား|폭행|성폭력/i, home: /အိမ်|စပေါ်|စရန်|ငှား|보증금|월세|전세|rent/i, work: /အလုပ်|E-9|အလုပ်ရှင်|알바|취업|job/i
};
export function related(q) { const t = texts(); return Object.keys(TOPIC).filter(k => TOPIC[k].test(q) && t[k]).slice(0, 4).map(k => t[k].slice(0, 3500)); }
export function named(q) {
  const S = load('schools.js'), G = load('stations.js'), n = q.toLowerCase().replace(/[\s-]/g, '');
  return S.filter(s => { const k = s.n.replace(/\(.*\)/, '').trim(), b = k.replace(/(대학원)?대학교?$/, ''), e = s.e.toLowerCase().replace(/[\s-]|university|college|the/g, ''); return n.includes(k) || (b.length > 1 && n.includes(b + '대')) || (e.length > 4 && n.includes(e)); }).slice(0, 4).map(s => line(s, G));
}
let cache;
const ASK = {
  school: /တက္ကသိုလ်|ကျောင်း(?!သား|တက်)|ကောလိပ်|univ|college|school|대학|VC[LI]|ECU|e-?visa|လျှောက်|ဝင်ခွင့်/i,
  people: /ဦးရေ|ဘယ်နှ|ဘယ်လောက်|အများဆုံး|များများ|နေကြ|ယောက်|population|how many|인구/i
};
/* only the tables the question needs: the small models read a short list better, and the free quota lasts longer */
export function tables(q = '', schools = false) {
  const [p, s, o] = all(), out = [ASK.people.test(q) ? p : p.split('\n')[0]];
  if (schools || ASK.school.test(q)) out.push(s); else out.push('SCHOOLS: list not attached, because the question is not about choosing a school. If a school matters, ask for its name.');
  return [...out, o].join('\n\n');
}
function all() {
  if (cache) return cache;
  const D = load('data.js'), S = load('schools.js'), G = load('stations.js');
  const sums = {}, my = D.countries.indexOf('미얀마');
  for (const r of D.regions) { const k = r.sido + ' ' + r.name.split(' ')[0], x = sums[k] ??= [r.en.split(' ')[0], 0, 0]; x[1] += r.n[my] || 0; x[2] += r.t; }
  const pop = Object.entries(sums).map(([k, [e, m, t]]) => `${k.trim()}/${e}:${m}/${t}`).join('; ');
  const school = S.map(s => `${line(s, G)}`).join('\n');
  const reg = D.offices.map((o, i) => `${o.n}|${o.a}|${o.p}|covers ${[...new Set(D.regions.filter(r => r.o === i).map(r => r.sido + ' ' + r.name.split(' ')[0]))].join(', ')}`).join('\n');
  return cache = [`POPULATION by district, end of ${D.period} (Myanmar/all foreigners). Whole country: Myanmar ${D.sums[my]}, all ${D.total}. Myanmar nationals incl. short stays, end of ${D.visa_period}: ${D.myvisa.total}.\n${pop}`, `SCHOOLS name|city|visa routes for Myanmar students|phone|nearest station\n${school}`, `IMMIGRATION OFFICES name|address|phone|area\n${reg}`];
}
