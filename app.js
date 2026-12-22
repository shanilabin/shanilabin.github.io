// ===== פרטי קשר: משנים רק כאן =====
const CONTACT_EMAIL = 'shani0548493751@gmail.com';

const $ = s => document.querySelector(s);

const SERVICES = [
  ['מערכות ניהול', 'מערכות מותאמות להזמנות, מלאי, ייצור, משלוחים וכספים.', '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/>'],
  ['בינה מלאכותית', 'צ׳אטבוטים, סוכנים וקריאת מסמכים, מחוברים לנתונים של העסק.', '<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 8V4M9 13v2M15 13v2M2 13v3M22 13v3"/>'],
  ['אוטומציה וחיבורים', 'חיבור בין מערכות קיימות, כולל Priority, וביטול עבודה ידנית.', '<circle cx="5" cy="6" r="2.5"/><circle cx="19" cy="6" r="2.5"/><circle cx="12" cy="19" r="2.5"/><path d="M7.5 6h9M6.3 8.2l4.4 8.6M17.7 8.2l-4.4 8.6"/>'],
  ['אתרים וחנויות', 'אתרי תדמית וחנויות מקוונות, עם מערכת לעדכון עצמאי.', '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>']
];
$('#svc').innerHTML = SERVICES.map(([t, d, i]) => `<li><svg viewBox="0 0 24 24" aria-hidden="true">${i}</svg><h3>${t}</h3><p>${d}</p></li>`).join('');

