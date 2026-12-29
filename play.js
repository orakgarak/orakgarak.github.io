const quiet = matchMedia('(prefers-reduced-motion: reduce)').matches;

const rank = document.querySelector('.rank');
if (rank) {
  const number = rank.querySelector('b'), [before, after] = rank.querySelectorAll('small');
  const marks = {ko: ['', '위'], ja: ['', '位'], zh: ['第', '名'], es: ['', 'º']}, nth = new Intl.PluralRules('en', {type: 'ordinal'});
  let now = 16;
  const mark = () => [before.textContent, after.textContent] = marks[document.documentElement.lang] || ['', {one: 'st', two: 'nd', few: 'rd', other: 'th'}[nth.select(now)]];
  document.addEventListener('site-language', mark);
  const pass = () => {
    const top = rank.getBoundingClientRect().top;
    const place = Math.max(1, Math.min(16, Math.ceil((top / innerHeight - .35) * 24) + 1));
    if (place === now) return;
    now = place;
    number.textContent = place;
    mark();
  };
  addEventListener('scroll', pass, {passive: true});
  addEventListener('resize', pass);
  pass();
}

const ten = document.querySelector('.ten');
if (ten) {
  const result = ten.querySelector('output'), fruits = [...ten.querySelectorAll('button')];
  let picked = [], waiting = false;
  const clear = () => {
    fruits.forEach(f => f.setAttribute('aria-pressed', 'false'));
    picked = [];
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
    if (sum === 10 && !quiet) picked.forEach(f => f.firstElementChild.animate([{transform: 'none'}, {transform: 'scale(1.14)'}, {transform: 'none'}], {duration: 380}));
    setTimeout(clear, sum === 10 ? 1150 : 650);
  });
}
