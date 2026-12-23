export function prefersReduced() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function fitCanvas(canvas, { scale = 0.5, onResize } = {}) {
  const host = canvas.parentElement;
  let width = 2, height = 2;
  const resize = () => {
    const rect = host.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = Math.max(2, Math.round(rect.width * dpr * scale));
    height = Math.max(2, Math.round(rect.height * dpr * scale));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      onResize?.({ w: width, h: height });
    }
  };
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();
  return { destroy() { observer.disconnect(); } };
}

export function visibleLoop(host, callback) {
  let raf = 0, last = 0, elapsed = 0, paused = false;
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) resume(); else pause();
  });
  observer.observe(host);
  const tick = (now) => {
    if (paused || document.hidden) return;
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
    last = now; elapsed += dt; callback(dt, elapsed);
    raf = requestAnimationFrame(tick);
  };
  const onVisibility = () => document.hidden ? pause() : resume();
  document.addEventListener("visibilitychange", onVisibility);
  function pause() { if (!paused) { paused = true; cancelAnimationFrame(raf); last = 0; } }
  function resume() { if (!paused || document.hidden) return; paused = false; raf = requestAnimationFrame(tick); }
  paused = true;
  if (host.getBoundingClientRect().bottom > 0 && host.getBoundingClientRect().top < innerHeight) resume();
  return { pause, resume, destroy() { pause(); observer.disconnect(); document.removeEventListener("visibilitychange", onVisibility); } };
}
