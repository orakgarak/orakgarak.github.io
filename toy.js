(() => {
  const stage = document.querySelector('[data-toy]');
  if (!stage) return;
  let active = false;

  // Measured on granny.webp: the angle of the gun, then the seat, the end of the barrel and the ejection port.
  const GUN = -0.41, SEAT = [0.4, 0.52], MUZZLE = [0.99, 0.043], PORT = [0.585, 0.155];
  // Where each sprite sits in fx.webp: x, y, width, height. Flames also carry the height of their root.
  const FX = {
    flame: [[0, 0, 594, 128, 67], [596, 0, 536, 379, 205], [0, 381, 326, 255, 133], [328, 381, 651, 173, 89]],
    smoke: [[981, 381, 226, 191], [0, 638, 290, 218], [292, 638, 302, 151]],
    hit: [[596, 638, 216, 187], [814, 638, 273, 248], [0, 888, 336, 262]],
    shell: [[338, 888, 238, 117]],
    chip: [[578, 888, 144, 129], [724, 888, 88, 81]]
  };
  // Size of a sprite over its life, both 0 to 1: smoke swells and shrinks away, a hit bursts, the rest drops out at the end.
  const swell = t => Math.min(1, t * 6) * (1 - t ** 3), burst = t => .7 + .5 * t, stay = t => Math.min(1, (1 - t) * 5);
  const granny = stage.querySelector('.granny');
  const intro = stage.classList.contains('stage');
  const column = intro && stage.querySelector('.stage-inner');
  const canvas = stage.querySelector('canvas');
  const paint = canvas && canvas.getContext('2d');
  const art = granny && Object.assign(new Image(), {src: 'img/fx.webp'});
  const gather = () => [...stage.querySelectorAll('.letter')].map(el => ({
    el, joy: el.classList.contains('joy'),
    x: 0, y: 0, r: 0, vx: 0, vy: 0, vr: 0, until: 0, holes: []
  }));
  let letters = gather();
  const me = {x: 0, y: 0, vx: 0, vy: 0, r: 0, kick: 0, heat: 0, flip: false, w: 0, h: 0};
  let W = 0, H = 0, home = [0, 0];
  let aim = null, held = false, cool = 0, wisp = 0, clock = 0, flame = null;
  let bullets = [], bits = [], sparks = [];

  const rnd = (low, high) => low + Math.random() * (high - low);
  const pick = list => list[Math.floor(Math.random() * list.length)];

  function board(w, h) {
    const c = Object.assign(document.createElement('canvas'), {width: w, height: h});
    return [c, c.getContext('2d', {willReadFrequently: true})];
  }
  const [glow, glowPaint] = board(256, 256), [streak, streakPaint] = board(256, 24), cracks = [];
  if (granny) {
    const light = glowPaint.createRadialGradient(128, 128, 0, 128, 128, 128);
    for (const [at, color] of [[0, '#ffdf9ecc'], [.16, '#ffae4a80'], [.45, '#ff7a1e2e'], [1, '#ff5a0000']]) light.addColorStop(at, color);
    glowPaint.fillStyle = light;
    glowPaint.fillRect(0, 0, 256, 256);
    const tail = streakPaint.createLinearGradient(0, 0, 256, 0);
    for (const [at, color] of [[0, '#ff6a1400'], [.55, '#ff962c8c'], [.88, '#ffe2a3'], [1, '#fffaf0']]) tail.addColorStop(at, color);
    streakPaint.fillStyle = tail;
    for (let y = 0; y < 24; y++) {
      const off = (y - 11.5) / 11.5;
      streakPaint.globalAlpha = Math.min(1, Math.exp(-off * off * 70) + .3 * Math.exp(-off * off * 6));
      streakPaint.fillRect(0, y, 256, 1);
    }
    for (let n = 0; n < 4; n++) {
      const hole = new Path2D();
      for (let i = 0; i < 11; i++) {
        const a = i / 11 * Math.PI * 2, r = rnd(.74, 1.16);
        hole.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      hole.closePath();
      for (let i = 0; i < 4; i++) {
        const a = i / 4 * Math.PI * 2 + rnd(-.5, .5), long = rnd(1.7, 3.1), bend = a + rnd(-.22, .22);
        hole.moveTo(Math.cos(a - .2) * .8, Math.sin(a - .2) * .8);
        hole.lineTo(Math.cos(bend) * long, Math.sin(bend) * long);
        hole.lineTo(Math.cos(a + .2) * .8, Math.sin(a + .2) * .8);
        hole.closePath();
      }
      cracks.push(hole);
    }
  }

  function measure() {
    if (!active) return;
    W = stage.clientWidth;
    H = stage.clientHeight;
    if (!W) return;
    for (const l of letters) {
      l.w = l.el.offsetWidth;
      l.h = l.el.offsetHeight;
      l.cx = l.el.offsetLeft + l.w / 2;
      l.cy = l.el.offsetTop + l.h / 2;
    }
    if (granny) {
      const css = getComputedStyle(stage);
      me.w = granny.offsetWidth;
      me.h = granny.offsetHeight;
      home = [(column ? column.offsetLeft : 0) + (column ? column.offsetWidth : W) * css.getPropertyValue('--hx'), H * css.getPropertyValue('--hy')];
      [me.x, me.y] = home;
      me.flip = home[0] > W / 2;
      moveGranny(0);
      const ratio = Math.min(devicePixelRatio || 1, 2);
      canvas.width = W * ratio;
      canvas.height = H * ratio;
      paint.setTransform(ratio, 0, 0, ratio, 0, 0);
      paint.imageSmoothingQuality = 'high';
    }
    moveLetters(0);
  }

  const turn = () => me.flip ? me.kick - me.r : me.r - me.kick;

  // A point of the picture (0 to 1 each way) as it stands on the stage now.
  function spot([u, v]) {
    const a = turn(), x = (u - SEAT[0]) * me.w * (me.flip ? -1 : 1), y = (v - SEAT[1]) * me.h;
    return [me.x + x * Math.cos(a) - y * Math.sin(a), me.y + x * Math.sin(a) + y * Math.cos(a)];
  }

  function puff(x, y, vx, vy, size, life) {
    bits.push({art: pick(FX.smoke), x, y, vx, vy, r: rnd(-.4, .4), vr: rnd(-.6, .6), size, shape: swell, age: 0, life, drag: 2.6, fall: -70});
  }

  function shoot(target) {
    me.kick = .11;
    const [mx, my] = spot(MUZZLE);
    let dx = target[0] - mx, dy = target[1] - my;
    const aimed = intro && letters.find(l => solid(l, target[0], target[1]));
    if (!aimed && Math.hypot(dx, dy) < me.w * .45) {
      dx = target[0] - me.x;
      dy = target[1] - me.y;
    }
    const far = Math.hypot(dx, dy) || 1;
    dx /= far;
    dy /= far;
    const power = Math.min(1.25, Math.max(.6, W / 1440));
    me.vx -= dx * 175 * power;
    me.vy -= dy * 175 * power;
    me.heat = Math.min(1, me.heat + .16);
    flame = {art: pick(FX.flame), up: Math.random() < .5 ? -1 : 1, size: me.w * rnd(.72, .92), age: 0};
    bullets.push({x: mx, y: my, dx, dy, gone: 0, aimed});
    puff(mx + dx * me.w * .16, my + dy * me.w * .16, dx * rnd(130, 270), dy * rnd(130, 270), me.w * rnd(.1, .17), rnd(.35, .6));
    const [px, py] = spot(PORT);
    bits.push({art: FX.shell[0], x: px, y: py, vx: me.vx * .25 - dx * rnd(40, 170) + rnd(-40, 40), vy: -rnd(360, 560), r: rnd(0, 6.3), vr: rnd(-19, 19), size: me.w * .09, shape: stay, age: 0, life: 2.1, drag: 0, fall: 1500, bounce: .42});
  }

  function hit(l, b) {
    const {x, y} = b, near = Math.min(1, Math.max(.3, l.h / 240));
    l.vx += b.dx * 640 * near;
    l.vy += b.dy * 480 * near;
    l.vr += (b.dy * (x - l.cx - l.x) - b.dx * (y - l.cy - l.y)) / l.w * 5;
    if (l.joy) l.until = clock + 1.5;
    const ox = x + b.dx * 7 - l.cx - l.x, oy = y + b.dy * 7 - l.cy - l.y, c = Math.cos(l.r), s = Math.sin(l.r);
    l.holes.push({path: pick(cracks), x: ox * c + oy * s, y: oy * c - ox * s, r: rnd(0, 6.3), size: Math.max(4, l.h * rnd(.021, .03)), age: 0});
    if (l.holes.length > 14) l.holes.shift();
    bits.push({art: pick(FX.hit), x, y, vx: 0, vy: 0, r: rnd(0, 6.3), vr: 0, size: me.w * rnd(.3, .4) * (.6 + near * .4), shape: burst, age: 0, life: .14, drag: 0, fall: 0});
    puff(x, y, -b.dx * rnd(50, 130), -b.dy * rnd(50, 130), me.w * .12, rnd(.35, .55));
    for (let i = 0; i < 3; i++) {
      const a = Math.atan2(-b.dy, -b.dx) + rnd(-1.2, 1.2), v = rnd(170, 520);
      bits.push({art: pick(FX.chip), x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 90, r: rnd(0, 6.3), vr: rnd(-14, 14), size: rnd(10, 26) * near, shape: stay, age: 0, life: rnd(.8, 1.5), drag: .3, fall: 1500, bounce: .3});
    }
    for (let i = 0; i < 11; i++) {
      const a = Math.atan2(-b.dy, -b.dx) + rnd(-1.35, 1.35), v = rnd(240, 1050);
      sparks.push({x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, age: 0, life: rnd(.14, .44)});
    }
  }

  // The letter's own shape, small, so bullets strike the ink and pass through its gaps.
  function outline(l) {
    const image = l.el.querySelector(l.el.classList.contains('on') ? '.hanja' : 'img');
    if (image && (!image.complete || !image.naturalWidth)) return;
    const w = 96, h = Math.max(1, Math.round(96 * l.h / l.w)), [, g] = board(w, h);
    if (image) {
      const scale = Math.min(w / image.naturalWidth, h / image.naturalHeight);
      const width = image.naturalWidth * scale, height = image.naturalHeight * scale;
      g.drawImage(image, (w - width) / 2, (h - height) / 2, width, height);
    } else {
      const css = getComputedStyle(l.el), size = parseFloat(css.fontSize) * w / l.w;
      g.font = `${css.fontWeight} ${size}px ${css.fontFamily}`;
      g.textBaseline = 'middle';
      g.fillText(l.el.textContent, 0, h / 2, w);
    }
    try {
      l.shape = {w, h, data: g.getImageData(0, 0, w, h).data};
    } catch {
      // A page opened straight from disk may not read its own images: the whole box counts then.
      l.shape = {w: 1, h: 1, data: [0, 0, 0, 255]};
    }
  }

  function solid(l, x, y) {
    if (!l.shape) outline(l);
    if (!l.shape) return false;
    const dx = x - l.cx - l.x, dy = y - l.cy - l.y, c = Math.cos(l.r), s = Math.sin(l.r);
    const u = (dx * c + dy * s) / l.w + .5, v = (dy * c - dx * s) / l.h + .5, {w, h, data} = l.shape;
    return u >= 0 && u < 1 && v >= 0 && v < 1 && data[(Math.floor(v * h) * w + Math.floor(u * w)) * 4 + 3] > 120;
  }

  function moveLetters(dt) {
    letters.forEach((l, i) => {
      if (!granny && aim) {
        const dx = l.cx + l.x - aim[0], dy = l.cy + l.y - aim[1], d = Math.hypot(dx, dy) || 1, near = 1 - d / (l.w * .85);
        if (near > 0) {
          l.vx += dx / d * near * 5200 * dt;
          l.vy += dy / d * near * 2600 * dt;
          l.vr += dx / d * near * 6 * dt;
          if (l.joy) l.until = clock + .9;
        }
      }
      if (granny) {
        const dx = l.cx + l.x - me.x, dy = l.cy + l.y - me.y;
        if (Math.abs(dx) < (l.w + me.w * .6) / 2 && Math.abs(dy) < (l.h + me.h * .6) / 2) {
          l.vx += me.vx * dt * 5;
          l.vy += me.vy * dt * 5;
          l.vr += me.vx / W * dt * 9;
        }
      }
      const sway = intro ? Math.sin(clock * 1.15 + i * Math.PI) * l.h * .012 : 0;
      l.vx += (-62 * (l.x - sway) - 6.4 * l.vx) * dt;
      l.vy += (-62 * l.y - 6.4 * l.vy) * dt;
      l.vr += (-55 * l.r - 5 * l.vr) * dt;
      l.x += l.vx * dt;
      l.y += l.vy * dt;
      l.r += l.vr * dt;
      l.el.style.transform = `translate(${l.x.toFixed(1)}px,${l.y.toFixed(1)}px) rotate(${l.r.toFixed(4)}rad)`;
      if (l.joy && l.el.classList.contains('on') !== (l.until > clock)) {
        l.el.classList.toggle('on', l.until > clock);
        l.shape = null;
      }
    });
  }

  function moveGranny(dt) {
    let lean = 0;
    if (aim) {
      const dx = aim[0] - me.x, dy = aim[1] - me.y;
      if (Math.abs(dx) > me.w * .12) me.flip = dx < 0;
      lean = Math.max(-1.05, Math.min(1.15, Math.atan2(dy, Math.abs(dx)) - GUN));
    } else if (Math.abs(me.vx) + Math.abs(me.vy) < 60) {
      me.flip = home[0] > W / 2;
    }
    me.r += (lean - me.r) * (1 - Math.exp(-dt * 13));
    me.kick *= Math.exp(-dt * 16);
    const spring = intro && held && aim ? 0 : 1.7;
    me.vx += ((home[0] - me.x) * spring - me.vx * 1.15) * dt;
    const lift = intro ? Math.sin(clock * 1.7) * me.h * .018 : 0;
    me.vy += ((home[1] + lift - me.y) * spring - me.vy * 1.15) * dt;
    me.x += me.vx * dt;
    me.y += me.vy * dt;
    let left = me.w * .36, right = W - left, top = me.h * .4, low = H - me.h * .47;
    if (intro) {
      const [cx, cy] = spot([.5, .5]), c = Math.abs(Math.cos(turn())), s = Math.abs(Math.sin(turn()));
      const halfW = (me.w * c + me.h * s) / 2, halfH = (me.w * s + me.h * c) / 2;
      left = me.x - cx + halfW;
      right = W + me.x - cx - halfW;
      top = me.y - cy + halfH;
      low = H + me.y - cy - halfH;
    }
    if (me.x < left || me.x > right) {
      if (!intro || (me.x < left ? me.vx < 0 : me.vx > 0)) me.vx *= -.62;
      me.x = Math.max(left, Math.min(right, me.x));
    }
    if (me.y < top || me.y > low) {
      if (!intro || (me.y < top ? me.vy < 0 : me.vy > 0)) me.vy *= -.62;
      me.y = Math.max(top, Math.min(low, me.y));
    }
    granny.style.transform = `translate(${(me.x - SEAT[0] * me.w).toFixed(1)}px,${(me.y - SEAT[1] * me.h).toFixed(1)}px) rotate(${turn().toFixed(4)}rad) scaleX(${me.flip ? -1 : 1})`;
    granny.style.filter = flame && flame.age < .045 ? 'brightness(1.28)' : '';
  }

  function smoulder(dt) {
    me.heat = Math.max(0, me.heat - dt * .55);
    wisp -= dt;
    if (cool > -.12 || me.heat < .12 || wisp > 0) return;
    wisp = .13;
    const [x, y] = spot(MUZZLE);
    puff(x, y, rnd(-14, 14), rnd(-46, -18), me.w * .07 * me.heat, rnd(.5, .8));
  }

  function moveShots(dt) {
    const step = 2900 * dt;
    bullets = bullets.filter(b => {
      for (let gone = 0; gone < step; gone += 7) {
        const struck = letters.find(l => (!b.aimed || b.aimed === l) && solid(l, b.x, b.y));
        if (struck) {
          hit(struck, b);
          return false;
        }
        b.x += b.dx * 7;
        b.y += b.dy * 7;
        b.gone += 7;
      }
      return b.x > -160 && b.x < W + 160 && b.y > -160 && b.y < H + 160;
    });
    bits = bits.filter(p => {
      const slow = Math.exp(-p.drag * dt);
      p.vx *= slow;
      p.vy = p.vy * slow + p.fall * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.r += p.vr * dt;
      if (p.bounce && p.y > H - 7 && p.vy > 0) {
        p.y = H - 7;
        p.vy *= -p.bounce;
        p.vx *= .62;
        p.vr *= .45;
      }
      return (p.age += dt) < p.life;
    });
    sparks = sparks.filter(p => {
      const slow = Math.exp(-3.4 * dt);
      p.vx *= slow;
      p.vy = p.vy * slow + 1300 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      return (p.age += dt) < p.life;
    });
    if (flame && (flame.age += dt) > .075) flame = null;
    for (const l of letters) l.holes = l.holes.filter(h => (h.age += dt) < 2.6);
  }

  function drawHoles() {
    paint.fillStyle = '#090909';
    for (const l of letters) {
      if (!l.holes.length) continue;
      paint.save();
      paint.translate(l.cx + l.x, l.cy + l.y);
      paint.rotate(l.r);
      for (const h of l.holes) {
        const size = h.size * Math.min(1, (2.6 - h.age) / .3);
        paint.save();
        paint.translate(h.x, h.y);
        paint.rotate(h.r);
        paint.scale(size, size);
        paint.fill(h.path);
        paint.restore();
      }
      paint.restore();
    }
  }

  function drawBit(p) {
    const [sx, sy, sw, sh] = p.art, w = p.size * p.shape(p.age / p.life), h = w * sh / sw;
    paint.save();
    paint.translate(p.x, p.y);
    paint.rotate(p.r);
    paint.drawImage(art, sx, sy, sw, sh, -w / 2, -h / 2, w, h);
    paint.restore();
  }

  function drawFlame() {
    const t = flame.age / .075, [x, y] = spot(MUZZLE), wide = me.w * 1.15, [sx, sy, sw, sh, root] = flame.art, k = flame.size / 594;
    paint.save();
    paint.translate(x, y);
    paint.globalCompositeOperation = 'lighter';
    paint.globalAlpha = 1 - t * .8;
    paint.drawImage(glow, -wide / 2, -wide / 2, wide, wide);
    paint.globalCompositeOperation = 'source-over';
    paint.globalAlpha = 1;
    paint.rotate(turn());
    paint.scale(me.flip ? -1 : 1, 1);
    paint.rotate(GUN);
    paint.scale(1 - t * .4, flame.up * (1 - t * .7));
    paint.drawImage(art, sx, sy, sw, sh, -6 * k, -root * k, sw * k, sh * k);
    paint.restore();
  }

  function draw() {
    paint.clearRect(0, 0, W, H);
    drawHoles();
    paint.globalCompositeOperation = 'lighter';
    for (const b of bullets) {
      const long = Math.min(170, b.gone);
      paint.save();
      paint.translate(b.x, b.y);
      paint.rotate(Math.atan2(b.dy, b.dx));
      paint.drawImage(streak, -long, -8, long, 16);
      paint.restore();
    }
    paint.globalCompositeOperation = 'source-over';
    if (!art.complete || !art.naturalWidth) return;
    for (const p of bits) if (p.shape === swell) drawBit(p);
    for (const p of bits) if (p.shape !== swell) drawBit(p);
    paint.save();
    paint.globalCompositeOperation = 'lighter';
    paint.lineCap = 'round';
    for (const p of sparks) {
      const t = p.age / p.life;
      paint.strokeStyle = t < .3 ? '#fff1c9' : t < .65 ? '#ffc05a' : '#ff7426';
      paint.lineWidth = .5 + 2.3 * (1 - t);
      paint.beginPath();
      paint.moveTo(p.x, p.y);
      paint.lineTo(p.x - p.vx * .03, p.y - p.vy * .03);
      paint.stroke();
    }
    paint.restore();
    if (flame) drawFlame();
  }

  let last = 0, frame = 0, visible = false;
  function tick(now) {
    const dt = Math.min(.033, Math.max(0, now - last) / 1000);
    last = now;
    clock += dt;
    moveLetters(dt);
    if (granny) {
      cool -= dt;
      if (held && aim && cool <= 0) {
        cool = .115;
        shoot(aim);
      }
      moveGranny(dt);
      smoulder(dt);
      moveShots(dt);
      draw();
    }
    frame = visible && !document.hidden ? requestAnimationFrame(tick) : 0;
  }
  function wake() {
    if (!active || frame || !visible || document.hidden) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  document.addEventListener('site-motion', e => {
    active = e.detail;
    stage.classList.toggle('playing', active);
    if (active) {
      measure();
      wake();
      return;
    }
    cancelAnimationFrame(frame);
    frame = 0;
    aim = flame = null;
    held = false;
    bullets = [];
    bits = [];
    sparks = [];
    me.vx = me.vy = me.r = me.kick = me.heat = 0;
    for (const l of letters) {
      l.el.style.removeProperty('transform');
      l.el.classList.remove('on');
    }
    letters = gather();
  });

  const at = e => {
    const box = stage.getBoundingClientRect();
    return [e.clientX - box.left, e.clientY - box.top];
  };
  stage.addEventListener('pointermove', e => {
    if (!active) return;
    aim = at(e);
    held = held && e.buttons > 0;
  });
  stage.addEventListener('pointerleave', () => aim = null);
  stage.addEventListener('pointerdown', e => {
    if (!active) return;
    aim = at(e);
    if (!granny || e.button || e.target.closest('a')) return;
    held = true;
    cool = .115;
    shoot(aim);
  });
  // A held drag that starts on a letter image would become a native image drag and cancel the pointer.
  stage.addEventListener('dragstart', e => e.preventDefault());
  for (const type of ['pointerup', 'pointercancel', 'blur']) addEventListener(type, () => held = false);
  const hint = stage.querySelector('.hint');
  if (hint) hint.onclick = e => {
    if (!active || e.detail) return;
    const l = pick(letters);
    shoot([l.cx, l.cy]);
  };

  const sizes = new ResizeObserver(measure);
  sizes.observe(stage);
  if (column) sizes.observe(column);
  document.addEventListener('site-language', () => {
    if (letters[0].el.isConnected) return;
    letters = gather();
    measure();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    wake();
  }).observe(stage);
  document.addEventListener('visibilitychange', wake);
})();
