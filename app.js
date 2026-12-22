// ===== פרטי קשר: משנים רק כאן =====
const CONTACT = {
  email: 'shani0548493751@gmail.com',
  whatsapp: '' // מספר בפורמט בינלאומי, למשל 972500000000. ריק = הכפתור מוסתר
};

const $ = s => document.querySelector(s);

// ---------- הלוח בפתיחה: [סוג הפתק, הבלגן, כותרת מסודרת, פירוט, דורש תשומת לב] ----------
const BOARD = {
  'הזמנות': [
    ['wa', 'היי, אפשר עוד 20 מנות למחר??', 'גן הדקל', '20 מנות נוספו למחר'],
    ['note', 'לחזור לרונית!!', 'רונית, צהרון אלון', 'לחזור עד 10:00', 1],
    ['mail', 'FW: FW: הזמנה מתוקנת (סופי)', 'הזמנה 4471', 'אושרה, 140 מנות'],
    ['wa', 'ותזכרו 3 בלי גלוטן', '3 ללא גלוטן', 'מדבקה נפרדת']],
  'מטבח': [
    ['xls', '=SUM(C4:C19)  #REF!', 'אורז, 62 ק״ג', 'לפי 1,240 מנות'],
    ['note', 'נגמרות עגבניות', 'עגבניות', 'הזמנה יצאה לספק'],
    ['rcpt', 'עוף טרי 180 ק״ג תוקף 24/12', 'עוף, אצווה 118', 'תוקף 24.12, יוצא ראשון', 1],
    ['note', 'מי בתורנות?', 'משמרת בוקר', '6 עובדים שובצו']],
  'משלוחים': [
    ['wa', 'איפה הנהג???', 'קו צפון', 'תחנה 7 מתוך 12'],
    ['wa', 'מסרתי, נשבע', 'נמסר ב-07:52', 'תמונה ומיקום נשמרו'],
    ['note', 'קו דרום: יוסי? משה?', 'קו דרום', 'משה, 9 תחנות'],
    ['xls', 'קרטונים  31? 34?', '34 קרטונים', 'נספרו ונסגרו']],
  'כספים': [
    ['rcpt', 'חשבונית 20931 סה״כ 4,870 ₪', 'חשבונית 20931', 'תואמת להזמנה'],
    ['note', 'לגבות!!!', 'חוב בפיגור', '12,300 ₪, יצאה תזכורת', 1],
    ['xls', 'מחירון_סופי_2.xlsx', 'מחיר מנה', 'עודכן ממחירי ספקים'],
    ['mail', 'השמן התייקר שוב?', 'שמן קנולה', 'עלה ב-8% אצל ספק אחד', 1]]
};
$('#cols').innerHTML = Object.entries(BOARD).map(([name, items]) =>
  `<section><h3>${name}</h3>${items.map(([k, m, t, d, w]) =>
    `<div class="card${w ? ' warn' : ''}"><div class="tidy"><b>${t}</b>${d}</div><div class="mess ${k}" aria-hidden="true">${m}</div></div>`).join('')}</section>`).join('');

