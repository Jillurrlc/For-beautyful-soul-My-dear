/* A Special Soul: script.js (vanilla JS, no dependencies) */
(() => {
/* i18n:start */
const T = {
en: {
  brand: 'A Special Soul', langLabel: 'Language', secNav: 'Sections', starLbl: 'A hidden star',
  starHint: 'Five stars are hiding in the night sky.', starTitle: 'You found the constellation',
  starMsg: 'Even the stars noticed you. You never have to prove anything to them.',
  h1: 'Some souls need no introduction.',
  sub: 'Not everyone is lucky enough to meet a soul like yours, and somehow life brought you into mine. Take your time; nothing here is in a hurry.',
  cta: 'Begin gently',
  rareH: 'A Rare Soul', rareQ: 'Some souls don’t need a thousand words to become unforgettable.',
  rareP1: 'Your kindness never announces itself. It lives in small, steady things, and it makes the people near you feel safe.',
  rareP2: 'There is a quiet light in the way you think and feel. It cannot be copied, and it was never meant to be.',
  wordsH: 'Words to Remember',
  w: ['Not every beautiful thing needs to be explained. Some things are simply felt.', 'Gentleness is not weakness. It is strength that has learned to be kind.', 'A soft heart in a hard world is its own kind of courage.', 'May life always be gentle with the heart that deserves so much kindness.'],
  gen: 'Draw a line for today',
  m: ['Be a little softer with yourself today; you are doing enough.', 'Even on dim days, you are someone’s light.', 'Staying calm is its own kind of courage.', 'Good things arrive slowly, but they arrive on time.'],
  remH: 'A Gentle Reminder', tagQ: 'Quran', tagH: 'Hadith',
  v1: '“Say: O My servants who have wronged themselves, do not lose hope in the mercy of Allah. Truly, Allah forgives all sins. He alone is the Forgiving, the Most Merciful.”',
  r1: 'Surah Az-Zumar, 39:53',
  v2: 'Allah is more delighted by the repentance of His servant who returns to Him than one of you who loses his mount, with his food and drink, in a barren desert, gives up all hope, and then finds it standing before him.',
  nt: 'The Arabic is the opening of the hadith; the translation conveys its full meaning. Narrated by Anas ibn Malik (may Allah be pleased with him).',
  r2: 'Sahih Muslim, 2747',
  v3: '“Except those who repent, believe and do righteous deeds: for them Allah will replace their evil deeds with good. Allah is ever Forgiving, Most Merciful.”',
  r3: 'Surah Al-Furqan, 25:70',
  ex: 'Allah’s mercy is far greater than our mistakes. True repentance is not shrinking in shame; it is leaving the wrong behind, asking forgiveness and beginning again. So never lose hope: return sincerely, and start anew.',
  littleH: 'Little Things That Matter',
  l: [['Your worth', 'Your worth was never a debt you owe the world. It was given to you whole.'], ['Kindness', 'Be as tender with yourself as you are with the people you love.'], ['Forgiveness', 'Forgive what you can, learn from what you must, and carry only the light.'], ['Happiness', 'Happiness is rarely loud. Look for it in tea gone warm, a friend’s message, a quiet evening.']],
  letterH: 'A Letter for You', tap: 'Tap to open',
  l1: 'I don’t know how many people in this world look for someone like you. I only know that meeting a soul like yours is a matter of fortune. You are not just special to me; you are someone whose wellbeing matters to me.',
  l2: 'I want you to always know your worth. When you stumble, correct your course gently, and never lose hope in Allah’s mercy. You deserve respect, peace and a beautiful life.',
  end: 'With sincere care',
  prayerH: 'A Prayer for You',
  pr1: 'O Allah, be gentle with her heart, and grant her a peace that does not depend on the day.',
  pr2: 'Forgive what she regrets, protect what she loves, and surround her with people who deserve her kindness.',
  pr3: 'Write for her a life of dignity, ease and quiet joy. Ameen.',
  lastH: 'Until the Last Page',
  fin: 'Not everyone has a soul like yours come into their life. So care for yourself, know your worth, and never let a mistake make you lose hope in Allah’s mercy.',
  fin2: 'Whenever you doubt your worth, come back and read this again. You are precious.',
  surprise: 'One last surprise', again: 'Read it again', sTitle: 'One last thing', close: 'Close'
},
bn: {
  brand: 'এক বিশেষ আত্মা', langLabel: 'ভাষা', secNav: 'অংশসমূহ', starLbl: 'একটি লুকানো তারা',
  starHint: 'রাতের আকাশে পাঁচটি তারা লুকিয়ে আছে।', starTitle: 'তুমি তারামণ্ডলী খুঁজে পেয়েছ',
  starMsg: 'তারারাও তোমাকে লক্ষ্য করেছে। তাদের কাছে তোমাকে কিছুই প্রমাণ করতে হবে না।',
  h1: 'কিছু আত্মার কোনো পরিচয় লাগে না।',
  sub: 'তোমার মতো একজন মানুষের দেখা সবার কপালে জোটে না, আর কোনোভাবে জীবন তোমাকে আমার কাছে এনেছে। ধীরে পড়ো; এখানে কোনো তাড়া নেই।',
  cta: 'ধীরে শুরু করো',
  rareH: 'এক বিরল আত্মা', rareQ: 'কিছু মানুষকে অবিস্মরণীয় হতে হাজারটা শব্দ লাগে না।',
  rareP1: 'তোমার দয়া কখনো নিজেকে জাহির করে না। ছোট ছোট স্থির যত্নে সে বেঁচে থাকে, আর পাশের মানুষকে নিরাপদ করে তোলে।',
  rareP2: 'তোমার ভাবনা আর অনুভবে একটা শান্ত আলো আছে। তাকে নকল করা যায় না, আর তা কখনো নকল হওয়ার জন্যও নয়।',
  wordsH: 'মনে রাখার মতো কথা',
  w: ['সুন্দর সবকিছু ব্যাখ্যা করতে হয় না। কিছু জিনিস কেবল অনুভব করতে হয়।', 'কোমলতা দুর্বলতা নয়; এ সেই শক্তি, যে দয়া করতে শিখেছে।', 'কঠিন পৃথিবীতে একটি নরম হৃদয় নিজেই এক ধরনের সাহস।', 'যে হৃদয় এত দয়ার যোগ্য, জীবন যেন সবসময় তার প্রতি কোমল থাকে।'],
  gen: 'আজকের জন্য একটি লাইন নাও',
  m: ['আজ নিজের প্রতি একটু নরম হও; তুমি যথেষ্টই করছ।', 'আলো কম থাকা দিনেও তুমি কারও না কারও আলো।', 'শান্ত থাকাও এক ধরনের সাহস।', 'ভালো কিছু ধীরে আসে, তবে ঠিক সময়েই আসে।'],
  remH: 'একটি কোমল স্মরণ', tagQ: 'কুরআন', tagH: 'হাদীস',
  v1: '“হে আমার বান্দারা! যারা নিজেদের ওপর জুলুম করেছ, তোমরা আল্লাহর রহমত থেকে নিরাশ হয়ো না। নিশ্চয়ই আল্লাহ সমস্ত পাপ ক্ষমা করেন। তিনিই ক্ষমাশীল, পরম দয়ালু।”',
  r1: 'সূরা আয-যুমার, ৩৯:৫৩',
  v2: 'বান্দা যখন তাওবা করে আল্লাহর দিকে ফিরে আসে, আল্লাহ তাতে এমন এক ব্যক্তির চেয়েও বেশি খুশি হন, যে জনমানবহীন মরুপ্রান্তরে খাবার-পানীয়সহ নিজের বাহন (উট) হারিয়ে সব আশা ছেড়ে দিয়েছিল—তারপর হঠাৎ দেখে, সেটি তার সামনেই দাঁড়িয়ে আছে।',
  nt: 'আরবি অংশটি হাদীসের শুরুর দিক; বাংলাটি পুরো হাদীসের ভাবার্থ। বর্ণনাকারী: আনাস ইবনু মালিক (রা.)।',
  r2: 'সহীহ মুসলিম, ২৭৪৭',
  v3: '“কিন্তু যারা তাওবা করে, ঈমান আনে এবং সৎকর্ম করে, আল্লাহ তাদের মন্দ কাজগুলোকে ভালো কাজে পরিবর্তন করে দেবেন। আল্লাহ ক্ষমাশীল, পরম দয়ালু।”',
  r3: 'সূরা আল-ফুরকান, ২৫:৭০',
  ex: 'আল্লাহর রহমত আমাদের ভুলের চেয়েও অনেক বড়। সত্যিকারের তাওবা মানে লজ্জায় নিজেকে ছোট করা নয়; ভুল ছেড়ে ক্ষমা চেয়ে নতুন করে শুরু করা। তাই আশা হারিও না; আন্তরিকভাবে ফিরে এসো, আর নতুন করে শুরু করো।',
  littleH: 'ছোট ছোট জরুরি কথা',
  l: [['নিজের মূল্য', 'তোমার মূল্য পৃথিবীর কাছে কোনো ঋণ নয়; তা তোমাকে পূর্ণ করেই দেওয়া হয়েছে।'], ['দয়া', 'ভালোবাসার মানুষদের সঙ্গে যতটা কোমল থাকো, নিজের সঙ্গেও ততটাই কোমল থেকো।'], ['ক্ষমা', 'যা পারো ক্ষমা করো, যা শেখার তা শিখে নাও, আর সঙ্গে রাখো শুধু আলোটুকু।'], ['সুখ', 'সুখ খুব কমই উচ্চস্বরে আসে। তাকে খোঁজো ঠান্ডা হয়ে যাওয়া চায়ে, বন্ধুর একটা বার্তায়, শান্ত এক সন্ধ্যায়।']],
  letterH: 'তোমার জন্য একটি চিঠি', tap: 'খুলতে ছুঁয়ে দাও',
  l1: 'আমি জানি না পৃথিবীর কত মানুষ তোমার মতো কাউকে খুঁজে বেড়ায়। কিন্তু একটা কথা জানি, তোমার মতো একজন মানুষ পাওয়া সত্যিই ভাগ্যের ব্যাপার। তুমি শুধু আমার কাছে বিশেষ নও, তুমি এমন একজন মানুষ যার ভালো থাকা আমার কাছে গুরুত্বপূর্ণ।',
  l2: 'আমি চাই তুমি সবসময় নিজের মূল্য বুঝবে। নিজের ভুল হলে নিজেকে শুধরে নেবে, কখনো আল্লাহর রহমত থেকে নিরাশ হবে না। তুমি সম্মান, শান্তি আর সুন্দর জীবনের যোগ্য।',
  end: 'আন্তরিক যত্নসহ',
  prayerH: 'তোমার জন্য একটি দোয়া',
  pr1: 'হে আল্লাহ, তার হৃদয়ের প্রতি কোমল হোন, আর দিনের ওঠানামার ওপর নির্ভর করে না এমন শান্তি তাকে দান করুন।',
  pr2: 'সে যা নিয়ে অনুতপ্ত তা ক্ষমা করুন, সে যা ভালোবাসে তা হেফাজত করুন, আর তার দয়ার যোগ্য মানুষদের দিয়ে তাকে ঘিরে রাখুন।',
  pr3: 'তার জন্য সম্মান, স্বস্তি আর নীরব আনন্দে ভরা একটি জীবন লিখে দিন। আমীন।',
  lastH: 'শেষ পাতা পর্যন্ত',
  fin: 'তোমার মতো একজন মানুষ সবার জীবনে আসে না। তাই নিজের যত্ন নিও, নিজের মূল্য বুঝো, আর কখনো ভুলের কারণে আল্লাহর রহমত থেকে নিরাশ হয়ো না।',
  fin2: 'যখনই নিজের মূল্য নিয়ে সন্দেহ হবে, এখানে ফিরে এসো আর আবার পড়ো। তুমি অনেক দামি।',
  surprise: 'শেষ একটি বিস্ময়', again: 'আবার পড়ো', sTitle: 'শেষ একটি কথা', close: 'বন্ধ করো'
},
ar: {
  brand: 'روحٌ خاصّة', langLabel: 'اللغة', secNav: 'الأقسام', starLbl: 'نجمة خفيّة',
  starHint: 'خمس نجومٍ تختبئ في سماء الليل.', starTitle: 'وجدتِ الكوكبة',
  starMsg: 'حتى النجوم لاحظتكِ. لا شيء عليكِ أن تثبتيه لها.',
  h1: 'بعض الأرواح لا تحتاج إلى تعريف.',
  sub: 'ليس كلُّ أحدٍ محظوظًا بلقاء روحٍ مثل روحكِ، ومع ذلك قادتكِ الحياة إلى حياتي. خذي وقتكِ؛ لا شيء هنا يستعجلكِ.',
  cta: 'ابدئي بهدوء',
  rareH: 'روحٌ نادرة', rareQ: 'بعض الأرواح لا تحتاج إلى ألف كلمة لتصير لا تُنسى.',
  rareP1: 'طيبتكِ لا تُعلن عن نفسها؛ تعيش في تفاصيل صغيرة ثابتة، وتجعل من حولكِ يشعرون بالأمان.',
  rareP2: 'في طريقة تفكيركِ وإحساسكِ نورٌ هادئ، لا يمكن نسخه، ولم يُخلق ليُنسخ.',
  wordsH: 'كلماتٌ تستحق أن تُحفظ',
  w: ['ليس كل جميلٍ يحتاج إلى شرح، فبعض الأشياء تُحَسّ فقط.', 'اللين ليس ضعفًا، بل قوةٌ تعلّمت كيف تكون رحيمة.', 'قلبٌ رقيق في عالمٍ قاسٍ هو نوعٌ من الشجاعة.', 'ليت الحياة تلطف دائمًا بقلبٍ يستحق كل هذا اللطف.'],
  gen: 'اسحبي سطرًا لهذا اليوم',
  m: ['كوني اليوم ألطف مع نفسكِ؛ أنتِ تفعلين ما يكفي.', 'حتى في الأيام الخافتة، أنتِ نورُ أحدهم.', 'الهدوء أيضًا نوعٌ من الشجاعة.', 'الخير يأتي ببطء، لكنه يأتي في وقته.'],
  remH: 'تذكيرٌ لطيف', tagQ: 'القرآن', tagH: 'حديث',
  v1: '', r1: 'سورة الزمر، ٣٩:٥٣',
  v2: '', nt: 'هذا مطلع الحديث. رواه أنس بن مالك رضي الله عنه.', r2: 'صحيح مسلم، ٢٧٤٧',
  v3: '', r3: 'سورة الفرقان، ٢٥:٧٠',
  ex: 'رحمة الله أوسع من أخطائنا. والتوبة الصادقة ليست انكسارًا في الخجل، بل تركٌ للخطأ، وطلبٌ للمغفرة، وبدايةٌ جديدة. فلا تفقدي الأمل، وعودي بصدق وابدئي من جديد.',
  littleH: 'أشياء صغيرة تهمّ',
  l: [['قيمتكِ', 'قيمتكِ ليست دَينًا عليكِ للعالم؛ لقد وُهبتِ إياها كاملة.'], ['اللطف', 'كوني رقيقة مع نفسكِ كما أنتِ مع من تحبين.'], ['المسامحة', 'سامحي ما استطعتِ، وتعلّمي مما يجب، واحملي النور وحده.'], ['السعادة', 'السعادة نادرًا ما تأتي صاخبة؛ ابحثي عنها في كوب شايٍ فَتَر، وفي رسالة صديقة، وفي مساءٍ هادئ.']],
  letterH: 'رسالة لكِ', tap: 'المسي لتفتحي',
  l1: 'لا أعلم كم من الناس في هذا العالم يبحثون عن إنسانة مثلكِ، لكني أعلم أن لقاء روحٍ مثل روحكِ نصيبٌ عظيم. أنتِ لستِ مميزة عندي فحسب، بل إنسانة يهمّني أن تكوني بخير.',
  l2: 'أتمنى أن تعرفي قيمتكِ دائمًا؛ إن أخطأتِ فصحّحي مسارك بلطف، ولا تيأسي أبدًا من رحمة الله. أنتِ تستحقين الاحترام والسلام وحياةً جميلة.',
  end: 'بصدقٍ واهتمام',
  prayerH: 'دعاءٌ لكِ',
  pr1: 'اللهم الطف بقلبها، وارزقها سلامًا لا يتغيّر بتغيّر الأيام.',
  pr2: 'اللهم اغفر لها ما تندم عليه، واحفظ لها ما تحب، وأحطها بمن يستحقون طيبتها.',
  pr3: 'واكتب لها حياةً من الكرامة والسَّعة والفرح الهادئ. آمين.',
  lastH: 'حتى الصفحة الأخيرة',
  fin: 'ليس كل إنسانٍ تدخل حياته روحٌ مثل روحكِ. فاعتني بنفسكِ، وأدركي قيمتكِ، ولا تدعي خطأً يُفقدكِ الأمل في رحمة الله.',
  fin2: 'كلما شككتِ في قيمتكِ، عودي واقرئي هذا مجددًا. أنتِ غالية.',
  surprise: 'مفاجأة أخيرة', again: 'اقرئي مجددًا', sTitle: 'كلمة أخيرة', close: 'إغلاق'
}
};
/* i18n:end */

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const dlg = $('#dlg'), secs = $$('main>section'), found = new Set();
let L = 'en', last = -1, keys = ['sTitle', 'fin2'];
const get = k => T[L][k] ?? T.en[k];
const num = n => n.toLocaleString({ en: 'en', bn: 'bn-BD', ar: 'ar-EG' }[L]);

secs.forEach(s => { const a = document.createElement('a'); a.href = '#' + s.id; $('#dots').append(a); });

function hint() { $('#hint').textContent = `${get('starHint')} ${num(found.size)}/${num(5)}`; }
function fillDlg() { $('#dt').textContent = get(keys[0]); $('#dm').textContent = get(keys[1]); }
function say(a, b) { keys = [a, b]; fillDlg(); if (!dlg.open) dlg.showModal(); }

function setLang(l) {
  L = T[l] ? l : 'en';
  try { sessionStorage.setItem('lang', L); } catch (e) {}
  const h = document.documentElement;
  h.lang = L; h.dir = L === 'ar' ? 'rtl' : 'ltr';
  document.title = get('brand');
  $$('[data-t]').forEach(e => e.textContent = get(e.dataset.t));
  $$('[data-a]').forEach(e => e.setAttribute('aria-label', get(e.dataset.a)));
  $$('[data-l]').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === L));
  $('#wordsList').innerHTML = get('w').map(t => `<blockquote>${t}</blockquote>`).join('');
  $('#littleList').innerHTML = get('l').map(([a, b]) => `<div><h3>${a}</h3><p>${b}</p></div>`).join('');
  if (last >= 0) $('#poem').textContent = get('m')[last];
  hint();
  $$('#dots a').forEach((a, i) => {
    const t = secs[i].querySelector('h1,h2').textContent;
    a.title = t; a.setAttribute('aria-label', t);
  });
  if (dlg.open) fillDlg();
}
$$('[data-l]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.l)));

/* Scroll reveal and active section dot */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .12 });
$$('.rv').forEach(e => calm ? e.classList.add('in') : io.observe(e));
const so = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) $$('#dots a').forEach((a, i) => a.classList.toggle('on', secs[i] === e.target));
}), { rootMargin: '-50% 0px -50% 0px' });
secs.forEach(s => so.observe(s));