// איורי ממשק למערכות שאין להן צילום מסך ציבורי
const R = (x, y, w, h, f, r = 3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const B = '#1f45e0', M = '#8ea2f5', L = '#dbe2fb', K = '#10172a';
const ui = s => `<svg viewBox="0 0 320 200" aria-hidden="true">${R(28, 24, 264, 190, '#fff', 8)}${s}</svg>`;
const rows = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const ART = {
  stock: ui(R(212, 40, 64, 9, K) + rows(3, i => R(44 + i * 80, 60, 72, 34, L, 5) + R(76 + i * 80, 68, 32, 6, M) + R(86 + i * 80, 79, 22, 8, B)) + rows(4, i => R(196, 110 + i * 21, 80, 7, L) + R(44, 110 + i * 21, 130, 7, L) + R(44 + [30, 74, 12, 52][i], 110 + i * 21, 130 - [30, 74, 12, 52][i], 7, i === 1 ? '#f08a24' : B))),
  price: ui(R(212, 40, 64, 9, K) + rows(5, i => R(186, 66 + i * 24, 90, 8, L) + R(44, 66 + i * 24, 34, 8, M)) + '<circle cx="128" cy="112" r="34" fill="none" stroke="#dbe2fb" stroke-width="16"/><circle cx="128" cy="112" r="34" fill="none" stroke="#1f45e0" stroke-width="16" stroke-dasharray="140 214" transform="rotate(-90 128 112)"/>'),
  orders: ui(R(248, 24, 44, 190, K, 8) + rows(4, i => R(260, 44 + i * 20, 20, 7, i ? '#4b5a80' : '#fff')) + rows(15, i => R(44 + i % 5 * 39, 48 + Math.floor(i / 5) * 48, 33, 40, [2, 6, 8, 12].includes(i) ? B : L, 5))),
  route: ui(R(176, 40, 100, 150, '#fff', 5) + rows(4, i => `<circle cx="264" cy="${56 + i * 36}" r="8" fill="${i < 2 ? B : L}"/>` + R(188, 49 + i * 36, 60, 7, i < 2 ? M : L) + R(208, 60 + i * 36, 40, 5, L)) + R(44, 40, 120, 160, L, 6) + '<path d="M44 92h120M96 40v160M44 150h120M140 40v160" stroke="#fff" stroke-width="7"/><path d="M62 180V150H96V92H140V62" fill="none" stroke="#1f45e0" stroke-width="5" stroke-linejoin="round"/><circle cx="62" cy="180" r="7" fill="#10172a"/><circle cx="140" cy="60" r="9" fill="#f08a24"/>'),
  aging: ui(R(212, 40, 64, 9, K) + rows(6, i => R(236 - i * 37, 190 - [96, 74, 52, 60, 34, 22][i], 26, 110, i === 3 ? '#f08a24' : i < 2 ? B : M, 4)) + R(44, 40, 60, 9, L)),
  shop: ui(R(212, 40, 64, 9, K) + R(44, 38, 26, 13, B, 6) + rows(3, i => R(44 + i * 80, 64, 72, 70, L, 6) + `<circle cx="${80 + i * 80}" cy="98" r="18" fill="${[M, '#f08a24', B][i]}"/>` + R(66 + i * 80, 143, 50, 7, K) + R(86 + i * 80, 156, 30, 7, M) + R(44 + i * 80, 170, 72, 18, B, 5))),
  tender: ui(R(204, 40, 72, 9, K) + rows(4, i => R(44, 62 + i * 34, 232, 27, i ? '#f3f5fd' : L, 5) + R(156, 69 + i * 34, 108, 6, i ? M : B) + R(196, 79 + i * 34, 68, 5, '#c5cfee') + R(54, 71 + i * 34, 40, 10, [B, M, M, '#c5cfee'][i], 5))),
  menu: ui(rows(20, i => R(44 + i % 5 * 47, 44 + Math.floor(i / 5) * 38, 42, 32, i < 5 ? K : L, 4) + (i > 4 ? `<path d="M${58 + i % 5 * 47} ${60 + Math.floor(i / 5) * 38}l5 5 9-10" fill="none" stroke="${i === 12 ? '#f08a24' : B}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>` : ''))),
  audit: ui('<path d="M108 58l42 15v33c0 28-19 46-42 56-23-10-42-28-42-56V73z" fill="#1f45e0"/><path d="M90 110l13 13 25-28" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>' + rows(4, i => R(184, 66 + i * 28, 70, 8, L) + `<circle cx="268" cy="${70 + i * 28}" r="7" fill="${i === 2 ? '#f08a24' : M}"/>`))
};

// כרטיס: [סוג, תמונה או איור, שם, תיאור, אתר חי, GitHub]. בלי קישורים = מערכת פרטית
const GH = 'https://github.com/shanilabin/';
const PROJECTS = [
  ['ai', 'strauss', 'Strauss Drive', 'יועץ AI לעובדי שטראוס, שמחשב איך כל בחירת רכב משפיעה על שכר הנטו. נבנה בהאקתון AI קוד פתוח 2026.', 'https://strauss-web.vercel.app', GH + 'strauss-car-advisor'],
  ['ai', 'archai', 'ArchAI', 'פלטפורמה לאדריכלים: בדיקת שרטוטים, הדמיות וכתב כמויות לאקסל.', 'https://arch-ai-liard.vercel.app', GH + 'ArchAI'],
  ['sys', 'stock', 'ניהול רכש ומלאי', 'הצעות ספקים, הזמנות רכש, קבלת סחורה, מלאי לפי תוקף ועלויות ייצור למפעל מזון.'],
  ['sys', 'orders', 'ניהול קייטרינג מוסדי', 'לקוחות, תפריטים ואלרגנים, הזמנות, חישובי ייצור ואריזה, מדבקות וקווי הפצה.'],
  ['web', 'naama', 'נעמה, קסמים מתוקים', 'אתר לעסק של עוגות וסדנאות, עם מערכת ניהול לתמונות, למחירים, לפניות ולדיוור.', 'https://naama-cakes.vercel.app', GH + 'naama-cakes'],
  ['sys', 'route', 'ניהול משלוחים', 'אפליקציה לנהגים עם ניווט והוכחת מסירה, ולוח בקרה למנהל בזמן אמת.'],
  ['sys', 'price', 'תמחור והצעות מחיר', 'חישוב עלות מתכונים ותפריטים לפי מחירי הספקים, והפקת הצעות מחיר ללקוח.'],
  ['web', 'shiraduo', 'SHIRADUO', 'אתר תדמית לסטודיו אדריכלות, עם גלריית פרויקטים ומגזין.', 'https://shanilabin.github.io/SHIRADUO/', GH + 'SHIRADUO'],
  ['sys', 'aging', 'דוח גיול חובות', 'חיבור ל-Priority שמציג את חובות הלקוחות לפי תנאי התשלום של כל אחד.'],
  ['ai', 'tender', 'סוכן מכרזים', 'איתור יומי של מכרזים ציבוריים, דירוג לפי התאמה לעסק וסיכום במייל.', '', GH + 'tender-agent'],
  ['ai', 'menu', 'בדיקת תפריטים לילדים', 'כלי שמתחבר ל-Claude ובודק ערכים תזונתיים, אלרגנים והתאמה להנחיות משרד הבריאות.', '', GH + 'kids-nutrition-mcp'],
  ['ai', 'audit', 'ביקורת אתרים', 'בדיקת נגישות, קישורים ואבטחה, עם דוח מסודר והצעת תיקון לכל ממצא.', '', GH + 'site-audit'],
  ['web', 'shop', 'חנות מזון מקוונת', 'קטלוג, קופה, מנויים ואזור אישי, עם מערכת ניהול מלאה.']
];
$('#grid').innerHTML = PROJECTS.map(([k, p, t, d, live, gh]) => `<article class="card" data-k="${k}">
  <div class="pic">${ART[p] || `<img loading="lazy" src="img/${p}.jpg" width="1360" height="850" alt="צילום מסך של ${t}">`}</div>
  <div class="body"><h3>${t}</h3><p>${d}</p><div class="foot">${live ? `<a href="${live}" aria-label="לאתר של ${t}">לאתר</a>` : ''}${gh ? `<a href="${gh}" aria-label="${t} ב-GitHub">GitHub</a>` : ''}${live || gh ? '' : '<span>מערכת פרטית</span>'}</div></div></article>`).join('');

$('#tabs').innerHTML = [['all', 'הכול'], ['ai', 'בינה מלאכותית'], ['sys', 'מערכות ניהול'], ['web', 'אתרים וחנויות']]
  .map(([k, t]) => `<button type="button" data-k="${k}" aria-pressed="${k === 'all'}">${t}</button>`).join('');
$('#tabs').onclick = e => {
  const k = e.target.dataset.k; if (!k) return;
  document.querySelectorAll('#tabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k));
  document.querySelectorAll('.card').forEach(c => { c.hidden = k !== 'all' && c.dataset.k !== k; });
};

$('#form').onsubmit = e => {
  e.preventDefault();
  const body = `שם: ${$('#name').value}\nטלפון: ${$('#phone').value}\n\n${$('#msg').value}`;
  location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('פנייה מהאתר')}&body=${encodeURIComponent(body)}`;
  $('#note').textContent = 'ההודעה מוכנה בתוכנת המייל שלך. נשאר רק ללחוץ שם על שליחה.';
};
