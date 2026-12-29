'use strict';

/* All site text lives here. Edit a text once and it changes on the page.
   (The HTML files also hold the German text, only as a fallback without JavaScript.) */
const translations = {
  metaTitle: {
    de: 'Farmbyrd · Physische KI für die Landwirtschaft · in Entwicklung',
    en: 'Farmbyrd · Physical AI for agriculture · in development',
  },

  // Menu
  skip: { de: 'Zum Inhalt springen', en: 'Skip to content' },
  logoHomeLabel: { de: 'Farmbyrd, zur Startseite', en: 'Farmbyrd, to the home page' },
  navLabel: { de: 'Abschnitte', en: 'Sections' },
  navProblem: { de: 'Problem', en: 'Problem' },
  navHow: { de: 'So Soll es Funktionieren', en: 'How It Works' },
  navAbout: { de: 'Über Uns', en: 'About' },
  tipTop: { de: 'Nach oben', en: 'Back to top' },
  langLabel: { de: 'Sprache', en: 'Language' },
  newTab: { de: '(öffnet in neuem Tab)', en: '(opens in a new tab)' },

  // 1 Hero
  heroLabel: {
    de: 'Physische KI für die Landwirtschaft · in Entwicklung',
    en: 'Physical AI for agriculture · in development',
  },
  heroTitle: { de: 'Schutz, der abhebt.', en: 'Protection takes flight.' },
  rotForBefore: { de: 'Für', en: 'For' },
  rotForWords: {
    de: ['Ackerbauern', 'Rinderhalter', 'Schafhalter', 'Gemischtbetriebe'],
    en: ['crop farmers', 'cattle farmers', 'sheep keepers', 'mixed farms'],
  },
  rotForAll: {
    de: 'Für Ackerbauern, Rinderhalter, Schafhalter und Gemischtbetriebe',
    en: 'For crop farmers, cattle farmers, sheep keepers and mixed farms',
  },
  heroText: {
    de: 'Farmbyrd entwickelt eine Drohne, die in einer solarbetriebenen Station am Feldrand steht. Sie soll eine festgelegte Fläche bewachen und Saatkrähen, Krähen und andere ungebetene Gäste vertreiben, damit Ihre Saat bleibt, wo sie hingehört.',
    en: 'Farmbyrd is building a drone that lives in a solar-powered station at the edge of your field. It is designed to guard a set area and move rooks, crows and other unwanted visitors on, so your seed stays where it belongs.',
  },
  emailLabel: { de: 'E-Mail-Adresse', en: 'Email address' },
  waitlistButton: { de: 'Auf die Warteliste', en: 'Join the waitlist' },
  waitlistNote: {
    de: 'Kein Spam. Früher Zugang und ehrliche Updates, ein paar Mal im Jahr.',
    en: 'No spam. Early access and honest updates, a few times a year.',
  },
  waitlistPrivacy: { de: 'Wie wir mit Ihrer Adresse umgehen:', en: 'How we handle your address:' },
  waitlistSending: { de: 'Wird gesendet …', en: 'Sending …' },
  waitlistDone: {
    de: 'Fast geschafft. Bitte bestätigen Sie Ihre Adresse über den Link in der E-Mail, die wir Ihnen geschickt haben.',
    en: 'Almost done. Please confirm your address using the link in the email we sent you.',
  },
  waitlistInvalid: {
    de: 'Bitte prüfen Sie Ihre E-Mail-Adresse und versuchen Sie es noch einmal.',
    en: 'Please check your email address and try again.',
  },
  waitlistFailed: {
    de: 'Die Anmeldung hat nicht geklappt. Bitte versuchen Sie es später noch einmal.',
    en: "The sign-up didn't work. Please try again later.",
  },

  // 2 Problem
  problemLabel: { de: 'Das Problem', en: 'The problem' },
  statement: {
    de: 'Die Saatkrähen in Bayern haben sich in weniger als zehn Jahren verdoppelt.',
    en: 'Rooks in Bavaria have doubled in under ten years.',
  },
  rotDamageBefore: { de: 'Schäden durch', en: 'Damage from' },
  rotDamageWords: {
    de: ['Saatkrähen', 'Rabenkrähen', 'Tauben', 'Gänse', 'Füchse', 'Wölfe'],
    en: ['rooks', 'crows', 'pigeons', 'geese', 'foxes', 'wolves'],
  },
  rotDamageAfter: { de: 'kosten Landwirte jedes Jahr Geld.', en: 'costs farmers money every year.' },
  rotDamageAll: {
    de: 'Schäden durch Saatkrähen, Rabenkrähen, Tauben, Gänse, Füchse und Wölfe kosten Landwirte jedes Jahr Geld.',
    en: 'Damage from rooks, crows, pigeons, geese, foxes and wolves costs farmers money every year.',
  },
  stat1: { de: '18.874', en: '18,874' },
  stat1Text: {
    de: 'Brutpaare in Bayern 2023, gegenüber 8.650 im Jahr 2014',
    en: 'breeding pairs in Bavaria in 2023, up from 8,650 in 2014',
  },
  stat2: { de: '657.000 €+', en: '€657,000+' },
  stat2Text: {
    de: 'Schäden, gemeldet in einer einzigen Umfrage des Bauernverbands 2024',
    en: "in damage reported in a single 2024 farmers' union survey",
  },
  stat3: { de: '10–14', en: '10–14' },
  stat3Text: {
    de: 'Tage nach der Aussaat, in denen der größte Teil des Schadens entsteht',
    en: 'days after sowing, when most of the damage happens',
  },
  sources: {
    de: 'Quellen: Bayerisches Landesamt für Umwelt (LfU); Bayerischer Bauernverband, Umfrage 2024.',
    en: "Sources: Bavarian State Office for the Environment (LfU); Bavarian Farmers' Association survey 2024.",
  },

  // 3 How it works
  howLabel: { de: 'So soll es funktionieren', en: 'How it is designed to work' },
  howTitle: { de: 'Gebaut, um zu schützen, was Sie anbauen.', en: 'Built to guard what you grow.' },
  step1Title: { de: 'Fläche festlegen', en: 'Set your area' },
  step1Text: {
    de: 'Sie legen das Feld oder die Weide fest. Eine feste Station mit Solarstrom lädt die Drohne zwischen den Flügen.',
    en: 'You mark the field or pasture. A fixed solar-powered station charges the drone between flights.',
  },
  step2Title: { de: 'Nur eingreifen, wenn nötig', en: 'Act only when needed' },
  step2Text: {
    de: 'Die Drohne startet erst, wenn Tiere kommen, und wechselt jedes Mal Töne und Flugweg, damit sich die Vögel möglichst nicht daran gewöhnen.',
    en: 'The drone launches only when animals arrive, and changes its sounds and flight path every time, so birds have as little as possible to get used to.',
  },
  step3Title: { de: 'Sehen, was passiert ist', en: 'See what happened' },
  step3Text: {
    de: 'Jeder Einsatz wird festgehalten, damit Sie wissen, wann und wo die Tiere zurückkommen.',
    en: 'Every response is logged, so you know when and where animals come back.',
  },

  // 4 About
  aboutLabel: { de: 'Über uns', en: 'About us' },
  aboutBig: {
    de: 'Wir sind zwei Gründer aus dem Raum Augsburg. Bevor wir etwas bauen, wollen wir von den Landwirten lernen, die jedes Frühjahr damit kämpfen.',
    en: 'We are two founders from the Augsburg area. Before we build anything, we want to learn from the farmers who deal with this every spring.',
  },
  aboutSmall: {
    de: 'Farmbyrd steht ganz am Anfang. Wir sprechen mit Landwirten, recherchieren, was Tiere wirklich dauerhaft fernhält, und suchen Betriebe für erste Tests.',
    en: 'Farmbyrd is at an early stage. We are talking to farmers, researching what really keeps animals away, and looking for farms to test with.',
  },

  // 5 Survey
  surveyTitle: { de: 'Helfen Sie uns mit 3 Minuten.', en: 'Give us 3 minutes.' },
  surveyText: {
    de: 'Bevor wir etwas bauen, wollen wir verstehen, wie groß das Problem wirklich ist. Die Umfrage ist anonym.',
    en: 'Before we build anything, we want to understand how big the problem really is. The survey is anonymous (in German).',
  },
  surveyButton: { de: 'Zur Umfrage', en: 'Take the survey' },

  // 6 Test farm + final call
  joinTitle: { de: 'Ein sicherer Hof beginnt hier.', en: 'A safer farm starts here.' },
  joinText: {
    de: 'Früher Zugang und Neuigkeiten, sobald die Drohne Form annimmt. Betriebe in der Nähe von Augsburg können sich als Testbetrieb melden.',
    en: 'Early access and news as the drone takes shape. Farms near Augsburg can apply to be a test farm.',
  },
  testFarmButton: { de: 'Testbetrieb werden', en: 'Become a test farm' },

  // Footer
  imprint: { de: 'Impressum', en: 'Imprint' },
  privacy: { de: 'Datenschutz', en: 'Privacy' },

  // Image descriptions
  altHero: {
    de: 'Schafe und Lämmer grasen auf einem grünen Hügel, dahinter ein weites Tal mit Bäumen im goldenen Dunst',
    en: 'Sheep and lambs graze on a green hill above a wide valley of trees in golden haze',
  },
  altCorn: {
    de: 'Reifes Maisfeld im dichten Nebel, dahinter schemenhaft ein Strommast',
    en: 'Ripe corn field in thick mist with the faint outline of a power line behind it',
  },
  altBirds: {
    de: 'Ein großer Schwarm dunkler Vögel kreist in der Dämmerung über kahlen Bäumen',
    en: 'A large flock of dark birds circles over bare trees at dusk',
  },
  altCow: {
    de: 'Eine braune Kuh mit gelben Ohrmarken steht auf einer Wiese und schaut in die Kamera',
    en: 'A brown cow with yellow ear tags stands in a meadow and looks at the camera',
  },
  altValley: {
    de: 'Zwei Kühe grasen am Hang über einem Bauernhaus, dahinter grüne Hügel und Wälder im Abendlicht',
    en: 'Two cows graze on a slope above a farmhouse, with green hills and woods in evening light',
  },
  altCloseUp: {
    de: 'Eine schwarz-weiße Kuh schaut aus nächster Nähe in die Kamera, dahinter Kälber und ein Rind bei Sonnenuntergang',
    en: 'A black and white cow looks into the camera from close up, with calves and another animal behind it at sunset',
  },
  altRows: {
    de: 'Lange grüne Rebzeilen laufen auf einen bewaldeten Hügel unter blauem Himmel zu',
    en: 'Long green rows of vines run towards a wooded hill under a blue sky',
  },

  // impressum.html (placeholders only)
  imprintProvider: {
    de: '[TODO: Anbieter – Name, Rechtsform, Anschrift]',
    en: '[TODO: Provider – name, legal form, postal address]',
  },
  imprintContact: { de: '[TODO: Kontakt – E-Mail, Telefon]', en: '[TODO: Contact – email, phone]' },
  imprintRepresentatives: {
    de: '[TODO: Vertretungsberechtigte Personen]',
    en: '[TODO: Authorised representatives]',
  },
  imprintRegister: {
    de: '[TODO: Registereintrag und Umsatzsteuer-ID, falls vorhanden]',
    en: '[TODO: Register entry and VAT ID, if any]',
  },
  imprintContent: {
    de: '[TODO: Verantwortlich für den Inhalt]',
    en: '[TODO: Person responsible for the content]',
  },

  // datenschutz.html (placeholders only)
  privacyController: {
    de: '[TODO: Verantwortlicher – Name, Anschrift, Kontakt]',
    en: '[TODO: Data controller – name, address, contact]',
  },
  privacyHosting: { de: '[TODO: Hosting und Server-Logs]', en: '[TODO: Hosting and server logs]' },
  privacyWaitlist: {
    de: '[TODO: Warteliste – E-Mail-Dienst, Zweck, Speicherdauer, Einwilligung]',
    en: '[TODO: Waitlist – email service, purpose, retention, consent]',
  },
  privacySurvey: {
    de: '[TODO: Umfrage – externer Dienst Google Forms]',
    en: '[TODO: Survey – external service Google Forms]',
  },
  privacyStorage: {
    de: '[TODO: Gespeicherte Sprachauswahl im Browser (localStorage)]',
    en: '[TODO: Language choice stored in the browser (localStorage)]',
  },
  privacyAnalytics: {
    de: '[TODO: Cloudflare Web Analytics, falls aktiviert]',
    en: '[TODO: Cloudflare Web Analytics, if enabled]',
  },
  privacyRights: { de: '[TODO: Rechte der betroffenen Personen]', en: '[TODO: Rights of data subjects]' },
};

