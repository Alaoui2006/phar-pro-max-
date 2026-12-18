// EDIT BUSINESS INFORMATION HERE
const BUSINESS = {
  name: 'PHARE PRO MAX',
  price: '250 DH',
  duration: '45 min',
  phone: '0694569164',
  whatsapp: '212694569164',
  instagram: 'https://www.instagram.com/pharepromax.ma/',
  location: 'Meknès et alentours',
  // EDIT BEFORE/AFTER IMAGES HERE
  images: {
    before: 'images/phare-mercedes-avant.webp',
    after: 'images/phare-mercedes-apres.webp',
    logo: 'images/image.png'
  }
};

// EDIT HERO CONTENT HERE (hero texts live in TRANSLATIONS below, under each language's "hero" section)
// EDIT TRANSLATIONS HERE
const TRANSLATIONS = {
  fr: {
    nav: { about: 'À propos', service: 'Service', process: 'Étapes', gallery: 'Résultats', faq: 'FAQ', contact: 'Contacter', contactLink: 'Contact', menu: 'Ouvrir le menu' },
    hero: { eyebrow: 'Meknès et alentours', title: 'Redonnez vie à vos phares.', text: 'Restauration mobile de phares. Service clair. Prix fixe.', priceNote: 'la paire', timeNote: 'environ', badge: 'Intervention mobile' },
    brand: { tagline: 'REDONNEZ VIE À VOS PHARES' },
    buttons: { whatsapp: 'Écrire sur WhatsApp', results: 'Voir les résultats', ask: 'Demander une intervention' },
    trust: { location: 'Meknès et alentours', mobile: 'À votre emplacement', simple: 'Service simple et direct' },
    about: { eyebrow: 'L’essentiel', title: 'Un regard plus net. Sans garage.', text: 'PHARE PRO MAX restaure vos phares directement chez vous. Une seule prestation. Un tarif transparent. Un déplacement pratique à Meknès et dans les zones voisines.', panelKicker: 'Notre promesse', panelTitle: 'Votre voiture mérite une meilleure première impression.', panelText: 'Contactez-nous directement. Nous organisons l’intervention avec vous.' },
    service: { eyebrow: 'Service unique', title: 'Une restauration pensée pour votre quotidien.', intro: 'Pas de catalogue compliqué. Le même service mobile, avec les mêmes repères à chaque demande.', cards: { mobile: { title: 'Mobile', text: 'Nous intervenons à votre emplacement.' }, clear: { title: 'Clair', text: 'Une prestation dédiée à vos phares.' }, fast: { title: '45 minutes', text: 'Durée approximative par paire.' }, fixed: { title: '250 DH', text: 'Prix fixe pour une paire.' } } },
    process: { eyebrow: 'Comment ça marche', title: 'Trois étapes. Rien de plus.', steps: { contact: { title: 'Contactez-nous', text: 'WhatsApp, téléphone ou Instagram.' }, place: { title: 'Indiquez votre zone', text: 'Meknès ou une zone voisine.' }, restore: { title: 'Nous intervenons', text: 'La restauration se fait sur place.' } } },
    gallery: { eyebrow: 'Avant / Après', title: 'La différence se voit.', text: 'Faites glisser la ligne. Comparez le résultat présenté.', instagram: 'Voir Instagram', before: 'AVANT', after: 'APRÈS', caption: 'Curseur déplaçable sur ordinateur et mobile.' },
    price: { eyebrow: 'Prix transparent', title: 'Une paire. 250 DH.', text: 'La restauration des deux phares. À votre emplacement. Environ 45 minutes.', note: 'par paire' },
    faq: { eyebrow: 'Questions fréquentes', title: 'Besoin de précisions.' },
    contact: { eyebrow: 'Parlons de vos phares', title: 'Prêt à nous écrire.', text: 'Choisissez votre moyen de contact. Réponse directe, sans formulaire.', whatsapp: 'WhatsApp', phone: 'Téléphoner', instagram: 'Instagram' },
    footer: { tagline: 'Restauration mobile de phares.', location: 'Meknès et alentours', rights: 'Tous droits réservés.' },
    faqs: [
      ['Quel service proposez-vous ?', 'Nous proposons uniquement la restauration de phares.'],
      ['Quel est le prix ?', 'Le prix est fixé à 250 DH par paire.'],
      ['Combien de temps faut-il ?', 'L’intervention dure environ 45 minutes par paire.'],
      ['Où intervenez-vous ?', 'Nous intervenons à Meknès et dans les zones voisines.'],
      ['Comment prendre contact ?', 'Écrivez sur WhatsApp, appelez-nous ou envoyez un message Instagram.']
    ]
  },
  en: {
    nav: { about: 'About', service: 'Service', process: 'Process', gallery: 'Results', faq: 'FAQ', contact: 'Contact', contactLink: 'Contact', menu: 'Open menu' },
    hero: { eyebrow: 'Meknes and nearby areas', title: 'Bring your headlights back to life.', text: 'Mobile headlight restoration. Clear service. Fixed price.', priceNote: 'per pair', timeNote: 'approx.', badge: 'Mobile service' },
    brand: { tagline: 'BRING YOUR HEADLIGHTS BACK TO LIFE' },
    buttons: { whatsapp: 'Write on WhatsApp', results: 'See results', ask: 'Request a service' },
    trust: { location: 'Meknes and nearby areas', mobile: 'At your location', simple: 'Simple direct service' },
    about: { eyebrow: 'The essentials', title: 'A clearer look. No garage visit.', text: 'PHARE PRO MAX restores your headlights at your location. One focused service. Clear pricing. Convenient coverage in Meknes and nearby areas.', panelKicker: 'Our promise', panelTitle: 'Your car deserves a better first impression.', panelText: 'Contact us directly. We arrange the service with you.' },
    service: { eyebrow: 'One focused service', title: 'Restoration built around your day.', intro: 'No complicated menu. The same mobile service, with clear details every time.', cards: { mobile: { title: 'Mobile', text: 'We come to your location.' }, clear: { title: 'Focused', text: 'One service dedicated to headlights.' }, fast: { title: '45 minutes', text: 'Approximate time per pair.' }, fixed: { title: '250 DH', text: 'Fixed price per pair.' } } },
    process: { eyebrow: 'How it works', title: 'Three steps. That is all.', steps: { contact: { title: 'Contact us', text: 'WhatsApp, phone, or Instagram.' }, place: { title: 'Share your area', text: 'Meknes or a nearby area.' }, restore: { title: 'We come to you', text: 'Restoration happens on location.' } } },
    gallery: { eyebrow: 'Before / After', title: 'The difference shows.', text: 'Drag the line. Compare the presented result.', instagram: 'View Instagram', before: 'BEFORE', after: 'AFTER', caption: 'Draggable on desktop and mobile.' },
    price: { eyebrow: 'Clear pricing', title: 'One pair. 250 DH.', text: 'Restoration for both headlights. At your location. Around 45 minutes.', note: 'per pair' },
    faq: { eyebrow: 'Frequently asked', title: 'Need more details.' },
    contact: { eyebrow: 'Talk about your headlights', title: 'Ready to write.', text: 'Choose your contact method. Direct reply, no form.', whatsapp: 'WhatsApp', phone: 'Call', instagram: 'Instagram' },
    footer: { tagline: 'Mobile headlight restoration.', location: 'Meknes and nearby areas', rights: 'All rights reserved.' },
    faqs: [
      ['What service do you offer?', 'We offer headlight restoration only.'],
      ['What is the price?', 'The fixed price is 250 DH per pair.'],
      ['How long does it take?', 'The service takes around 45 minutes per pair.'],
      ['Where do you work?', 'We work in Meknes and nearby areas.'],
      ['How can I contact you?', 'Write on WhatsApp, call us, or message us on Instagram.']
    ]
  },
  ar: {
    nav: { about: 'من نحن', service: 'الخدمة', process: 'المراحل', gallery: 'النتائج', faq: 'الأسئلة', contact: 'اتصل بنا', contactLink: 'التواصل', menu: 'فتح القائمة' },
    hero: { eyebrow: 'مكناس والمناطق القريبة', title: 'أعد الحياة إلى مصابيح سيارتك.', text: 'ترميم متنقل للمصابيح. خدمة واضحة. سعر ثابت.', priceNote: 'للزوج', timeNote: 'تقريباً', badge: 'خدمة متنقلة' },
    brand: { tagline: 'أعد الحياة إلى مصابيح سيارتك' },
    buttons: { whatsapp: 'اكتب عبر واتساب', results: 'شاهد النتائج', ask: 'اطلب الخدمة' },
    trust: { location: 'مكناس والمناطق القريبة', mobile: 'في مكانك', simple: 'خدمة مباشرة وبسيطة' },
    about: { eyebrow: 'المهم', title: 'مظهر أوضح. بدون مرآب.', text: 'تقوم PHARE PRO MAX بترميم مصابيح سيارتك في مكانك. خدمة واحدة. سعر واضح. تنقل عملي في مكناس والمناطق القريبة.', panelKicker: 'وعدنا', panelTitle: 'سيارتك تستحق انطباعاً أول أفضل.', panelText: 'تواصل معنا مباشرة. نرتب الخدمة معك.' },
    service: { eyebrow: 'خدمة واحدة', title: 'ترميم يناسب يومك.', intro: 'بدون قائمة معقدة. نفس الخدمة المتنقلة، مع تفاصيل واضحة في كل مرة.', cards: { mobile: { title: 'متنقلة', text: 'نأتي إلى مكانك.' }, clear: { title: 'متخصصة', text: 'خدمة مخصصة لمصابيح السيارة.' }, fast: { title: '45 دقيقة', text: 'المدة التقريبية للزوج.' }, fixed: { title: '250 درهم', text: 'سعر ثابت للزوج.' } } },
    process: { eyebrow: 'كيف تعمل الخدمة', title: 'ثلاث مراحل فقط.', steps: { contact: { title: 'تواصل معنا', text: 'واتساب أو الهاتف أو إنستغرام.' }, place: { title: 'أرسل منطقتك', text: 'مكناس أو منطقة قريبة.' }, restore: { title: 'نأتي إليك', text: 'يتم الترميم في مكانك.' } } },
    gallery: { eyebrow: 'قبل / بعد', title: 'الفرق واضح.', text: 'حرّك الخط وقارن النتيجة المعروضة.', instagram: 'شاهد إنستغرام', before: 'قبل', after: 'بعد', caption: 'يمكن تحريك المؤشر على الهاتف والحاسوب.' },
    price: { eyebrow: 'سعر واضح', title: 'زوج واحد. 250 درهم.', text: 'ترميم المصباحين. في مكانك. خلال حوالي 45 دقيقة.', note: 'للزوج' },
    faq: { eyebrow: 'أسئلة متكررة', title: 'تحتاج إلى تفاصيل؟' },
    contact: { eyebrow: 'تحدث عن مصابيح سيارتك', title: 'جاهز للكتابة.', text: 'اختر طريقة التواصل. رد مباشر، بدون استمارة.', whatsapp: 'واتساب', phone: 'اتصل', instagram: 'إنستغرام' },
    footer: { tagline: 'ترميم متنقل لمصابيح السيارات.', location: 'مكناس والمناطق القريبة', rights: 'جميع الحقوق محفوظة.' },
    faqs: [
      ['ما الخدمة التي تقدمونها؟', 'نقدم ترميم مصابيح السيارات فقط.'],
      ['ما هو السعر؟', 'السعر الثابت هو 250 درهم للزوج.'],
      ['كم تستغرق الخدمة؟', 'تستغرق الخدمة حوالي 45 دقيقة للزوج.'],
      ['أين تعملون؟', 'نعمل في مكناس والمناطق القريبة.'],
      ['كيف أتواصل معكم؟', 'اكتب عبر واتساب أو اتصل بنا أو أرسل رسالة على إنستغرام.']
    ]
  }
};

