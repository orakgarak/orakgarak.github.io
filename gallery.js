const shots = [...document.querySelectorAll('.strip button')];
const viewer = document.createElement('dialog');
viewer.className = 'lightbox';
viewer.innerHTML = `<img alt=""><div class="gallery-controls">
  <button aria-keyshortcuts="ArrowLeft">←</button><output></output>
  <button aria-keyshortcuts="ArrowRight">→</button><button aria-keyshortcuts="Escape">×</button>
</div>`;
document.body.append(viewer);
const [previous, next, closeView] = viewer.querySelectorAll('button');
const descriptions = shots.map(button => button.querySelector('img').alt);
function updateLabels() {
  const ko = document.documentElement.lang === 'ko';
  const heading = document.querySelector('h1');
  const title = heading.querySelector('.logo')?.alt || heading.textContent;
  shots.forEach((button, index) => {
    button.querySelector('img').alt = ko ? descriptions[index] : `${title} · ${index + 1} / ${shots.length}`;
  });
  previous.setAttribute('aria-label', ko ? '이전 화면' : '←');
  next.setAttribute('aria-label', ko ? '다음 화면' : '→');
  closeView.setAttribute('aria-label', ko ? '닫기' : '× (Esc)');
}
updateLabels();
document.addEventListener('site-language', updateLabels);
let active = 0;
function showShot(index) {
  active = (index + shots.length) % shots.length;
  const source = shots[active].querySelector('img');
  const image = viewer.querySelector('img');
  image.src = source.src;
  image.alt = source.alt;
  viewer.setAttribute('aria-label', source.alt);
  viewer.querySelector('output').value = `${active + 1} / ${shots.length}`;
}
shots.forEach((button, index) => button.onclick = () => {
  showShot(index);
  viewer.showModal();
});
previous.onclick = () => showShot(active - 1);
next.onclick = () => showShot(active + 1);
closeView.onclick = () => viewer.close();
viewer.onclick = event => {
  if (event.target === viewer || event.target.tagName === 'IMG') viewer.close();
};
viewer.onkeydown = event => {
  if (event.key === 'Escape') viewer.close();
  if (event.key === 'ArrowLeft') previous.click();
  if (event.key === 'ArrowRight') next.click();
};
