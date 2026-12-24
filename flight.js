(() => {
  const hero = document.querySelector('#game');
  const backdrop = hero.querySelector('.scenery');
  const reel = hero.querySelector('.reel');
  const frames = [...reel.querySelectorAll('[data-scene]')];
  const rotate = reel.querySelector('.rotation');
  const open = hero.querySelector('.open-gallery');
  const gallery = document.querySelector('.gallery');
  const editions = [...gallery.querySelectorAll('[data-edition]')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const duration = 7000;
  const number = n => String(n).padStart(2, '0');
  const path = (index, edition, width) =>
    '/assets/flight/' + edition + '-' + frames[index].dataset.scene + '-' + width + '.webp';

  let active = 0;
  let requested = 0;
  let edition = 'steam';
  let manual = reduced.matches || Boolean(navigator.connection?.saveData);
  let hovering = false;
  let visible = true;
  let progress, drift;

  function refresh() {
    const stopped = manual || hovering || !visible || document.hidden || gallery.open;
    reel.classList.toggle('paused', manual);
    rotate.setAttribute('aria-label', manual ? 'Play slideshow' : 'Pause slideshow');
    reel.querySelector('.scene-title').setAttribute('aria-live', manual ? 'polite' : 'off');
    for (const animation of [progress, drift]) {
      if (!animation || animation.playState === 'finished') continue;
      if (stopped) animation.pause();
      else animation.play();
    }
  }

  function startSlide() {
    progress?.cancel();
    drift?.cancel();
    progress = rotate.querySelector('.timer').animate(
      [{strokeDashoffset: 100}, {strokeDashoffset: 0}], {duration, fill: 'both'}
    );
    progress.onfinish = () => select(active + 1);
    drift = reduced.matches ? null : backdrop.lastElementChild.animate(
      [{transform: 'scale(1)'}, {transform: 'scale(1.055)'}],
      {duration, fill: 'forwards', easing: 'ease-in-out'}
    );
    refresh();
  }

  // Decode before swapping so even a slow connection keeps the last shot visible.
  async function select(index) {
    requested = (index + frames.length) % frames.length;
    const target = requested;
    if (target === active) return;
    const next = new Image();
    next.sizes = backdrop.firstElementChild.sizes;
    next.srcset = path(target, 'steam', 1280) + ' 1280w, ' + path(target, 'steam', 1920) + ' 1920w';
    next.src = path(target, 'steam', 1920);
    next.alt = '';
    try {
      await next.decode();
    } catch {
      if (target === requested) {
        requested = active;
        manual = true;
        refresh();
      }
      return;
    }
    if (target !== requested || active === target || gallery.open) return;
    const old = backdrop.lastElementChild;
    if (drift) old.style.transform = getComputedStyle(old).transform;
    backdrop.replaceChildren(old, next);
    next.className = 'sky current enter';
    if (reduced.matches) old.remove();
    else next.addEventListener('animationend', () => old.remove(), {once: true});
    frames[active].removeAttribute('aria-current');
    active = target;
    frames[active].setAttribute('aria-current', 'true');
    reel.querySelector('.counter').textContent = number(active + 1) + ' / ' + number(frames.length);
    reel.querySelector('.scene-name').textContent = frames[active].getAttribute('aria-label');
    startSlide();
  }

  function choose(index) {
    manual = true;
    refresh();
    select(index);
  }

  frames.forEach((button, i) => button.addEventListener('click', () => choose(i)));
  rotate.addEventListener('click', () => {
    manual = !manual;
    hovering = false;
    if (!manual && progress.playState === 'finished') startSlide();
    else refresh();
  });
  reel.addEventListener('mouseenter', () => { hovering = true; refresh(); });
  reel.addEventListener('mouseleave', () => { hovering = false; refresh(); });
  hero.addEventListener('focusin', event => {
    if (event.target !== rotate || event.target.matches(':focus-visible')) {
      manual = true;
      refresh();
    }
  });
  document.addEventListener('visibilitychange', refresh);
  reduced.addEventListener('change', () => {
    if (reduced.matches) { manual = true; startSlide(); }
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  }).observe(hero);

  // The full-frame gallery lets visitors compare the same shot on each platform.
  let viewed = 0;
  function show(index) {
    viewed = (index + frames.length) % frames.length;
    const frame = frames[viewed];
    const image = gallery.querySelector('img');
    image.alt = frame.dataset.description;
    image.src = path(viewed, edition, 1920);
    gallery.querySelector('.counter').textContent = number(viewed + 1) + ' / ' + number(frames.length);
    gallery.querySelector('.scene-name').textContent = frame.getAttribute('aria-label');
  }

  open.addEventListener('click', () => {
    requested = active;
    show(active);
    gallery.showModal();
    refresh();
  });
  gallery.querySelector('.close').addEventListener('click', () => gallery.close());
  gallery.addEventListener('close', () => {
    if (viewed !== active) choose(viewed);
    else if (progress.playState === 'finished') startSlide();
    else refresh();
  });
  for (const option of editions) {
    option.addEventListener('click', () => {
      edition = option.dataset.edition;
      editions.forEach(button => button.setAttribute('aria-pressed', String(button === option)));
      show(viewed);
    });
  }
  gallery.querySelector('.previous').addEventListener('click', () => show(viewed - 1));
  gallery.querySelector('.next').addEventListener('click', () => show(viewed + 1));

  for (const area of [hero, gallery]) {
    const step = d => area === gallery ? show(viewed + d) : choose(requested + d);
    area.addEventListener('keydown', event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      step(event.key === 'ArrowLeft' ? -1 : 1);
    });
    let touch;
    area.addEventListener('touchstart', event => {
      touch = event.touches.length === 1 ? event.touches[0] : null;
    }, {passive: true});
    area.addEventListener('touchend', event => {
      if (!touch || event.touches.length) return;
      const dx = event.changedTouches[0].clientX - touch.clientX;
      const dy = event.changedTouches[0].clientY - touch.clientY;
      touch = null;
      const button = event.target.closest('button');
      if (Math.abs(dx) > 46 && Math.abs(dx) > 1.6 * Math.abs(dy)) {
        if (event.cancelable) event.preventDefault();
        step(dx < 0 ? 1 : -1);
      } else if (button && event.cancelable && Math.hypot(dx, dy) < 10) {
        // A quick tap after a swipe can lose the browser's synthetic click.
        // Deliver the tap once, leaving vertical scroll and pinch gestures alone.
        event.preventDefault();
        button.click();
      }
    }, {passive: false});
  }

  startSlide();
  reel.hidden = open.hidden = false;
  if (location.hash === '#gallery') {
    open.focus({preventScroll: true});
    open.click();
    history.replaceState(null, '', location.pathname + location.search);
  }
})();
