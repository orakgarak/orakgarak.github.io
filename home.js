const oldLinks = {'#games': 'games.html', '#studio': 'about.html'};
if (oldLinks[location.hash]) location.replace(oldLinks[location.hash] + location.search);

const rows = [...document.querySelectorAll('.reel .row')];
const scenes = [...document.querySelectorAll('.reel .scene')];
function show(row) {
  if (row.classList.contains('on')) return;
  rows.forEach(r => r.classList.toggle('on', r === row));
  scenes.forEach(s => s.classList.toggle('on', s.dataset.scene === row.dataset.scene));
}
if (matchMedia('(hover: hover)').matches) {
  rows.forEach(row => row.addEventListener('pointerenter', () => show(row)));
} else {
  const middle = new IntersectionObserver(entries => entries.forEach(e => e.isIntersecting && show(e.target)), {rootMargin: '-48% 0px -48% 0px'});
  rows.forEach(row => middle.observe(row));
}
rows.forEach(row => row.addEventListener('focus', () => show(row)));

const drift = document.querySelector('.drift');
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const track = drift.querySelector('.track');
  let x = 0, way = -1, y = scrollY, last = 0, running = false;
  const roll = now => {
    const dt = Math.min(.05, Math.max(0, now - last) / 1000), moved = scrollY - y, loop = track.firstElementChild.offsetWidth;
    last = now;
    y = scrollY;
    if (moved) way = moved > 0 ? -1 : 1;
    if (loop) x = (x + way * innerWidth * .05 * dt - moved * .7) % loop;
    track.style.transform = `translateX(${(x > 0 ? x - loop : x).toFixed(1)}px)`;
    if (running) requestAnimationFrame(roll);
  };
  new IntersectionObserver(([entry]) => {
    const start = entry.isIntersecting && !running;
    running = entry.isIntersecting;
    if (start) {
      last = performance.now();
      y = scrollY;
      requestAnimationFrame(roll);
    }
  }).observe(drift);
}