{
  const hero = $('#hero'), stage = $('.stage'), board = $('#board'), cols = $('#cols');
  const ok = matchMedia('(prefers-reduced-motion:no-preference) and (min-height:600px)');
  const cards = [...document.querySelectorAll('.card')].map(el => ({ el, mess: el.querySelector('.mess'), tidy: el.querySelector('.tidy') }));
  const clamp = v => Math.min(1, Math.max(0, v)), ease = t => t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;
  let live = [], cur = 0, mx = 0, my = 0, sx = 0, sy = 0, raf = 0;

  function measure() {
    document.documentElement.classList.toggle('scrub', ok.matches);
    live = cards.filter(c => c.el.offsetParent);
    const W = cols.offsetWidth, H = cols.offsetHeight, n = live.length;
    const across = W > 560 ? 4 : 2, tall = W > 560 && innerWidth > 960 ? 1.2 : 1, down = Math.ceil(n / across);
    live.forEach((c, i) => {
      // פיזור קבוע שנראה אקראי: כל פתק מקבל תא אחר ברשת ומוזז מתוכו
      const s = (i * 5 + 2) % n, r = k => ((Math.sin((i + 1) * k) * 43758.5) % 1 + 1) % 1;
      const x = c.el.offsetLeft + c.el.offsetWidth / 2, y = c.el.offsetTop + c.el.offsetHeight / 2;
      c.dx = (s % across + .5 + (r(12.9) - .5) * .5) / across * W - x;
      c.dy = (Math.floor(s / across) + .5 + (r(78.2) - .5) * .5) / down * H * tall - H * (tall - 1) / 2 - y;
      c.rot = (r(37.7) - .5) * 38; c.depth = .4 + r(9.1);
    });
    tick();
  }
  const target = () => ok.matches ? clamp(-hero.getBoundingClientRect().top / ((hero.offsetHeight - stage.offsetHeight) * .82)) : 1;

  function draw() {
    board.style.setProperty('--p', clamp((cur - .3) / .4));
    live.forEach((c, i) => {
      const t = ease(clamp((cur - i / live.length * .4) / .6)), k = 1 - t;
      c.el.style.transform = `translate(${c.dx * k + sx * c.depth * k}px,${c.dy * k + sy * c.depth * k - Math.sin(t * Math.PI) * 46}px) rotate(${c.rot * k}deg)`;
      c.el.style.zIndex = t > .02 && t < .98 ? 5 : 1;
      c.mess.style.opacity = clamp((.72 - t) / .22);
      c.tidy.style.opacity = clamp((t - .5) / .22);
    });
  }
  function frame() {
    const g = target();
    cur += (g - cur) * .14; sx += (mx - sx) * .08; sy += (my - sy) * .08;
    if (Math.abs(g - cur) < .0005) cur = g;
    draw();
    raf = cur !== g || Math.abs(mx - sx) + Math.abs(my - sy) > .1 ? requestAnimationFrame(frame) : 0;
  }
  const tick = () => { raf ||= requestAnimationFrame(frame); };

  addEventListener('scroll', tick, { passive: true });
  addEventListener('resize', measure);
  ok.addEventListener('change', measure);
  hero.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    mx = (e.clientX / innerWidth - .5) * -46; my = (e.clientY / innerHeight - .5) * -46; tick();
  });
  $('#sort').onclick = () => scrollTo({ top: ok.matches ? (hero.offsetHeight - stage.offsetHeight) * .86 : board.offsetTop - 70 });
  measure(); cur = target(); draw();
  document.fonts?.ready.then(measure);
}

$('#says').innerHTML = [
  ['״ההזמנות מגיעות בוואטסאפ, במייל ובטלפון״', 'מערכת הזמנות אחת, שממנה יוצאים לבד דוח הייצור, המדבקות וקווי החלוקה.'],
  ['״הנהג אומר שמסר, הלקוח אומר שלא״', 'אפליקציית נהגים ששומרת תמונה, מיקום ושעה בכל תחנה, וממשיכה לעבוד גם בלי קליטה.'],
  ['״אין לנו מושג כמה המנה באמת עולה״', 'מתכונים שמחוברים למחירי הספקים, כך שהעלות והמחיר מתעדכנים יחד.'],
  ['״כל עובד שואל את אותה שאלה״', 'יועץ AI בעברית שעונה לפי הכללים של החברה, ומעביר לאדם מה שהוא לא יודע.'],
  ['״מישהו חייב לעבור על כל אתרי המכרזים״', 'סוכן שסורק כל יום, מדרג לפי התאמה לעסק ושולח סיכום במייל.']
].map(([q, a]) => `<div><dt>${q}</dt><dd>${a}</dd></div>`).join('');