const storageKey = 'phare-pro-max-language';
let currentLanguage = getInitialLanguage();

function getInitialLanguage() {
  const saved = localStorage.getItem(storageKey);
  if (saved && TRANSLATIONS[saved]) return saved;
  const browser = navigator.language.toLowerCase();
  if (browser.startsWith('ar')) return 'ar';
  if (browser.startsWith('fr')) return 'fr';
  return 'en';
}

function getValue(object, path) {
  return path.split('.').reduce((value, key) => value?.[key], object);
}

function updateText(language) {
  const translations = TRANSLATIONS[language];
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const value = getValue(translations, element.dataset.i18n);
    if (typeof value === 'string') element.textContent = value;
  });
  document.querySelectorAll('[data-lang]').forEach((button) => {
    button.classList.toggle('active', button.dataset.lang === language);
  });
  renderFaqs(translations.faqs);
}

function renderFaqs(faqs) {
  const list = document.querySelector('[data-faq-list]');
  list.innerHTML = '';
  faqs.forEach(([question, answer], index) => {
    const item = document.createElement('article');
    item.className = 'faq-item';
    item.innerHTML = `<button class="faq-question" type="button" aria-expanded="false"><span>${question}</span><svg class="icon"><use href="#icon-chevron"/></svg></button><div class="faq-answer"><p>${answer}</p></div>`;
    list.appendChild(item);
    const questionButton = item.querySelector('.faq-question');
    questionButton.addEventListener('click', () => toggleFaq(item, questionButton));
    if (index === 0) toggleFaq(item, questionButton);
  });
}