const STORAGE_KEY = 'farmbyrd-lang';
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let lang = 'de';

const t = (key) => translations[key][lang];

/* ---------- Changing words ---------- */

const WORD_EVERY = 3000;
const WORD_MOTION = { duration: 450, easing: 'ease-out', fill: 'both' };

const changers = [...document.querySelectorAll('[data-words]')].map((box) => ({ box, index: 0, running: [] }));

function makeWord(text) {
  const word = document.createElement('span');
  word.className = 'changing__word';
  word.textContent = text;
  return word;
}

/* Show the first word at rest, dropping any motion in progress. */
function resetChanger(changer) {
  changer.running.forEach((animation) => animation.cancel());
  changer.running = [];
  changer.index = 0;
  changer.box.replaceChildren(makeWord(t(changer.box.dataset.words)[0]));
}

function nextWord(changer) {
  const { box } = changer;
  const words = t(box.dataset.words);
  const oldWord = box.lastElementChild;
  changer.index = (changer.index + 1) % words.length;
  const newWord = makeWord(words[changer.index]);

  const from = oldWord.getBoundingClientRect().width;
  box.append(newWord);
  const to = newWord.getBoundingClientRect().width;

  const running = [
    oldWord.animate({ opacity: [1, 0], transform: ['none', 'translateY(-10px)'] }, WORD_MOTION),
    newWord.animate({ opacity: [0, 1], transform: ['translateY(10px)', 'none'] }, WORD_MOTION),
    box.animate({ width: [`${from}px`, `${to}px`] }, WORD_MOTION),
  ];
  changer.running = running;
  running[2].onfinish = () => {
    oldWord.remove();
    running.forEach((animation) => animation.cancel());
    changer.running = [];
  };
}

