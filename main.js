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
  navHow: {
    de: 'So Soll es Funktionieren',
    en: 'How It Should Work',
  },
  navAbout: { de: 'Über Uns', en: 'About' },
  tipTop: { de: 'Nach oben', en: 'Back to top' },
  langLabel: { de: 'Sprache', en: 'Language' },
  newTab: { de: '(öffnet in neuem Tab)', en: '(opens in a new tab)' },

  // 1 Hero
  heroLabel: {
    de: 'Eine Drohne gegen Krähen auf dem Feld · in Entwicklung',
    en: 'A drone to keep crows off fields · in development',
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
  wordsStop: { de: 'Bewegung anhalten', en: 'Pause motion' },
  wordsStart: { de: 'Bewegung starten', en: 'Resume motion' },
  heroText: {
    de: 'Farmbyrd entwickelt eine Drohne, die in einer solarbetriebenen Station am Feldrand steht. Sie soll eine festgelegte Fläche bewachen und Saatkrähen, Rabenkrähen und andere ungebetene Gäste vertreiben, damit Ihre Saat bleibt, wo sie hingehört.',
    en: 'Farmbyrd is developing a drone that sits in a solar-powered station at the edge of your field. It is designed to guard a set area and move rooks, crows and other unwanted visitors on, so your seed stays where it belongs.',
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
    de: 'Fast geschafft. Bitte bestätigen Sie Ihre Adresse über den Link in der E-\u2060Mail, die wir Ihnen geschickt haben.',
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
    de: 'Die Zahl der Saatkrähen in Bayern hat sich in weniger als zehn Jahren verdoppelt.',
    en: 'The number of rooks in Bavaria has doubled in under ten years.',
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
    en: "in damage reported in a single 2024 Bavarian Farmers' Association survey",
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
  howTitle: {
    de: 'Gedacht, um zu schützen, was Sie anbauen.',
    en: 'Designed to guard what you grow.',
  },
  step1Title: { de: 'Fläche festlegen', en: 'Set your area' },
  step1Text: {
    de: 'Sie legen das Feld oder die Weide fest. Eine feste Station mit Solarstrom soll die Drohne zwischen den Flügen laden.',
    en: 'You mark the field or pasture. A fixed solar-powered station is designed to charge the drone between flights.',
  },
  step2Title: { de: 'Nur eingreifen, wenn nötig', en: 'Act only when needed' },
  step2Text: {
    de: 'Die Drohne soll erst starten, wenn Tiere kommen, und jedes Mal Töne und Flugweg wechseln, damit sich die Vögel möglichst nicht daran gewöhnen.',
    en: 'The drone should launch only when animals arrive, and change its sounds and flight path every time, so birds are less likely to get used to it.',
  },
  step3Title: { de: 'Sehen, was passiert ist', en: 'See what happened' },
  step3Text: {
    de: 'Jeder Einsatz soll festgehalten werden, damit Sie wissen, wann und wo die Tiere zurückkommen.',
    en: 'Every flight should be logged, so you know when and where animals come back.',
  },

  // 4 About
  aboutLabel: { de: 'Über uns', en: 'About us' },
  aboutBig: {
    de: 'Wir sind zwei Gründer aus dem Raum Augsburg. Bevor wir etwas bauen, wollen wir von den Landwirten lernen, die jedes Frühjahr mit Krähenschäden kämpfen.',
    en: 'We are two founders from the Augsburg area. Before we build anything, we want to learn from the farmers who deal with crow damage every spring.',
  },
  aboutSmall: {
    de: 'Farmbyrd steht ganz am Anfang. Wir sprechen mit Landwirten, recherchieren, was Tiere wirklich dauerhaft fernhält, und suchen Betriebe für erste Tests.',
    en: 'Farmbyrd is at an early stage. We are talking to farmers, researching what really keeps animals away for good, and looking for farms to test with.',
  },

  // 5 Survey
  surveyTitle: {
    de: 'Haben Sie 3\u00A0Minuten für uns?',
    en: 'Do you have 3\u00A0minutes for us?',
  },
  surveyText: {
    de: 'Wir wollen verstehen, wie groß das Problem wirklich ist. Die Umfrage ist anonym.',
    en: 'We want to understand how big the problem really is. The survey is anonymous (in German).',
  },
  surveyButton: { de: 'Zur Umfrage', en: 'Take the survey' },

  // 6 Test farm + final call
  joinTitle: { de: 'Ein sicherer Hof beginnt hier.', en: 'A safer farm starts here.' },
  joinText: {
    de: 'Früher Zugang und Neuigkeiten, sobald die Drohne Form annimmt. Betriebe in der Nähe von Augsburg können sich per E-Mail als Testbetrieb melden.',
    en: 'Early access and news as the drone takes shape. Farms near Augsburg can apply by email to be a test farm.',
  },
  testFarmButton: { de: 'Testbetrieb werden', en: 'Become a test farm' },

  // Footer
  footerPlace: { de: '© 2026 Farmbyrd · Heretsried, Bayern', en: '© 2026 Farmbyrd · Heretsried, Bavaria' },
  photoCredit: { de: 'Fotos: Unsplash', en: 'Photos: Unsplash' },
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

  // impressum.html
  imprintProviderTitle: {
    de: 'Angaben gemäß § 5 DDG',
    en: 'Information according to § 5 DDG',
  },
  imprintContactTitle: {
    de: 'Kontakt',
    en: 'Contact',
  },

  // datenschutz.html
  privacyControllerTitle: {
    de: 'Wer verantwortlich ist',
    en: 'Who is responsible',
  },
  privacyHostingTitle: {
    de: 'Aufruf der Website',
    en: 'Visiting the website',
  },
  privacyHosting1: {
    de: 'Diese Website wird von Cloudflare ausgeliefert (Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, USA). Beim Aufruf verarbeitet Cloudflare technische Daten wie Ihre IP-Adresse, den Zeitpunkt, die aufgerufene Seite und Angaben zu Ihrem Browser. Das ist nötig, um die Seite anzuzeigen und vor Angriffen zu schützen.',
    en: 'This website is delivered by Cloudflare (Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, USA). When you visit, Cloudflare processes technical data such as your IP address, the time, the page you open and details about your browser. This is needed to show the page and protect it from attacks.',
  },
  privacyHosting2: {
    de: 'Rechtsgrundlage ist unser berechtigtes Interesse an einer sicheren und funktionierenden Website (Art. 6 Abs. 1 lit. f DSGVO). Cloudflare arbeitet in unserem Auftrag. Daten können dabei in die USA gelangen; Cloudflare ist nach dem EU-U.S. Data Privacy Framework zertifiziert.',
    en: 'The legal basis is our legitimate interest in a secure, working website (Art. 6(1)(f) GDPR). Cloudflare works on our behalf. Data may reach the USA in the process; Cloudflare is certified under the EU-U.S. Data Privacy Framework.',
  },
  privacyWaitlistTitle: {
    de: 'Warteliste',
    en: 'Waitlist',
  },
  privacyWaitlist1: {
    de: 'Wenn Sie sich eintragen, speichern wir Ihre E-Mail-Adresse, um Ihnen ein paar Mal im Jahr Neuigkeiten und Angebote zum frühen Zugang zu Farmbyrd zu schicken. Sie erhalten zuerst eine E-Mail mit einem Link. Erst wenn Sie ihn anklicken, stehen Sie auf der Liste. Gespeichert wird auch, wann Sie sich eingetragen und bestätigt haben, damit wir Ihre Einwilligung nachweisen können.',
    en: 'When you sign up, we store your email address so that we can send you news and offers of early access to Farmbyrd a few times a year. You first receive an email with a link. You are only on the list once you click it. We also store when you signed up and confirmed, so that we can prove your consent.',
  },
  privacyWaitlist2: {
    de: 'Dafür nutzen wir den Dienst Brevo (Kontakt in Deutschland: Brevo GmbH, Köpenicker Str. 126, 10179 Berlin), der die Daten in unserem Auftrag verarbeitet. Erst wenn Sie das Formular absenden, werden Daten an Brevo übertragen.',
    en: 'We use the service Brevo for this (contact in Germany: Brevo GmbH, Köpenicker Str. 126, 10179 Berlin), which processes the data on our behalf. Data is only sent to Brevo when you submit the form.',
  },
  privacyWaitlist3: {
    de: 'Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Sie können sie jederzeit für die Zukunft widerrufen, über den Abmeldelink in jeder E-Mail oder mit einer Nachricht an uns. Wir speichern Ihre Adresse, bis Sie sich abmelden, längstens bis wir die Warteliste beenden.',
    en: 'The legal basis is your consent (Art. 6(1)(a) GDPR). You can withdraw it at any time for the future, using the unsubscribe link in every email or by sending us a message. We keep your address until you unsubscribe, or at the latest until we close the waitlist.',
  },
  privacySurveyTitle: {
    de: 'Umfrage',
    en: 'Survey',
  },
  privacySurvey1: {
    de: 'Der Link „Zur Umfrage“ führt zu Google Forms. Erst wenn Sie ihn anklicken, werden Daten wie Ihre IP-Adresse an Google übertragen (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland). Dabei können Daten auch außerhalb der EU verarbeitet werden, zum Beispiel in den USA.',
    en: 'The “Take the survey” link leads to Google Forms. Only when you click it is data such as your IP address sent to Google (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Ireland). Data may also be processed outside the EU, for example in the USA.',
  },
  privacySurvey2: {
    de: 'Wir werten die Antworten aus, um das Problem besser zu verstehen (Art. 6 Abs. 1 lit. f DSGVO). Die Teilnahme ist freiwillig. Mehr dazu in der Datenschutzerklärung von Google:',
    en: 'We use the answers to understand the problem better (Art. 6(1)(f) GDPR). Taking part is voluntary. More in Google’s privacy policy:',
  },
  privacyMailTitle: {
    de: 'Wenn Sie uns schreiben oder anrufen',
    en: 'If you write to us or call us',
  },
  privacyMail1: {
    de: 'Wir verwenden Ihre Angaben, um Ihre Anfrage zu beantworten, zum Beispiel wenn Sie Testbetrieb werden möchten (Art. 6 Abs. 1 lit. b oder f DSGVO). Unser Postfach liegt bei Google (Gmail). Wir löschen Ihre Nachricht, wenn sie erledigt ist und keine gesetzliche Pflicht zur Aufbewahrung besteht.',
    en: 'We use your details to answer your request, for example if you would like to become a test farm (Art. 6(1)(b) or (f) GDPR). Our mailbox is hosted by Google (Gmail). We delete your message once the matter is settled, unless the law requires us to keep it.',
  },
  privacyStorageTitle: {
    de: 'Sprachauswahl',
    en: 'Language choice',
  },
  privacyStorage1: {
    de: 'Wenn Sie zwischen Deutsch und Englisch wechseln, merkt sich Ihr Browser diese Auswahl auf Ihrem Gerät (localStorage). Sie wird nicht an uns übertragen und Sie können sie in Ihrem Browser jederzeit löschen. Wir setzen keine Cookies und zählen keine Besucher.',
    en: 'When you switch between German and English, your browser remembers the choice on your device (localStorage). It is not sent to us, and you can delete it in your browser at any time. We do not set cookies and do not count visitors.',
  },
  privacyRightsTitle: {
    de: 'Ihre Rechte',
    en: 'Your rights',
  },
  privacyRights1: {
    de: 'Sie können Auskunft über Ihre Daten verlangen, sie berichtigen, löschen oder einschränken lassen und sie in einem gängigen Format erhalten. Eine Nachricht an uns genügt.',
    en: 'You can ask for access to your data, have it corrected, deleted or restricted, and receive it in a common format. A message to us is enough.',
  },
  privacyRights2: {
    de: 'Widerspruchsrecht: Soweit wir Daten auf Grundlage eines berechtigten Interesses verarbeiten, können Sie dem aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit widersprechen (Art. 21 DSGVO).',
    en: 'Right to object: where we process data on the basis of a legitimate interest, you can object at any time for reasons arising from your particular situation (Art. 21 GDPR).',
  },
  privacyRights3: {
    de: 'Sie können sich außerdem bei einer Datenschutzbehörde beschweren. Für uns zuständig ist das Bayerische Landesamt für Datenschutzaufsicht, Promenade 18, 91522 Ansbach:',
    en: 'You can also complain to a data protection authority. The one responsible for us is the Bavarian State Office for Data Protection Supervision (BayLDA), Promenade 18, 91522 Ansbach:',
  },
  privacyRights4: {
    de: 'Stand: Dezember 2026',
    en: 'Last updated: December 2026',
  },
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
    oldWord.animate({ opacity: [1, 0, 0], transform: ['none', 'translateY(-10px)'] }, WORD_MOTION),
    newWord.animate({ opacity: [0, 0, 1], transform: ['translateY(10px)', 'none'] }, WORD_MOTION),
    box.animate({ width: [`${from}px`, `${to}px`] }, WORD_MOTION),
  ];
  changer.running = running;
  running[2].onfinish = () => {
    oldWord.remove();
    running.forEach((animation) => animation.cancel());
    changer.running = [];
  };
}

