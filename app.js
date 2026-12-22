// ===== פרטי קשר: משנים רק כאן =====
// הטלפון והמייל מופיעים גם ב-index.html (פתיחה ויצירת קשר)
const EMAIL = 'shani0548493751@gmail.com', WHATSAPP = '972548493751';

const $ = s => document.querySelector(s);
const GH = 'https://github.com/shanilabin/';

// [תמונה, שם, תיאור, אתר, GitHub]
const AI_SHOTS = [
  ['strauss', 'Strauss Drive', 'יועץ AI שמחשב לעובדי שטראוס איך בחירת רכב משפיעה על הנטו. נבנה בהאקתון AI קוד פתוח 2026.', 'https://strauss-web.vercel.app', GH + 'strauss-car-advisor'],
  ['archai', 'ArchAI', 'פלטפורמה לאדריכלים: בדיקת שרטוטים, הדמיות וכתב כמויות לאקסל.', 'https://arch-ai-liard.vercel.app', GH + 'ArchAI']
];
const SITES = [
  ['bikurim', 'ביכורים Premium', 'אתר הזמנות לקייטרינג לאירועים: חבילות ותפריטים, אשף הזמנה עם מנוע מחירים ומערכת ניהול.', 'https://orders.bikurim.biz'],
  ['shiraduo', 'SHIRADUO', 'אתר תדמית לסטודיו אדריכלות, עם גלריית פרויקטים ומגזין.', 'https://shanilabin.github.io/SHIRADUO/', GH + 'SHIRADUO'],
  ['naama', 'נעמה, קסמים מתוקים', 'אתר לעסק של עוגות וסדנאות, עם מערכת לניהול תמונות, מחירים, פניות ודיוור.', 'https://naama-cakes.vercel.app', GH + 'naama-cakes']
];
const shots = list => list.map(([p, t, d, live, gh], i) => `<article>
  <a class="shot" href="${live}" aria-label="לאתר ${t}"><img ${i > 1 ? 'loading="lazy" ' : ''}src="img/${p}.jpg" width="1360" height="850" alt="צילום מסך של ${t}"></a>
  <div class="cap"><div><h3>${t}</h3><p>${d}</p></div><div><a class="lnk" href="${live}" aria-label="לאתר ${t}">לאתר</a>${gh ? `<a class="lnk" href="${gh}" aria-label="${t} ב-GitHub">GitHub</a>` : ''}</div></div></article>`).join('');
$('#ai-shots').innerHTML = shots(AI_SHOTS);
$('#sites').innerHTML = shots(SITES);

// [שם, תיאור, קישור GitHub]. בלי קישור = מערכת פרטית
const AI = [
  ['סוכן מכרזים', 'איתור יומי של מכרזים ציבוריים, דירוג לפי התאמה לעסק וסיכום במייל.', GH + 'tender-agent'],
  ['בדיקת תפריטים לילדים', 'ערכים תזונתיים, אלרגנים והתאמה להנחיות משרד הבריאות, בחיבור ל-Claude.', GH + 'kids-nutrition-mcp'],
  ['ביקורת אתרים', 'בדיקת נגישות, קישורים ואבטחה, עם דוח והצעת תיקון לכל ממצא.', GH + 'site-audit']
];
const SYSTEMS = [
  ['ניהול רכש ומלאי', 'הצעות ספקים, הזמנות רכש, קבלת סחורה, מלאי לפי תוקף ועלויות ייצור למפעל מזון.'],
  ['ניהול קייטרינג מוסדי', 'לקוחות, תפריטים ואלרגנים, הזמנות, חישובי ייצור ואריזה, מדבקות וקווי הפצה.'],
  ['ניהול משלוחים', 'אפליקציה לנהגים עם ניווט והוכחת מסירה, ולוח בקרה למנהל בזמן אמת.'],
  ['תמחור והצעות מחיר', 'עלות מתכונים ותפריטים לפי מחירי הספקים, והפקת הצעת מחיר ללקוח.'],
  ['דוח גיול חובות', 'חיבור ל-Priority שמציג את חובות הלקוחות לפי תנאי התשלום של כל אחד.'],
  ['חנות מזון מקוונת', 'קטלוג, קופה, מנויים ואזור אישי, עם מערכת ניהול מלאה.']
];
const rows = list => list.map(([t, d, gh]) => `<li><h3>${t}</h3><p>${d}</p>${gh ? `<a class="lnk" href="${gh}" aria-label="${t} ב-GitHub">GitHub</a>` : '<span>מערכת פרטית</span>'}</li>`).join('');
$('#ai').innerHTML = rows(AI);
$('#systems').innerHTML = rows(SYSTEMS);

$('#form').onsubmit = e => {
  e.preventDefault();
  const text = `היי שני, כאן ${$('#name').value}.\n${$('#msg').value}`;
  location.href = e.submitter?.value === 'mail'
    ? `mailto:${EMAIL}?subject=${encodeURIComponent('פנייה מהאתר')}&body=${encodeURIComponent(text)}`
    : `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
};

// ---------- קיר המסכים בפתיחה: צילומי מסך אמיתיים, ולמערכות פרטיות ולסוכנים מסכי המחשה ----------
const bars = a => a.map(([t, w, c]) => `<s style="--w:${w}%${c ? ';--c:#e39a6d' : ''}">${t}</s>`).join('');
const TILES = {
  agent: ['dk', '<b>סוכן מכרזים</b><p>סריקת מקורות</p><p>סינון לפי העסק</p><p>דירוג התאמה</p><p>סיכום במייל</p>'],
  stock: ['', '<b>רכש ומלאי</b>' + bars([['הזמנות', 82], ['קבלה', 64], ['מלאי', 91], ['תוקף', 28, 1]])],
  orders: ['', '<b>הזמנות וייצור</b><div class="kpi"><span>הזמנות</span><span>ייצור</span><span>משלוחים</span></div><div class="bars">' + [40, 62, 55, 88, 70, 96, 78, 60, 84].map(h => `<i style="height:${h}%"></i>`).join('') + '</div>'],
  connect: ['', '<b>חיבור בין מערכות</b><div class="net"><span>Priority</span><i></i><span>דוח חובות</span><span>הזמנות</span><i></i><span>ייצור</span></div>'],
  assist: ['dk', '<b>עוזר AI לעובדים</b><p>קורא מסמכים</p><p>שואל מה שחסר</p><p>מחשב ומסביר</p>'],
  audit: ['', '<b>סוכן ביקורת אתרים</b>' + bars([['נגישות', 74], ['קישורים', 92], ['אבטחה', 58, 1]])]
};
const tile = p => TILES[p] ? `<div class="tile ${TILES[p][0]}"><div>${TILES[p][1]}</div></div>` : `<img src="img/${p}.jpg" width="1360" height="850" alt="">`;
$('#wall').innerHTML = [['audit', 'stock', 'agent', 'archai'], ['connect', 'orders', 'wall-strauss', 'assist', 'bikurim']]
  .map(col => `<div class="col">${[...col, ...col].map(tile).join('')}</div>`).join('');
