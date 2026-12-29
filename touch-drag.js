// Keep hit testing in viewport coordinates while the page moves under the finger.
function trackDrag(start, move, finish, el = start.currentTarget) {
  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  let last = start, timer;
  el.setPointerCapture(start.pointerId);

  function scrollAtEdge() {
    const y = last.clientY;
    const before = scrollY;
    scrollBy(0, y < 44 ? -12 : 12);
    if (scrollY === before) {
      clearInterval(timer);
      timer = null;
    } else {
      move(last);
    }
  }

  function end(event) {
    if (event.pointerId !== start.pointerId) return;
    listeners.abort();
    clearInterval(timer);
    finish(event);
  }

  el.addEventListener('pointermove', event => {
    if (event.pointerId !== start.pointerId) return;
    last = event;
    move(event);
    const edge = event.clientY < 44 || event.clientY > innerHeight - 44;
    if (edge && Math.abs(event.clientY - start.clientY) > 8) {
      if (!timer) timer = setInterval(scrollAtEdge, 20);
    } else {
      clearInterval(timer);
      timer = null;
    }
  }, options);
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    el.addEventListener(type, end, options);
  }
}

// Preserve native mouse drag and keyboard clicks. Touch drops reuse the game's button handler.
function touchDrop(selector, zone, highlight) {
  let suppressClick = false;
  document.addEventListener('click', event => {
    if (suppressClick && event.detail && event.target.closest(selector)) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
    suppressClick = false;
  }, true);
  document.addEventListener('pointerdown', () => { suppressClick = false; }, true);
  document.addEventListener('pointerdown', start => {
    const button = start.target.closest(selector);
    if (!button || button.disabled || !start.isPrimary || start.pointerType === 'mouse') return;
    let ghost;
    const inside = event => {
      const r = zone.getBoundingClientRect();
      return event.clientX >= r.left && event.clientX <= r.right &&
             event.clientY >= r.top && event.clientY <= r.bottom;
    };
    trackDrag(start, event => {
      if (!ghost) {
        if (Math.hypot(event.clientX - start.clientX, event.clientY - start.clientY) < 8) return;
        ghost = button.cloneNode(true);
        ghost.classList.add('touch-copy');
        ghost.setAttribute('aria-hidden', 'true');
        ghost.inert = true;
        ghost.style.width = button.offsetWidth + 'px';
        ghost.style.height = button.offsetHeight + 'px';
        document.body.append(ghost);
      }
      ghost.style.transform = 'translate(' + event.clientX + 'px,' + event.clientY + 'px) translate(-50%,-50%)';
      zone.classList.toggle(highlight, inside(event));
    }, event => {
      if (!ghost) return;
      ghost.remove();
      zone.classList.remove(highlight);
      suppressClick = true;
      if (event.type === 'pointerup' && inside(event)) button.click();
    }, button);
  });
}
