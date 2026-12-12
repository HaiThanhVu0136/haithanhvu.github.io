{
const EN = {
  "brand": "Hai Thanh Vu",
  "nav.svc": "Services", "nav.why": "Why me", "nav.exp": "Experience", "nav.contact": "Contact",
  "hero.eb": "Accounting · Audit · Customs",
  "hero.p": "Supporting FDI and Vietnamese companies end to end: from bookkeeping and financial statements, to working with auditors, to customs procedures and compliance.",
  "hero.cta": "Get in touch", "hero.cta2": "See services →",
  "alt.hero": "Accounting documents, pen and calculator on a desk",
  "alt.why": "Cargo ship and cranes at a container port",
  "alt.p1": "Working through figures with a calculator", "alt.p2": "Stacked multicolored shipping containers",
  "alt.p3": "Tax certificate and pen on a document folder", "alt.p4": "Blue, red and yellow containers in a yard",
  "foot.ph": "Photos: Unsplash.",
  "svc.h": "Services",
  "s1.t": "Accounting services",
  "s1.d": "Bookkeeping, monthly close, reconciliation of receivables, payables, fixed assets and inventory; clean-up of existing books.",
  "s2.t": "Financial statement preparation",
  "s2.d": "Annual, interim and consolidated financial statements under Vietnamese Accounting Standards (VAS) and the current accounting regime.",
  "s3.t": "Audit support & review",
  "s3.d": "Pre-audit preparation, handling auditor queries, process walkthroughs and practical internal control points.",
  "s4.t": "Customs compliance review",
  "s4.d": "Customs health checks: declarations, customs value, HS codes, duty rates and documents. Find the risks before the authorities do.",
  "s5.t": "Post-clearance audit support",
  "s5.d": "Preparation plan, document review and on-site support throughout a customs post-clearance audit (PCA).",
  "s6.t": "Import-export, origin & duty-free goods",
  "s6.d": "Import-export procedures, rules of origin and goods policy; duty-free inventory control and finalization when closing a business.",
  "why.h": "Why work with me?",
  "w1.t": "Big4 foundation, disciplined approach",
  "w1.d": "5 years at EY Vietnam and 30+ independent audits for FDI and private companies in pharmaceuticals, hydropower and manufacturing. Files are prepared the way auditors, tax and customs officers will read them.",
  "w2.t": "Fluent in both the ledger and the customs declaration",
  "w2.d": "Many risks sit where the books and the declarations don't match: inventory, duty-free materials, customs value. One advisor who knows both sides spots issues early and resolves them cleanly.",
  "w3.t": "Clear, on time, easy to follow",
  "w3.d": "Used to leading teams to tight deadlines. Complex regulations become concrete action items, with AI tools used to speed up research and reporting.",
  "st1": "Accounting", "st2": "Financial statements", "st3": "Audit", "st4": "Customs", "st5": "Origin", "st6": "Post-clearance",
  "f1": "years of Big4 experience",
  "f2": "independent audit engagements",
  "f3": "core areas: audit and customs",
  "f4": "English, comfortable with FDI clients",
  "exp.h": "Experience",
  "e1.w": "Jul 2024 – present",
  "e1.t": "Senior – Global Trade & Customs",
  "e1.d": "Customs health checks and post-clearance audit planning; supporting clients during audits by customs authorities; advising on duty-free inventory, rules of origin and goods policy; issuing regulatory updates to clients.",
  "e2.w": "Nov 2021 – Jun 2024",
  "e2.t": "Auditor – Core Assurance",
  "e2.d": "Progressed from intern to Audit Associate, then Audit Senior in 2024. Performed 30+ audits; prepared group consolidation packages; reviewed internal controls; planned, staffed and reviewed team work.",
  "e3.w": "2017 – 2022",
  "e3.t": "Bachelor of Accounting",
  "e3.o": "National Economics University (NEU), Hanoi",
  "e4.t": "AI for business certifications",
  "pr.h": "Start with a conversation",
  "pr.p": "Tell me briefly where your business stands. I'll propose a clear scope, timeline and fee before any work begins.",
  "pr.a": "Send a request →",
  "q": "Accurate books, matching declarations, peace of mind for the business.",
  "role": "Accounting, audit and customs advisor",
  "role2": "Senior – Global Trade & Customs · Former Audit Senior, Big4",
  "c.eb": "Hanoi · In person or online",
  "c.l1": "FDI companies", "c.l2": "Vietnamese private companies", "c.l3": "Manufacturers and import-export businesses",
  "c.h": "Get in touch",
  "c.p": "Need financial statements, preparing for an audit, or facing a customs inspection? Message on Zalo, call or email.",
  "c.zalo": "Zalo message", "c.call": "Call now", "c.mail": "Send email",
  "foot.t": "Accounting · Financial statements · Audit · Customs",
  "foot.n": "Information on this site is general and does not replace advice for your specific case.",
  "fab.call": "Call"
};
const els = [...document.querySelectorAll('[data-i18n]')];
const VI = {};
els.forEach(e => { VI[e.dataset.i18n] ??= e.innerHTML; });
const altEls = [...document.querySelectorAll('[data-i18n-alt]')];
altEls.forEach(e => { VI[e.dataset.i18nAlt] = e.alt; });
const titles = { vi: document.title, en: "Hai Thanh Vu | Accounting · Audit · Customs" };

function setLang(l) {
  const d = l === 'en' ? EN : VI;
  els.forEach(e => { const v = d[e.dataset.i18n]; if (v != null) e.innerHTML = v; });
  altEls.forEach(e => { const v = d[e.dataset.i18nAlt]; if (v != null) e.alt = v; });
  document.documentElement.lang = l;
  document.title = titles[l];
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l));
  try { localStorage.setItem('lang', l); } catch (e) {}
}
document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
let start = 'vi';
try { start = localStorage.getItem('lang') || start; } catch (e) {}
const q = new URLSearchParams(location.search).get('lang');
if (q === 'en' || q === 'vi') start = q;
if (start !== 'vi') setLang(start);
document.getElementById('yr').textContent = new Date().getFullYear();
}