let wordTimer;
function startWords() {
  clearInterval(wordTimer);
  changers.forEach(resetChanger);
  if (!changers.length || reducedMotion.matches) return;
  wordTimer = setInterval(() => {
    if (!document.hidden) changers.forEach(nextWord);
  }, WORD_EVERY);
}

/* ---------- Count-up numbers ---------- */

const COUNT_TIME = 1500;
const counters = [...document.querySelectorAll('[data-count]')].map((el) => {
  // Screen readers get the final value once; the moving digits are hidden from them.
  const spoken = document.createElement('span');
  spoken.className = 'sr';
  const shown = document.createElement('span');
  shown.setAttribute('aria-hidden', 'true');
  el.replaceChildren(spoken, shown);
  return { el, spoken, shown, progress: 1 };
});

/* At progress 1 this is exactly the text above; before that, every number in it is scaled down. */
function renderCounter({ el, spoken, shown, progress }) {
  const final = t(el.dataset.count);
  const format = new Intl.NumberFormat(lang === 'de' ? 'de-DE' : 'en-US');
  spoken.textContent = final;
  shown.textContent = progress >= 1
    ? final
    : final.replace(/\d[\d.,]*/g, (number) => format.format(Math.round(Number(number.replace(/\D/g, '')) * progress)));
}

