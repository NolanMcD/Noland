(() => {
  const game = document.querySelector('#darts');
  const board = game.querySelector('#dart-board');
  const aim = game.querySelector('#dart-aim');
  const meter = game.querySelector('.dart-power i');
  const result = game.querySelector('#dart-result');
  const dialog = game.closest('dialog');
  const link = document.querySelector('.home-work-feed a[href="' + game.dataset.url + '"]');
  if (dialog && link && dialog.showModal) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      dialog.showModal();
      board.focus({preventScroll: true});
    });
    dialog.addEventListener('close', cancel);
  }

  // Clockwise from noon, in pixels on the 650px Stand-up Maths board.
  const wedges = [20,3,14,9,16,7,12,5,15,4,19,2,17,6,13,10,18,8,11,1];
  function score(x, y) {
    const r = Math.hypot(x, y);
    if (r > 245) return [0, 'Miss'];
    if (r < 11) return [50, 'Bullseye'];
    if (r < 23) return [25, 'Outer bull'];
    const number = wedges[(Math.round(Math.atan2(x, -y) * 10 / Math.PI) + 20) % 20];
    if (r >= 230) return [2 * number, 'Double ' + number];
    if (r >= 140 && r < 155) return [3 * number, 'Triple ' + number];
    return [number, 'Single ' + number];
  }

  let x = 0, y = 0, count = 0, total = 0, best = 0;
  let active = null, start, frame;
  try { best = Number(localStorage.getItem('three-darts-best')) || 0; } catch {}
  function update() {
    game.querySelector('#dart-turn').textContent = count === 3 ? 'Final' : 'Dart ' + (count + 1) + ' / 3';
    game.querySelector('#dart-score').textContent = total + ' pts';
    game.querySelector('#dart-best').textContent = 'Best ' + best;
    aim.hidden = count === 3;
  }
  function place(el, dx, dy) {
    el.style.left = (50 + dx / 6.5) + '%';
    el.style.top = (50 + dy / 6.5) + '%';
  }
  function power() {
    return Math.min(1, (performance.now() - start) / 1400);
  }
  function charge(id) {
    active = id;
    start = performance.now();
    function tick() {
      meter.style.left = power() * 100 + '%';
      if (power() < 1) frame = requestAnimationFrame(tick);
    }
    tick();
  }
  function cancel() {
    active = null;
    cancelAnimationFrame(frame);
    meter.style.left = '0%';
  }
  function release(id) {
    if (active !== id) return;
    const p = power();
    cancel();
    meter.style.left = p * 100 + '%';
    const landing = y + (Math.max(0, .55 - p) - Math.max(0, p - .65)) * 600;
    const [points, label] = score(x, landing);
    if (Math.hypot(x, landing) < 325) {
      const hit = document.createElement('span');
      hit.className = 'dart-hit';
      place(hit, x, landing);
      board.append(hit);
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        hit.animate([{translate:'40px 80px', scale:2}, {translate:'0 0', scale:1}], 150);
      }
    }
    count++;
    total += points;
    result.textContent = label + ' · +' + points;
    if (count === 3 && total > best) {
      best = total;
      result.textContent += ' · New best!';
      try { localStorage.setItem('three-darts-best', best); } catch {}
    }
    update();
  }
  function point(event) {
    const rect = board.getBoundingClientRect();
    x = (event.clientX - rect.left) * 650 / rect.width - 325;
    y = (event.clientY - rect.top) * 650 / rect.height - 325;
    place(aim, x, y);
  }
  board.onpointermove = e => {
    if (active === null && count < 3 && e.pointerType === 'mouse') point(e);
  };
  board.onpointerdown = e => {
    if (active !== null || count === 3 || e.button !== 0) return;
    point(e);
    board.setPointerCapture(e.pointerId);
    charge(e.pointerId);
  };
  board.oncontextmenu = e => e.preventDefault();
  board.onpointerup = e => release(e.pointerId);
  board.onlostpointercapture = e => { if (active === e.pointerId) cancel(); };
  board.onkeydown = e => {
    const step = e.shiftKey ? 2 : 10;
    const moves = {ArrowUp:[0,-step], ArrowDown:[0,step], ArrowLeft:[-step,0], ArrowRight:[step,0]};
    if (!(e.key in moves) && e.code !== 'Space') return;
    e.preventDefault();
    if (active !== null || count === 3) return;
    if (e.code === 'Space') {
      if (!e.repeat) charge('keyboard');
      return;
    }
    const [dx, dy] = moves[e.key];
    if (Math.hypot(x + dx, y + dy) <= 325) place(aim, x += dx, y += dy);
  };
  board.onkeyup = e => { if (e.code === 'Space') release('keyboard'); };
  board.onblur = () => { if (active === 'keyboard') cancel(); };
  window.addEventListener('blur', cancel);
  game.querySelector('#dart-reset').onclick = () => {
    cancel();
    board.querySelectorAll('.dart-hit').forEach(hit => hit.remove());
    count = total = x = y = 0;
    place(aim, x, y);
    result.textContent = 'Aim for triple 20!';
    update();
    board.focus({preventScroll:true});
  };
  update();
})();
