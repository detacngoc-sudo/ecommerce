// Delicate floating sakura petals on canvas
export function initPetals(canvas) {
  const ctx = canvas.getContext('2d');
  let rafId = null;
  let running = true;
  let width = 0;
  let height = 0;
  let petals = [];

  const resize = () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  };

  const makePetal = (initial = false) => ({
    x: Math.random() * width,
    y: initial ? Math.random() * height : -20 - Math.random() * 60,
    size: 5 + Math.random() * 8,
    speedY: 0.45 + Math.random() * 0.75,
    speedX: -0.35 + Math.random() * 0.7,
    swayAmp: 0.4 + Math.random() * 0.9,
    swayFreq: 0.008 + Math.random() * 0.015,
    phase: Math.random() * Math.PI * 2,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.02,
    opacity: 0.25 + Math.random() * 0.4,
    hue: Math.random() > 0.45 ? '#f5b6cb' : '#fbd6e3',
  });

  const seed = () => {
    const count = Math.min(26, Math.max(12, Math.floor(width / 58)));
    petals = Array.from({ length: count }, () => makePetal(true));
  };

  const drawPetal = (p) => {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.globalAlpha = p.opacity;
    ctx.fillStyle = p.hue;
    ctx.beginPath();
    ctx.moveTo(0, -p.size * 0.5);
    ctx.bezierCurveTo(p.size * 0.75, -p.size * 0.9, p.size * 0.9, p.size * 0.5, 0, p.size);
    ctx.bezierCurveTo(-p.size * 0.9, p.size * 0.5, -p.size * 0.75, -p.size * 0.9, 0, -p.size * 0.5);
    ctx.fill();
    ctx.restore();
  };

  let tick = 0;
  const loop = () => {
    if (!running) return;
    ctx.clearRect(0, 0, width, height);
    tick += 1;
    for (let i = 0; i < petals.length; i += 1) {
      const p = petals[i];
      p.y += p.speedY;
      p.x += p.speedX + Math.sin(tick * p.swayFreq + p.phase) * p.swayAmp;
      p.angle += p.spin;
      drawPetal(p);
      if (p.y > height + 30 || p.x < -30 || p.x > width + 30) {
        petals[i] = makePetal(false);
      }
    }
    rafId = requestAnimationFrame(loop);
  };

  resize();
  seed();
  loop();
  window.addEventListener('resize', () => {
    resize();
    seed();
  });

  return {
    setEnabled(enabled) {
      running = enabled;
      if (enabled) {
        loop();
      } else {
        if (rafId) cancelAnimationFrame(rafId);
        ctx.clearRect(0, 0, width, height);
      }
    },
  };
}
