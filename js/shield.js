// soft red embers rising behind the shield
(function () {
  const panel = document.getElementById("shieldPanel");
  if (!panel || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const c = document.createElement("canvas");
  c.className = "embers";
  panel.appendChild(c);
  const g = c.getContext("2d");
  let w, h, dots = [];
  const size = () => {
    const r = panel.getBoundingClientRect();
    w = c.width = r.width; h = c.height = r.height;
  };
  const dot = (fresh) => ({
    x: Math.random() * w, y: fresh ? h + 10 : Math.random() * h,
    r: Math.random() * 1.8 + 0.6, v: Math.random() * 0.35 + 0.15,
    p: Math.random() * 6.28, s: Math.random() * 0.02 + 0.008
  });
  size();
  dots = Array.from({ length: 38 }, () => dot(false));
  addEventListener("resize", size);
  (function loop() {
    g.clearRect(0, 0, w, h);
    for (const d of dots) {
      d.y -= d.v; d.p += d.s; d.x += Math.sin(d.p) * 0.25;
      if (d.y < -10) Object.assign(d, dot(true));
      const a = (0.25 + 0.55 * Math.abs(Math.sin(d.p))) * Math.min(1, d.y / (h * 0.5));
      g.beginPath();
      g.fillStyle = `rgba(255,70,80,${a})`;
      g.shadowColor = "rgba(255,30,45,.9)"; g.shadowBlur = 10;
      g.arc(d.x, d.y, d.r, 0, 6.283); g.fill();
    }
    requestAnimationFrame(loop);
  })();
})();