// ---------- קו הייצור ----------
const svg = s => `<svg viewBox="0 0 150 130" aria-hidden="true">${s}</svg>`;
const STATIONS = [
  ['קנייה ומחסן', 'השוואת הצעות ספקים, הזמנות רכש, קבלת סחורה מהטלפון ומלאי לפי אצווה ותוקף.',
    '<g fill="#ff3d14"><circle cx="45" cy="62" r="19"/><circle cx="78" cy="55" r="21"/><circle cx="110" cy="63" r="18"/></g><g fill="#ff8a66"><circle cx="39" cy="55" r="5"/><circle cx="71" cy="46" r="6"/><circle cx="104" cy="56" r="5"/></g><path d="M71 35q7 6 14 0l-3 8h-8z" fill="#4f9a3c"/><path d="M18 66h114v64H18z" fill="#d99a55"/><path d="M18 66h114v8H18zM18 94h114v6H18zM18 122h114v8H18z" fill="#a86a2f"/><path d="M18 66h12v64H18zM120 66h12v64h-12z" fill="#efb778"/>'],
  ['תמחור', 'עלות לכל מתכון לפי המחיר העדכני, אחוזי רווח, והצעות מחיר שננעלות ברגע השליחה.',
    '<path d="M28 60h94l12 70H16z" fill="#ffc4d9"/><path d="M75 60h47l12 70H75z" fill="#f39ab9"/><path d="M12 48h126q-6 16-24 16H36q-18 0-24-16z" fill="#fff"/><circle cx="75" cy="98" r="24" fill="#fff"/><path d="M75 98l12-15" stroke="#ff3d14" stroke-width="4" stroke-linecap="round"/><circle cx="75" cy="98" r="4" fill="#3a0a1e"/><path d="M42 48q4-24 33-24t33 24z" fill="#ffe14d"/><path d="M75 24q29 0 33 24H88q0-16-13-24z" fill="#e6bf1c"/>'],
  ['הזמנות ותפריטים', 'לקוחות, אתרים, תפריטים ואלרגנים. ההזמנות הופכות לבד לכמויות ייצור ואריזה.',
    '<path d="M30 20h90v110H30z" fill="#a86a2f"/><path d="M38 32h74v98H38z" fill="#fff"/><path d="M56 12h38v18H56z" fill="#ffc4d9"/><g stroke="#3a0a1e" stroke-width="4" stroke-linecap="round"><path d="M50 52h36M50 72h36M50 92h36M50 112h24"/></g><g fill="none" stroke="#ff3d14" stroke-width="4" stroke-linecap="round"><path d="M94 51l4 4 7-9M94 71l4 4 7-9M94 91l4 4 7-9"/></g>'],
  ['אריזה ומדבקות', 'חישוב קרטונים לכל לקוח, ומדבקות עם שם המנה והאלרגנים.',
    '<path d="M16 48h118v82H16z" fill="#d99a55"/><path d="M100 48h34v82h-34z" fill="#b97a3b"/><path d="M16 48l14-18h90l14 18z" fill="#efb778"/><path d="M66 30h18v44H66z" fill="#ffe3ed"/><path d="M28 80h56v38H28z" fill="#fff"/><path d="M34 88h30M34 96h20" stroke="#3a0a1e" stroke-width="3"/><path d="M34 104v9M39 104v9M43 104v9M49 104v9M53 104v9M60 104v9" stroke="#3a0a1e" stroke-width="2"/><circle cx="73" cy="106" r="6" fill="#ff3d14"/>'],
  ['חלוקה', 'אפליקציה לנהג עם סדר התחנות, ניווט והוכחת מסירה. למנהל יש תמונת מצב בזמן אמת.',
    '<path d="M52 36h90v76H52z" fill="#fff"/><path d="M52 92h90v20H52z" fill="#ffc4d9"/><path d="M52 52H30L10 82v30h42z" fill="#ff3d14"/><path d="M46 60H34L21 82h25z" fill="#bfe6fb"/><path d="M8 104h136v10H8z" fill="#7b2b4a"/><g fill="#14040b"><circle cx="36" cy="114" r="16"/><circle cx="114" cy="114" r="16"/></g><g fill="#ffe3ed"><circle cx="36" cy="114" r="6"/><circle cx="114" cy="114" r="6"/></g><path d="M97 48c-10 0-15 7-15 14 0 10 15 22 15 22s15-12 15-22c0-7-5-14-15-14z" fill="#ff3d14"/><circle cx="97" cy="62" r="5" fill="#fff"/>'],
  ['גבייה', 'דוח גיול חובות מתוך Priority, לפי תנאי התשלום האמיתיים של כל לקוח.',
    '<path d="M30 14h72v116H30z" fill="#fff"/><path d="M102 14l12 10v106h-12z" fill="#f39ab9"/><path d="M40 28h34" stroke="#3a0a1e" stroke-width="6"/><g fill="#ffc4d9"><path d="M40 78h10v28H40z"/><path d="M55 66h10v40H55z"/><path d="M70 84h10v22H70z"/></g><path d="M85 50h10v56H85z" fill="#ff3d14"/><g><ellipse cx="116" cy="122" rx="22" ry="8" fill="#c79d0c"/><ellipse cx="116" cy="116" rx="22" ry="8" fill="#ffe14d"/><ellipse cx="116" cy="110" rx="22" ry="8" fill="#c79d0c"/><ellipse cx="116" cy="104" rx="22" ry="8" fill="#ffe14d"/></g>']
];
$('#stations').innerHTML = STATIONS.map(([t, d, s]) => `<li>${svg(s)}<div><h3>${t}</h3><p>${d}</p></div></li>`).join('') + '<li class="belt" aria-hidden="true"></li>';
{
  const belt = $('.belt'), pic = $('#stations svg');
  const place = () => { belt.style.top = pic.getBoundingClientRect().height + 'px'; };
  const beltWatch = new ResizeObserver(place); beltWatch.observe(pic);
}