const wordsButton = document.querySelector('.words');
let wordsPaused = false;
let wordTimer;
function runWords() {
  clearInterval(wordTimer);
  if (!changers.length) return;
  wordsButton.hidden = reducedMotion.matches;
  wordsButton.dataset.i18n = wordsPaused ? 'wordsStart' : 'wordsStop';
  wordsButton.textContent = t(wordsButton.dataset.i18n);
  if (reducedMotion.matches || wordsPaused) return;
  wordTimer = setInterval(() => {
    if (!document.hidden) changers.forEach(nextWord);
  }, WORD_EVERY);
}

function startWords() {
  changers.forEach(resetChanger);
  runWords();
}

wordsButton?.addEventListener('click', () => {
  wordsPaused = !wordsPaused;
  runWords();
});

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

  document.querySelectorAll('.waitlist__status[data-message]').forEach((status) => {
    status.textContent = t(status.dataset.message);
  });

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

/* ---------- Waitlist forms (one at the top, one at the end) ---------- */

function showWaitlistMessage(form, key) {
  const status = form.querySelector('.waitlist__status');
  status.dataset.message = key;
  status.textContent = t(key);
  // Not while sending: a second scroll would cancel the first.
  if (key !== 'waitlistSending') status.scrollIntoView({ block: 'nearest', behavior: 'instant' });
}

