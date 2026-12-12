(() => {
  const deck = document.querySelector('.studio-deck');
  if (!deck) return;

  const choices = [...deck.querySelectorAll('[data-slide-choice]')];
  const layers = deck.querySelectorAll('[data-slide-copy]');
  const photos = deck.querySelectorAll('[data-slide-photo]');
  const controls = deck.querySelector('.deck-controls');
  const playback = deck.querySelector('.deck-playback');
  const status = deck.querySelector('.deck-status');
  const art = deck.querySelector('.deck-art');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const modest = (navigator.deviceMemory && navigator.deviceMemory < 4) ||
    (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2);
  const canRotate = () => !reduced.matches && !modest;
  let active = 0;
  let rotating = canRotate();
  let visible = !('IntersectionObserver' in window);
  let hovering = false;
  let timer;

  function schedule() {
    clearTimeout(timer);
    if (rotating && visible && !document.hidden && !hovering) {
      timer = setTimeout(() => select(active + 1), 8000);
    }
  }

  function setRotation(enabled) {
    rotating = enabled && canRotate();
    playback.hidden = !canRotate();
    playback.toggleAttribute('data-paused', !rotating);
    playback.setAttribute('aria-label', rotating ? playback.dataset.pause : playback.dataset.play);
    schedule();
  }

  function select(index, manual = false) {
    if (manual) setRotation(false);
    active = (index + choices.length) % choices.length;
    deck.dataset.active = active;
    choices.forEach((choice, n) => choice.setAttribute('aria-pressed', n === active));
    layers.forEach(layer => layer.setAttribute('aria-hidden', Number(layer.dataset.slideCopy) !== active));
    photos.forEach(photo => photo.classList.toggle('is-current', Number(photo.dataset.slidePhoto) === active));
    if (manual) status.textContent = choices[active].lastElementChild.textContent;
    schedule();
  }

  choices.forEach((choice, n) => {
    choice.addEventListener('click', () => select(n, true));
    choice.addEventListener('keydown', event => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const destinations = {ArrowLeft: n - 1, ArrowRight: n + 1, Home: 0, End: choices.length - 1};
      if (!Object.hasOwn(destinations, event.key)) return;
      event.preventDefault();
      select(destinations[event.key], true);
      choices[active].focus({preventScroll: true});
    });
  });
  playback.addEventListener('click', () => {
    hovering = false;
    setRotation(!rotating);
  });
  deck.addEventListener('focusin', event => {
    if (!playback.contains(event.target)) setRotation(false);
  });
  deck.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') { hovering = true; schedule(); }
  });
  deck.addEventListener('pointerleave', () => { hovering = false; schedule(); });

  let origin;
  art.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    origin = {x: event.clientX, y: event.clientY, id: event.pointerId};
    art.setPointerCapture(event.pointerId);
  });
  art.addEventListener('pointerup', event => {
    if (!origin || event.pointerId !== origin.id) return;
    const dx = event.clientX - origin.x;
    const dy = event.clientY - origin.y;
    origin = null;
    if (Math.abs(dx) > 42 && Math.abs(dx) > 1.4 * Math.abs(dy)) select(active + (dx < 0 ? 1 : -1), true);
  });
  art.addEventListener('lostpointercapture', () => { origin = null; });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    }, {threshold: .1}).observe(deck);
  }
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', () => setRotation(false));
  controls.hidden = false;
  deck.dataset.enhanced = '';
  setRotation(rotating);
})();

(() => {
  const picker = document.querySelector('.industry-picker');
  const planner = document.querySelector('.plan-form');
  if (!picker || !planner) return;

  function activate(button) {
    for (const sibling of button.parentElement.querySelectorAll('button')) {
      sibling.setAttribute('aria-pressed', sibling === button);
    }
  }
  picker.addEventListener('click', event => {
    const choice = event.target.closest('button');
    if (!choice) return;
    activate(choice);
    for (const panel of document.querySelectorAll('.case')) {
      panel.hidden = panel.id !== choice.getAttribute('aria-controls');
    }
  });
  for (const button of document.querySelectorAll('[data-preview]')) {
    button.onclick = () => {
      activate(button);
      button.closest('.case-stage').dataset.device = button.dataset.preview;
    };
  }
  for (const button of document.querySelectorAll('[data-option]')) {
    button.onclick = () => {
      activate(button);
      const stage = button.closest('.sample-stage');
      stage.dataset.option = button.dataset.option;
      stage.querySelectorAll('output span').forEach((item, index) => {
        item.hidden = index !== Number(button.dataset.option);
      });
    };
  }

  const fields = [...planner.querySelectorAll('label')];
  const next = planner.querySelector('[data-next]');
  const back = planner.querySelector('[data-back]');
  const finish = planner.querySelector('[type=submit]');
  function step(index, focus = true) {
    fields.forEach((field,n) => field.hidden = Math.floor(n / 2) !== index);
    back.hidden = index === 0;
    next.hidden = index === 1;
    finish.hidden = index === 0;
    planner.querySelector('output').textContent = '0' + (index + 1) + ' / 02';
    if (focus) fields[index * 2].querySelector('select').focus();
  }
  step(0, false);
  next.onclick = () => {
    const business = planner.elements.business;
    business.value = business.value.trim();
    if (business.reportValidity()) step(1);
  };
  back.onclick = () => step(0);
  for (const link of document.querySelectorAll('a[href="#planner"]')) {
    link.addEventListener('click', () => {
      const id = link.dataset.service || document.querySelector('.deck-choice[aria-pressed=true]').dataset.service;
      planner.elements.service.querySelector('[data-id="' + id + '"]').selected = true;
      if (link.dataset.brief) planner.elements.business.value = link.dataset.brief;
      step(0, false);
    });
  }
})();
