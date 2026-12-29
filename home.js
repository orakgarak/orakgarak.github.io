const oldLinks = {'#games': 'games.html', '#studio': 'about.html'};
if (oldLinks[location.hash]) location.replace(oldLinks[location.hash] + location.search);

{
  const fruit = document.querySelector('[data-scene="fruiten"] .art');
  const row = document.createElement('span');
  row.className = 'pop';
  for (let i = 1; i <= 9; i++) {
    const image = new Image();
    image.alt = '';
    image.src = `img/fruit-${i}.png`;
    image.style.animationDelay = `${i * 45}ms`;
    row.append(image);
  }
  fruit.append(row);

  const scenes = document.querySelectorAll('[data-scene]');
  if (matchMedia('(hover: hover)').matches) {
    scenes.forEach(scene => {
      scene.addEventListener('pointerenter', () => scene.classList.add('on'));
      scene.addEventListener('pointerleave', () => scene.classList.remove('on'));
    });
  } else {
    const reveal = new IntersectionObserver(entries => {
      for (const entry of entries) entry.target.classList.toggle('on', entry.intersectionRatio >= .55);
    }, {threshold: .55});
    scenes.forEach(scene => reveal.observe(scene));
  }

  const track = document.querySelector('.track');
  for (let i = 1; i < 4; i++) track.append(track.firstElementChild.cloneNode(true));
  let x = 0, direction = -1, y = scrollY, last, frame, active = false, visible = false;
  function roll(now) {
    const delta = scrollY - y, width = track.firstElementChild.offsetWidth;
    if (delta) direction = delta > 0 ? -1 : 1;
    x = (x + direction * innerWidth * .035 * (now - last) / 1000 - delta * .7) % width;
    track.style.transform = `translateX(${x > 0 ? x - width : x}px)`;
    y = scrollY;
    last = now;
    frame = requestAnimationFrame(roll);
  }
  function syncTrack() {
    cancelAnimationFrame(frame);
    if (active && visible) {
      y = scrollY;
      last = performance.now();
      frame = requestAnimationFrame(roll);
    }
  }
  document.addEventListener('site-motion', e => {
    active = e.detail;
    syncTrack();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncTrack();
  }).observe(track.parentElement);
}
