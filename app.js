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

// ---------- פתיחה: סבך קווים שמתיישר ----------
{
  const cv = $('#lines'), g = cv.getContext('2d'), hero = $('#hero');
  const still = matchMedia('(prefers-reduced-motion:reduce)');
  const N = 44, P = 150, rnd = (i, k) => ((Math.sin(i * k + k) * 43758.5453) % 1 + 1) % 1;
  const L = Array.from({ length: N }, (_, i) => ({
    a: rnd(i, 12.98) * 6.28, b: rnd(i, 78.23) * 6.28, c: rnd(i, 37.71) * 6.28,
    f: 5 + rnd(i, 9.17) * 6, h: 4 + rnd(i, 5.31) * 7, r: .55 + rnd(i, 3.77) * .75, s: rnd(i, 21.4)
  }));
  let W, H, wide, paint, raf = 0, seen = true;
  const smooth = v => { v = Math.min(1, Math.max(0, v)); return v * v * (3 - 2 * v); };
  function size() {
    const d = Math.min(devicePixelRatio || 1, 2);
    W = hero.clientWidth; H = hero.clientHeight; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
    wide = W > 960;
    paint = g.createLinearGradient(wide ? W * .6 : W, 0, 0, 0);
    paint.addColorStop(0, 'rgba(217,138,95,0)'); paint.addColorStop(.14, 'rgba(217,138,95,.75)');
    paint.addColorStop(.5, 'rgba(232,190,165,.6)'); paint.addColorStop(.75, 'rgba(255,255,255,.6)'); paint.addColorStop(1, 'rgba(255,255,255,.6)');
    draw(performance.now());
  }
  function point(l, i, u, t) {
    const x0 = wide ? W * .6 : W * 1.02, cy = wide ? H * .52 : H * .77, R = wide ? Math.min(H * .2, W * .13) : Math.min(H * .1, W * .26);
    const m = 1 - smooth((u - .3) / .36), gap = (wide ? H * .52 : H * .3) / (N - 1);
    return [
      x0 * (1 - u) + m * R * .75 * l.r * Math.sin(u * l.h * 3 + l.b - t * .7),
      cy + (i - (N - 1) / 2) * gap * (1 - m) + m * R * l.r * (Math.sin(u * l.f * 2.4 + l.a + t) + .5 * Math.sin(u * l.h * 4 + l.c - t * .6))
    ];
  }
  function draw(ms) {
    const t = still.matches ? 2 : ms / 4200;
    g.clearRect(0, 0, W, H); g.strokeStyle = paint; g.lineWidth = 1;
    L.forEach((l, i) => {
      g.beginPath();
      for (let p = 0; p <= P; p++) { const q = point(l, i, p / P, t); p ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }
      g.stroke();
    });
    g.fillStyle = '#fff';
    L.forEach((l, i) => {
      if (i % 4) return;
      const u = (l.s + t * .22) % 1; if (u < .66) return;
      const q = point(l, i, u, t); g.beginPath(); g.arc(q[0], q[1], 2.2, 0, 7); g.fill();
    });
  }
  const loop = ms => { draw(ms); raf = seen && !still.matches ? requestAnimationFrame(loop) : 0; };
  const start = () => { if (!raf) raf = requestAnimationFrame(loop); };
  const heroSize = new ResizeObserver(size); heroSize.observe(hero);
  const heroSeen = new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen) start(); }); heroSeen.observe(hero);
  still.addEventListener('change', start);
  size(); start();
}
