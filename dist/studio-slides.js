// Swipe the service image to activate the same tab used by touch and keyboard.
for (const art of document.querySelectorAll('[data-feature-art]')) {
  const panel = art.closest('[role="tabpanel"]');
  const tab = document.getElementById(panel.getAttribute('aria-labelledby'));
  const tabs = [...tab.parentElement.querySelectorAll('[role="tab"]')];
  let start;

  art.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    start = {id: event.pointerId, x: event.clientX, y: event.clientY};
    art.setPointerCapture(event.pointerId);
  });
  art.addEventListener('pointerup', event => {
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    start = null;
    if (Math.abs(dx) < 45 || Math.abs(dx) < 1.4 * Math.abs(dy)) return;
    const next = (tabs.indexOf(tab) + (dx < 0 ? 1 : -1) + tabs.length) % tabs.length;
    tabs[next].click();
  });
  art.addEventListener('lostpointercapture', () => { start = null; });
}
