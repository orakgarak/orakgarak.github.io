let quiet = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.addEventListener('site-motion', e => { quiet = !e.detail; });

const rank = document.querySelector('.rank');
if (rank) {
  const number = rank.querySelector('b'), [before, after] = rank.querySelectorAll('small');
  const title = document.querySelector('.say h2');
  const marks = {ko: ['', '위'], ja: ['', '位'], zh: ['第', '名'], es: ['', 'º']}, nth = new Intl.PluralRules('en', {type: 'ordinal'});
  let now = 16;
  let kick, lean, lastY = scrollY;
  const mark = () => [before.textContent, after.textContent] = marks[document.documentElement.lang] || ['', {one: 'st', two: 'nd', few: 'rd', other: 'th'}[nth.select(now)]];
  document.addEventListener('site-language', mark);
  const pass = () => {
    const top = rank.getBoundingClientRect().top;
    const place = Math.max(1, Math.min(16, Math.ceil((top / innerHeight - .35) * 24) + 1));
    if (place === now) return;
    now = place;
    number.textContent = place;
    mark();
    if (!quiet) {
      kick?.cancel();
      kick = rank.animate([{transform: place === 1 ? 'scale(1.35) skewX(-10deg)' : 'translateX(-12px) skewX(-10deg)'}, {transform: 'none'}], {duration: place === 1 ? 550 : 260, easing: 'ease-out'});
    }
  };
  document.addEventListener('site-motion', () => {
    lastY = scrollY;
    if (quiet) {
      kick?.cancel();
      lean?.cancel();
    }
  });
  addEventListener('scroll', () => {
    pass();
    if (quiet || lastY === scrollY) return;
    const angle = Math.max(-12, Math.min(12, (lastY - scrollY) * .4));
    lastY = scrollY;
    lean?.cancel();
    lean = title.animate([{transform: `skewX(${angle}deg)`}, {transform: 'none'}], {duration: 260, easing: 'ease-out'});
  }, {passive: true});
  addEventListener('resize', pass);
  pass();
}

const ten = document.querySelector('.ten');
if (ten) {
  const result = ten.querySelector('output'), fruits = [...ten.querySelectorAll('button')];
  let picked = [], waiting = false;
  let flights = [];
  document.addEventListener('site-motion', () => {
    if (quiet) flights.forEach(animation => animation.cancel());
  });
  const clear = () => {
    fruits.forEach(f => f.setAttribute('aria-pressed', 'false'));
    picked = [];
    flights = [];
    waiting = false;
    result.className = 'big';
  };
  fruits.forEach(fruit => fruit.onclick = () => {
    if (waiting) return;
    const on = picked.includes(fruit);
    picked = on ? picked.filter(f => f !== fruit) : [...picked, fruit];
    fruit.setAttribute('aria-pressed', String(!on));
    const sum = picked.reduce((all, f) => all + Number(f.value), 0);
    result.value = picked.length > 1 ? `${picked.map(f => f.value).join('+')}=${sum}${sum === 10 ? '!' : ''}` : sum;
    if (sum < 10) return;
    waiting = true;
    result.classList.add(sum === 10 ? 'sold' : 'over');
    if (sum === 10 && !quiet) flights = picked.map((f, i) =>
      f.firstElementChild.animate([{transform: 'none'}, {transform: 'translateY(-48vh) rotate(1turn) scale(.5)', opacity: 0}], {duration: 680, delay: 100 + i * 80, easing: 'ease-in'}));
    setTimeout(clear, sum === 10 ? 1150 : 650);
  });
}
