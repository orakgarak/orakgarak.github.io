let calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

const rally = document.querySelector('.rally');
const court = rally.querySelector('.court');
const ball = rally.querySelector('.ball');
const ends = [...rally.querySelectorAll('.end img')];
const total = rally.querySelector('.score b');
{
  let visible = false;
  let place = .5, way = 1, speed = .6, count = 0, last = 0, frame;
  const play = now => {
    const dt = Math.min(.05, Math.max(0, now - last) / 1000);
    last = now;
    speed += (.6 - speed) * dt * .3;
    place += way * speed * dt;
    if (place <= 0 || place >= 1) {
      place = place <= 0 ? 0 : 1;
      way *= -1;
      total.textContent = ++count;
      ends[place].animate([{transform: `scale(1.1,.82) rotate(${place ? 7 : -7}deg)`}, {transform: 'none'}], {duration: 520, easing: 'cubic-bezier(.3,2.2,.4,1)'});
    }
    const size = ball.offsetWidth, half = ends[0].offsetWidth / 2, floor = ends[0].offsetTop - size;
    const x = half - size / 2 + (court.clientWidth - half * 2) * place;
    ball.style.transform = `translate(${x.toFixed(1)}px,${(floor - floor * 3.6 * place * (1 - place)).toFixed(1)}px)`;
    frame = requestAnimationFrame(play);
  };
  const sync = () => {
    if (!calm && visible && frame === undefined) {
      last = performance.now();
      frame = requestAnimationFrame(play);
    } else if (calm || !visible) {
      cancelAnimationFrame(frame);
      frame = undefined;
    }
  };
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(court);
  document.addEventListener('site-motion', e => {
    calm = !e.detail;
    sync();
    if (calm) {
      ball.style.transform = '';
      ends.forEach(end => end.getAnimations().forEach(animation => animation.cancel()));
      flying = [];
    }
  });
  rally.addEventListener('click', () => {
    if (!calm) speed = Math.min(3.4, speed + .7);
  });
}

const start = document.querySelector('.start');
let words = {};
document.addEventListener('site-language', e => {
  words = e.detail;
  start.querySelector('p').textContent = '';
});
const toys = [];
const load = (src, make) => {
  const image = new Image();
  image.onload = () => toys.push(make(image));
  image.src = src;
};
load('img/granny.webp', image => ({image, size: () => 170, shape: image.naturalHeight / image.naturalWidth}));
for (let i = 1; i < 10; i++) load(`img/fruit-${i}.png`, image => {
  // Enlarged square by square first, so the pixel art keeps clean edges while it spins.
  const big = Object.assign(document.createElement('canvas'), {width: image.naturalWidth * 6, height: image.naturalHeight * 6}), g = big.getContext('2d');
  g.imageSmoothingEnabled = false;
  g.drawImage(image, 0, 0, big.width, big.height);
  return {image: big, size: () => 74 + Math.random() * 60, shape: big.height / big.width};
});
start.querySelector('button').onclick = e => {
  const pressed = performance.now();
  const box = e.currentTarget.getBoundingClientRect();
  if (!calm) burst(box.left + box.width / 2, box.top + box.height / 2);
  requestAnimationFrame(() => {
    const seconds = Math.max(.01, (performance.now() - pressed) / 1000).toFixed(2);
    start.querySelector('h2').textContent = words.startDone;
    start.querySelector('p').textContent = words.startTime.replace('{n}', seconds);
  });
};

let flying = [], sky = null;
function burst(x, y) {
  const unit = Math.min(1.3, Math.max(.7, innerWidth / 1440));
  flying = [];
  for (let i = 0; toys.length && i < 28; i++) {
    const toy = toys[i % toys.length];
    const angle = -Math.PI / 2 + (Math.random() - .5) * 2.3, power = (720 + Math.random() * 900) * unit;
    flying.push({...toy, x, y, vx: Math.cos(angle) * power, vy: Math.sin(angle) * power, r: 0, vr: (Math.random() - .5) * 11, size: toy.size() * unit});
  }
  if (sky || !flying.length) return;
  sky = document.createElement('canvas');
  sky.className = 'burst';
  const ratio = Math.min(devicePixelRatio || 1, 2), high = innerHeight;
  sky.width = innerWidth * ratio;
  sky.height = high * ratio;
  document.body.append(sky);
  const g = sky.getContext('2d');
  g.scale(ratio, ratio);
  g.imageSmoothingQuality = 'high';
  let last = performance.now();
  requestAnimationFrame(function fall(now) {
    const dt = Math.min(.033, Math.max(0, now - last) / 1000);
    last = now;
    g.clearRect(0, 0, sky.width, sky.height);
    flying = flying.filter(t => {
      t.vy += 1500 * dt;
      t.x += t.vx * dt;
      t.y += t.vy * dt;
      t.r += t.vr * dt;
      g.save();
      g.translate(t.x, t.y);
      g.rotate(t.r);
      g.drawImage(t.image, -t.size / 2, -t.size * t.shape / 2, t.size, t.size * t.shape);
      g.restore();
      return t.y < high + 240;
    });
    if (flying.length) return requestAnimationFrame(fall);
    sky.remove();
    sky = null;
  });
}