function toggleFaq(item, button) {
  const answer = item.querySelector('.faq-answer');
  const isOpen = item.classList.toggle('open');
  button.setAttribute('aria-expanded', String(isOpen));
  answer.style.maxHeight = isOpen ? `${answer.scrollHeight}px` : '0px';
}

function applyBusiness() {
  document.querySelectorAll('[data-business]').forEach((element) => {
    const value = BUSINESS[element.dataset.business];
    if (value) element.textContent = value;
  });
}

function setContactLinks() {
  const contacts = {
    whatsapp: `https://wa.me/${BUSINESS.whatsapp}`,
    phone: `tel:${BUSINESS.phone}`,
    instagram: BUSINESS.instagram
  };
  document.querySelectorAll('[data-contact]').forEach((element) => {
    const href = contacts[element.dataset.contact];
    if (href) element.href = href;
  });
}

function setBusinessImages() {
  document.querySelectorAll('[data-business-image]').forEach((image) => {
    const path = BUSINESS.images[image.dataset.businessImage];
    if (path) image.src = path;
    image.addEventListener('error', () => {
      if (image.dataset.businessImage === 'before') image.src = BUSINESS.images.after;
    }, { once: true });
  });
}

function setupLanguageSwitcher() {
  document.querySelectorAll('[data-lang]').forEach((button) => {
    button.addEventListener('click', () => {
      currentLanguage = button.dataset.lang;
      localStorage.setItem(storageKey, currentLanguage);
      updateText(currentLanguage);
    });
  });
}

function setupMenu() {
  const menuButton = document.querySelector('[data-menu-button]');
  const menu = document.querySelector('[data-mobile-menu]');
  menuButton.addEventListener('click', () => {
    const open = menuButton.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('open', open);
  });
  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    menuButton.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menu.classList.remove('open');
  }));
}

function setupComparison() {
  const stage = document.querySelector('[data-comparison]');
  const range = document.querySelector('[data-comparison-range]');
  function setPosition(value) {
    stage.style.setProperty('--position', `${value}%`);
  }
  range.addEventListener('input', () => setPosition(range.value));
}

function setupReveal() {
  const revealItems = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('visible'));
    return;
  }
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: .12 });
  revealItems.forEach((item) => observer.observe(item));
}

function setupYear() {
  document.querySelector('[data-year]').textContent = String(new Date().getFullYear());
}

function init() {
  applyBusiness();
  setContactLinks();
  setBusinessImages();
  setupLanguageSwitcher();
  setupMenu();
  setupComparison();
  setupReveal();
  setupYear();
  updateText(currentLanguage);
}

document.addEventListener('DOMContentLoaded', init);
