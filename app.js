// ===== פרטי קשר: משנים רק כאן =====
const CONTACT_EMAIL = 'shani0548493751@gmail.com';

const $ = s => document.querySelector(s);
const GH = 'https://github.com/shanilabin/';

// [תמונה, שם, תיאור, אתר, GitHub]
const SITES = [
  ['bikurim', 'ביכורים Premium', 'אתר הזמנות לקייטרינג לאירועים: חבילות ותפריטים, אשף הזמנה עם מנוע מחירים ומערכת ניהול.', 'https://orders.bikurim.biz'],
  ['shiraduo', 'SHIRADUO', 'אתר תדמית לסטודיו אדריכלות, עם גלריית פרויקטים ומגזין.', 'https://shanilabin.github.io/SHIRADUO/', GH + 'SHIRADUO'],
  ['archai', 'ArchAI', 'פלטפורמה לאדריכלים: בדיקת שרטוטים, הדמיות וכתב כמויות לאקסל.', 'https://arch-ai-liard.vercel.app', GH + 'ArchAI'],
  ['naama', 'נעמה, קסמים מתוקים', 'אתר לעסק של עוגות וסדנאות, עם מערכת לניהול תמונות, מחירים, פניות ודיוור.', 'https://naama-cakes.vercel.app', GH + 'naama-cakes'],
  ['strauss', 'Strauss Drive', 'יועץ AI שמחשב לעובדי שטראוס איך בחירת רכב משפיעה על הנטו. נבנה בהאקתון AI קוד פתוח 2026.', 'https://strauss-web.vercel.app', GH + 'strauss-car-advisor']
];
$('#sites').innerHTML = SITES.map(([p, t, d, live, gh], i) => `<article>
  <a class="shot" href="${live}" aria-label="לאתר ${t}"><img ${i > 1 ? 'loading="lazy" ' : ''}src="img/${p}.jpg" width="1360" height="850" alt="צילום מסך של ${t}"></a>
  <div class="cap"><div><h3>${t}</h3><p>${d}</p></div><div><a class="lnk" href="${live}" aria-label="לאתר ${t}">לאתר</a>${gh ? `<a class="lnk" href="${gh}" aria-label="${t} ב-GitHub">GitHub</a>` : ''}</div></div></article>`).join('');

// [שם, תיאור, קישור GitHub]. בלי קישור = מערכת פרטית
const SYSTEMS = [
  ['ניהול רכש ומלאי', 'הצעות ספקים, הזמנות רכש, קבלת סחורה, מלאי לפי תוקף ועלויות ייצור למפעל מזון.'],
  ['ניהול קייטרינג מוסדי', 'לקוחות, תפריטים ואלרגנים, הזמנות, חישובי ייצור ואריזה, מדבקות וקווי הפצה.'],
  ['ניהול משלוחים', 'אפליקציה לנהגים עם ניווט והוכחת מסירה, ולוח בקרה למנהל בזמן אמת.'],
  ['תמחור והצעות מחיר', 'עלות מתכונים ותפריטים לפי מחירי הספקים, והפקת הצעת מחיר ללקוח.'],
  ['דוח גיול חובות', 'חיבור ל-Priority שמציג את חובות הלקוחות לפי תנאי התשלום של כל אחד.'],
  ['חנות מזון מקוונת', 'קטלוג, קופה, מנויים ואזור אישי, עם מערכת ניהול מלאה.'],
  ['סוכן מכרזים', 'איתור יומי של מכרזים ציבוריים, דירוג לפי התאמה לעסק וסיכום במייל.', GH + 'tender-agent'],
  ['בדיקת תפריטים לילדים', 'ערכים תזונתיים, אלרגנים והתאמה להנחיות משרד הבריאות, בחיבור ל-Claude.', GH + 'kids-nutrition-mcp'],
  ['ביקורת אתרים', 'בדיקת נגישות, קישורים ואבטחה, עם דוח והצעת תיקון לכל ממצא.', GH + 'site-audit']
];
$('#systems').innerHTML = SYSTEMS.map(([t, d, gh]) => `<li><h3>${t}</h3><p>${d}</p>${gh ? `<a class="lnk" href="${gh}" aria-label="${t} ב-GitHub">GitHub</a>` : '<span>מערכת פרטית</span>'}</li>`).join('');

$('#form').onsubmit = e => {
  e.preventDefault();
  const body = `שם: ${$('#name').value}\nטלפון: ${$('#phone').value}\n\n${$('#msg').value}`;
  location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('פנייה מהאתר')}&body=${encodeURIComponent(body)}`;
  $('#note').textContent = 'ההודעה מוכנה בתוכנת המייל שלך. נשאר רק ללחוץ שם על שליחה.';
};

// ---------- קיר המסכים בפתיחה ----------
$('#wall').innerHTML = [['strauss', 'bikurim', 'wall-shiraduo', 'archai'], ['wall-strauss', 'shiraduo', 'naama']]
  .map(col => `<div class="col">${[...col, ...col].map(p => `<img src="img/${p}.jpg" width="1360" height="850" alt="">`).join('')}</div>`).join('');