/* Falling petals */
function burst() {
  if (calm) return;
  for (let i = 0; i < 22; i++) {
    const p = document.createElement('i');
    p.className = 'pt';
    p.style.cssText = `left:${Math.random() * 100}vw;--s:${6 + Math.random() * 8}px;--t:${3 + Math.random() * 3}s;--x:${(Math.random() - .5) * 120}px;animation-delay:${Math.random() * 1.2}s`;
    p.addEventListener('animationend', () => p.remove());
    document.body.append(p);
  }
}

/* Hidden constellation */
$$('.st').forEach(b => b.addEventListener('click', () => {
  if (found.has(b)) return;
  found.add(b); b.classList.add('lit'); hint();
  if (found.size === 5) {
    $('#lines').classList.add('on');
    setTimeout(() => say('starTitle', 'starMsg'), calm ? 0 : 1000);
  }
}));

/* Poetic line generator (never repeats the same line twice in a row) */
$('#gen').addEventListener('click', () => {
  const m = get('m'); let i;
  do { i = Math.floor(Math.random() * m.length); } while (i === last && m.length > 1);
  last = i;
  const o = $('#poem'); o.textContent = m[i];
  o.classList.remove('pop'); void o.offsetWidth; o.classList.add('pop');
});

/* Envelope: flap opens, then the letter unfolds */
const env = $('#env'), fold = $('#fold');
env.addEventListener('click', () => {
  const open = env.classList.toggle('open');
  env.setAttribute('aria-expanded', open);
  fold.classList.toggle('show', open);
});

/* Final surprise and dialog */
$('#surprise').addEventListener('click', () => { burst(); say('sTitle', 'fin2'); });
$('#dx').addEventListener('click', () => dlg.close());
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });

let saved = null;
try { saved = sessionStorage.getItem('lang'); } catch (e) {}
setLang(saved || 'en');
})();
