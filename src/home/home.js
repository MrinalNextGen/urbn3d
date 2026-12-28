/* The first page works without this: it adds Hindi, the old addresses and a flight into the map */
const KEPT = 'lang', // the same one as in the cities
  FLIGHT = 420, // milliseconds
  asked = new URLSearchParams(location.search),
  old = asked.get('city');

// ?city=mumbai was the address of a city before 28 December 2026
if (old && document.querySelector(`[data-city="${CSS.escape(old)}"]`)) {
  asked.delete('city');
  location.replace(`./${old}${asked.size ? `?${asked}` : ''}${location.hash}`);
}

const kept = () => {
  try {
    return localStorage.getItem(KEPT);
  } catch {
    return null;
  }
};
const button = document.getElementById('language'),
  texts = [...document.querySelectorAll('[data-hi]')].map((element) => ({
    element,
    en: element.textContent,
    hi: element.dataset.hi,
  }));
const show = (lang) => {
  document.documentElement.lang = lang;
  for (const text of texts) text.element.textContent = text[lang];
  button.textContent = lang == 'hi' ? 'English' : 'हिन्दी';
  button.lang = lang == 'hi' ? 'en' : 'hi';
};
const wish = (asked.get('lang') ?? kept() ?? navigator.language ?? '').slice(0, 2);
show(wish == 'hi' ? 'hi' : 'en');
button.hidden = false;
button.onclick = () => {
  const lang = document.documentElement.lang == 'hi' ? 'en' : 'hi';
  show(lang);
  try {
    localStorage.setItem(KEPT, lang);
  } catch {
    // no storage: the city opens in the language of the browser
  }
};

const map = document.querySelector('.map'),
  links = [...document.querySelectorAll('[data-city]')];
const mark = (city) => links.forEach((link) => link.classList.toggle('marked', link.dataset.city == city));
for (const link of links) {
  const { city } = link.dataset;
  link.addEventListener('pointerenter', ({ pointerType }) => pointerType == 'mouse' && mark(city));
  link.addEventListener('pointerleave', () => mark(null));
  link.addEventListener('focus', () => mark(city));
  link.addEventListener('blur', () => mark(null));
  link.addEventListener('click', (event) => {
    const isPlain = !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey),
      pin = map.querySelector(`[data-city="${city}"]`);
    if (!isPlain || !pin || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    event.preventDefault();
    map.style.transformOrigin = `${pin.style.left} ${pin.style.top}`;
    document.body.classList.add('leaving');
    setTimeout(() => (location.href = link.href), FLIGHT);
  });
}
// back from a city, the page may come as it was left
addEventListener('pageshow', () => document.body.classList.remove('leaving'));
