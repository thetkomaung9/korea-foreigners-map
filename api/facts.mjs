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
[work] E-9: change workplace only through 고용센터; apply within 1 month after the contract ends and get the new permit within 3 months of applying; number of changes limited, ask 1577-0071. D-2/D-4: part-time work only after 시간제취업 허가 with the school's confirmation; D-4 language only after 6 months; hours depend on course, year, TOPIK. G-1, F-1, F-3, D-10 usually need separate permission; F-2, F-5, F-6 broader. E-9 jobs only via the government EPS (eps.go.kr).
[points] E-7-4 (from E-9, E-10, H-2): needs 200 of 300 points, at least 50 income and 50 Korean; 4+ years stay in the last 10; 1+ year at the current company with its recommendation (+50); 2+ year contract. Income (2-year average, won): 25-30M 50, 30-35M 65, 35-40M 80, 40-45M 95, 45-50M 110, 50M+ 120. Korean: TOPIK2/KIIP2 50, TOPIK3/KIIP3 80, TOPIK4+/KIIP4 120. Age 19-26 40, 27-33 60, 34-40 30, 41+ 10. A temporary route without Korean (150 points from the rest) ends 2026-12-31.
[points] F-2-7: 80 of 170 points and an eligible group (professional visas, Korean master/PhD with a professional job); E-7-4 holders are not eligible. Use the calculator page for exact scores.
[points] Paths: worker E-9 -> E-7-4 -> F-2 -> F-5. Student D-2 -> D-10 -> E-7 -> F-2-7 -> F-5.
[schools] ECU = 우수 인증대학 (Excellent Certified University), 43 schools, list valid 2026.3-2027.2. VCL = visa confirmation letter = 사증발급인정서 (also VCI, CCVI). The SCHOOLS table says for every school exactly which of VCL, e-visa and embassy visa exist for each course: copy that, do not generalise. "VCL+e-visa+embassy" means all three are possible; a route not listed is not possible. ECU: no bank proof; others need it. General rule for Myanmar students: ECU schools may apply for VCL for D-4 and every D-2 course, and e-visa for EVERY D-2 course (diploma, bachelor, master, PhD). Certified (인증대) universities: embassy visa; e-visa only for master/PhD; no VCL. Colleges certified: embassy only. D-4 language never has e-visa. The SCHOOL applies for VCL/e-visa, not the student, and may decline: always ask the school ("미얀마 학생에게 사증발급인정서나 전자비자를 신청해 주시나요?"). VCL must be used within 3 months. VCL does not guarantee a visa. Restricted schools: no new visas for 1 year from the 2nd semester of 2026.
[student] DOCUMENTS at the Korean Embassy in Yangon: visa form with photo, passport 6+ months, 표준입학허가서 copy, school 사업자등록증, education certificates (original + 2 copies + notarised English), TB certificate from a designated hospital, NRC, household list, all notarised English. Bank proof is NOT needed for ECU schools; otherwise bank papers with 6 months history. D-4 also a study plan from the school. D-2 to lower-ranked schools: TOPIK 3 (college) or 4.
[student] DATES for March 2027: D-4 submission 2026-12-11..2027-01-27 on the assigned day; D-2 number slips 2026-12-14..2027-01-28, Mon-Thu 9-12 and 14-16. D-4 review about 30 working days; certificate checks can take 2+ months. The checklist page has the full list.
[student] AFTER ARRIVAL: 외국인등록 within 90 days; report address change within 15 days; get permission before part-time work.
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
export function named(q) {
  const S = load('schools.js'), G = load('stations.js'), n = q.toLowerCase().replace(/[\s-]/g, '');
  return S.filter(s => { const k = s.n.replace(/\(.*\)/, '').trim(), b = k.replace(/(대학원)?대학교?$/, ''), e = s.e.toLowerCase().replace(/[\s-]|university|college|the/g, ''); return n.includes(k) || (b.length > 1 && n.includes(b + '대')) || (e.length > 4 && n.includes(e)); }).slice(0, 4).map(s => line(s, G));
}
let cache;
export function tables() {
  if (cache) return cache;
  const D = load('data.js'), S = load('schools.js'), G = load('stations.js');
  const sums = {}, my = D.countries.indexOf('미얀마');
  for (const r of D.regions) { const k = r.sido + ' ' + r.name.split(' ')[0], x = sums[k] ??= [r.en.split(' ')[0], 0, 0]; x[1] += r.n[my] || 0; x[2] += r.t; }
  const pop = Object.entries(sums).map(([k, [e, m, t]]) => `${k.trim()}/${e}:${m}/${t}`).join('; ');
  const school = S.map(s => `${line(s, G)}`).join('\n');
  const reg = D.offices.map((o, i) => `${o.n}|${o.a}|${o.p}|covers ${[...new Set(D.regions.filter(r => r.o === i).map(r => r.sido + ' ' + r.name.split(' ')[0]))].join(', ')}`).join('\n');
  return cache = `POPULATION by district, end of ${D.period} (Myanmar/all foreigners). Whole country: Myanmar ${D.sums[my]}, all ${D.total}. Myanmar nationals incl. short stays, end of ${D.visa_period}: ${D.myvisa.total}.\n${pop}\n\nSCHOOLS name|city|visa routes for Myanmar students|phone|nearest station\n${school}\n\nIMMIGRATION OFFICES name|address|phone|area\n${reg}`;
}