function clearWaitlistMessage(form) {
  const status = form.querySelector('.waitlist__status');
  delete status.dataset.message;
  status.textContent = '';
  form.elements.EMAIL.removeAttribute('aria-invalid');
}

/* Brevo answers {"success": true}, or status 400 with errors.EMAIL when it rejects the address.
   locale is a field Brevo's form expects. It is always "de": the visitor's language choice is never sent. */
async function sendToWaitlist(form) {
  const data = new FormData(form);
  data.append('locale', 'de');
  data.append('html_type', 'simple');
  const response = await fetch(form.action, { method: 'POST', body: data, credentials: 'omit' });
  const answer = await response.json();
  if (answer.success === true) return 'waitlistDone';
  return answer.errors?.EMAIL ? 'waitlistInvalid' : 'waitlistFailed';
}

document.querySelectorAll('.waitlist').forEach((form) => {
  const field = form.elements.EMAIL;
  let sending = false;
  field.addEventListener('input', () => {
    if (!sending) clearWaitlistMessage(form);
  });
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending) return;
    sending = true;
    clearWaitlistMessage(form);
    showWaitlistMessage(form, 'waitlistSending');
    let result = 'waitlistFailed';
    try {
      result = await sendToWaitlist(form);
    } catch {
      // Offline or blocked: keep the "didn't work" message.
    }
    if (result === 'waitlistDone') form.reset();
    if (result === 'waitlistInvalid') {
      field.setAttribute('aria-invalid', 'true');
      field.focus();
    }
    showWaitlistMessage(form, result);
    sending = false;
  });
});

/* ---------- Start ---------- */

setLanguage(savedLanguage());
setUpCounters();
reducedMotion.addEventListener('change', startWords);
