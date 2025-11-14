export function toast(message, type = 'info', duration = 2500) {
  const detail = { id: Date.now() + Math.random(), message, type, duration };
  document.dispatchEvent(new CustomEvent('kn_toast', { detail }));
}