// ---------- סוכנים ----------
$('#trio').innerHTML = [
  ['<b>סיכום יומי, 3 מכרזים חדשים</b><span>הזנה לצהרונים, עירייה<em>התאמה גבוהה</em></span><span>ארוחות לבית ספר<em>התאמה בינונית</em></span><span>ציוד משרדי<em class="bad">לא מתאים</em></span>',
    'סוכן מכרזים', 'סורק מקורות ציבוריים פעם ביום, מדרג מכרזים מול פרופיל העסק ושולח סיכום. שום דבר לא מוגש בלי אישור.', 'tender-agent'],
  ['<b>תפריט שבועי, צהרון</b><span>אלרגנים לפי ילד<em>נבדק</em></span><span>קטניות<em>נבדק</em></span><span>ירק טרי ביום רביעי<em class="bad">חסר</em></span>',
    'בודק תפריטים לילדים', 'שרת שמתחבר ל-Claude ובודק תפריט מול הנחיות משרד הבריאות, ערכים תזונתיים ואלרגנים. לפני שימוש עובר גם דיאטנית.', 'kids-nutrition-mcp'],
  ['<b>דוח ביקורת אתר</b><span>תמונות בלי תיאור<em class="bad">לתקן קודם</em></span><span>קישור שבור<em class="bad">לתקן</em></span><span>חיבור מאובטח<em>תקין</em></span>',
    'סוכן ביקורת אתרים', 'בודק נגישות, קישורים שבורים ואבטחה, מדרג לפי חומרה ומציע תיקון לכל ממצא. הדוח יוצא כ-PDF.', 'site-audit']
].map(([o, t, d, r]) => `<article><div class="out">${o}</div><h3>${t}</h3><p>${d}</p><a class="lnk" href="https://github.com/shanilabin/${r}">לקוד</a></article>`).join('')
  + '<p style="grid-column:1/-1;font-size:14px">תוכן הכרטיסים הלבנים הוא דוגמה להמחשה.</p>';

// ---------- יצירת קשר ----------
{
  const TOPICS = ['הזמנות מכל כיוון', 'אקסלים שאף אחד לא מבין', 'משלוחים ונהגים', 'תמחור ועלויות', 'גבייה וחובות', 'שאלות שחוזרות על עצמן', 'חיבור ל-Priority', 'צריך אתר'];
  const msg = $('#msg'), on = new Set(); let touched = false;
  const link = () => {
    $('#mail').href = `mailto:${CONTACT.email}?subject=${encodeURIComponent('פנייה מהאתר')}&body=${encodeURIComponent(msg.value)}`;
    if (CONTACT.whatsapp) { $('#wa').hidden = false; $('#wa').href = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(msg.value)}`; }
  };
  const write = () => {
    if (!touched) msg.value = `היי שני,\n${on.size ? 'אשמח לעזרה עם:\n' + [...on].map(t => '- ' + t).join('\n') : 'אשמח לדבר על מערכת לעסק שלי.'}\n\nהעסק שלי: `;
    link();
  };
  $('#chips').innerHTML = TOPICS.map(t => `<button type="button" aria-pressed="false">${t}</button>`).join('');
  $('#chips').onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    const t = b.textContent, add = !on.has(t);
    add ? on.add(t) : on.delete(t); b.setAttribute('aria-pressed', add);
    if (touched) msg.value = add ? msg.value.trimEnd() + '\n- ' + t : msg.value.replace('\n- ' + t, '');
    write();
  };
  msg.oninput = () => { touched = true; link(); };
  $('#copy').onclick = async () => {
    try { await navigator.clipboard.writeText(msg.value); $('#note').textContent = 'ההודעה הועתקה'; }
    catch { msg.select(); $('#note').textContent = 'ההודעה מסומנת, אפשר להעתיק אותה'; }
  };
  write();
}
