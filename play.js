const quiet = matchMedia('(prefers-reduced-motion: reduce)').matches;

const rank = document.querySelector('.rank');
if (rank) {
  const sign = rank.firstElementChild, number = rank.querySelector('b'), [before, after] = rank.querySelectorAll('small');
  const finish = document.querySelector('.finish'), title = document.querySelector('.say h2');
  const marks = {ko: ['', '위'], ja: ['', '位'], zh: ['第', '名'], es: ['', 'º']}, nth = new Intl.PluralRules('en', {type: 'ordinal'});
  let now = 16;
  const mark = () => [before.textContent, after.textContent] = marks[document.documentElement.lang] || ['', {one: 'st', two: 'nd', few: 'rd', other: 'th'}[nth.select(now)]];
  document.addEventListener('site-language', mark);
  const pass = () => {
    const left = finish.getBoundingClientRect().top - innerHeight * .6;
    const place = Math.max(1, Math.min(16, Math.ceil(left / (left + scrollY) * 15) + 1));
    if (place === now) return;
    now = place;
    number.textContent = place;
    mark();
    if (!quiet) sign.animate([{transform: place === 1 ? 'scale(1.9) skewX(-16deg)' : 'translateX(-18px) skewX(-16deg)'}, {transform: 'none'}], {duration: place === 1 ? 700 : 280, easing: 'cubic-bezier(.2,.9,.3,1)'});
  };
  addEventListener('scroll', pass, {passive: true});
  pass();
  if (!quiet) {
    let y = scrollY, lean = 0;
    requestAnimationFrame(function run() {
      lean += (Math.max(-16, Math.min(16, (scrollY - y) * .4)) - lean) * .16;
      y = scrollY;
      title.style.transform = Math.abs(lean) > .05 ? `skewX(${(-lean).toFixed(2)}deg)` : '';
      requestAnimationFrame(run);
    });
  }
}

const torch = document.querySelector('.torch');
if (torch && !quiet) {
  const lit = torch.querySelector('.lit');
  let x = 64, y = 40, goal = null;
  torch.addEventListener('pointermove', e => {
    const box = lit.getBoundingClientRect();
    goal = [(e.clientX - box.left) / box.width * 100, (e.clientY - box.top) / box.height * 100];
  });
  torch.addEventListener('pointerleave', () => goal = null);
  requestAnimationFrame(function sweep(ms) {
    const [gx, gy] = goal || [58 + Math.sin(ms / 1500) * 22, 40 + Math.sin(ms / 940) * 15];
    x += (gx - x) * .11;
    y += (gy - y) * .11;
    lit.style.setProperty('--x', `${x.toFixed(2)}%`);
    lit.style.setProperty('--y', `${y.toFixed(2)}%`);
    requestAnimationFrame(sweep);
  });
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
    if (sum === 10 && !quiet) picked.forEach((f, i) => f.firstElementChild.animate([{transform: 'none'}, {transform: 'translateY(-70vh) rotate(1.2turn)', opacity: 0}], {duration: 700, delay: 160 + i * 90, easing: 'cubic-bezier(.5,-.4,.8,.4)'}));
    setTimeout(clear, sum === 10 ? 1150 : 650);
  });
}