function runCounter(counter) {
  const start = performance.now();
  const step = (now) => {
    const time = reducedMotion.matches ? 1 : Math.min(Math.max((now - start) / COUNT_TIME, 0), 1);
    counter.progress = time === 1 ? 1 : 1 - (1 - time) ** 3;
    renderCounter(counter);
    if (time < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function setUpCounters() {
  if (!counters.length || reducedMotion.matches || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
      observer.unobserve(entry.target);
      runCounter(counters.find((counter) => counter.el === entry.target));
    });
  }, { threshold: 0.6 });
  counters.forEach((counter) => {
    counter.progress = 0;
    renderCounter(counter);
    observer.observe(counter.el);
  });
}

/* ---------- Language ---------- */

function setLanguage(next) {
  lang = next;
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    el.dataset.i18nAttr.split(';').forEach((pair) => {
      const [attribute, key] = pair.split(':');
      el.setAttribute(attribute, t(key));
    });
  });
  document.querySelectorAll('[data-lang]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
  });

  const { page } = document.body.dataset;
  document.title = page === 'home' ? t('metaTitle') : `${t(page)} · Farmbyrd`;
  if (page === 'home') document.querySelector('meta[name="description"]').content = t('heroText');

  const status = document.querySelector('.waitlist__status[data-message]');
  if (status) status.textContent = t(status.dataset.message);

  counters.forEach(renderCounter);
  startWords();
}

function savedLanguage() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'de';
  } catch {
    return 'de';
  }
}

document.querySelectorAll('[data-lang]').forEach((button) => {
  button.addEventListener('click', () => {
    setLanguage(button.dataset.lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Storage is blocked: the choice simply lasts for this page view.
    }
  });
});

/* ---------- Waitlist form ---------- */

const form = document.querySelector('.waitlist');

function showWaitlistMessage(key) {
  const status = form.querySelector('.waitlist__status');
  status.dataset.message = key;
  status.textContent = t(key);
}

/* Brevo answers {"success": true}, or status 400 with errors.EMAIL when it rejects the address. */
async function sendToWaitlist() {
  const data = new FormData(form);
  data.append('locale', lang);
  data.append('html_type', 'simple');
  const response = await fetch(form.action, { method: 'POST', body: data, credentials: 'omit' });
  const answer = await response.json();
  if (answer.success === true) return 'waitlistDone';
  return answer.errors?.EMAIL ? 'waitlistInvalid' : 'waitlistFailed';
}

if (form) {
  let sending = false;
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending) return;
    sending = true;
    showWaitlistMessage('waitlistSending');
    let result = 'waitlistFailed';
    try {
      result = await sendToWaitlist();
    } catch {
      // Offline or blocked: keep the "didn't work" message.
    }
    if (result === 'waitlistDone') form.reset();
    showWaitlistMessage(result);
    sending = false;
  });
}

/* ---------- Start ---------- */

setLanguage(savedLanguage());
setUpCounters();
reducedMotion.addEventListener('change', startWords);
