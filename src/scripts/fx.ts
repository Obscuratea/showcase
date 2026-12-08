// Page effects shared with links.8bin.net: particle network + grid floor,
// cursor spotlight, card tilt and glow, HUD clock. All off for reduced motion.

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const canHover = matchMedia('(hover: hover)').matches;

// HUD clock
const clock = document.getElementById('clock');
if (clock) {
  const tick = () => { clock.textContent = new Date().toLocaleTimeString([], { hour12: false }); };
  tick();
  setInterval(tick, 1000);
}

// Cursor spotlight
const spot = document.querySelector<HTMLElement>('.spot');
addEventListener('pointermove', (e) => {
  if (spot) spot.style.transform = `translate(${e.clientX - 260}px, ${e.clientY - 260}px)`;
}, { passive: true });

// Tilt + pointer glow on anything marked [data-tilt]
if (!reduce && canHover) {
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
    const max = Number(el.dataset.tilt) || 6;
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--mx', `${x * 100}%`);
      el.style.setProperty('--my', `${y * 100}%`);
      el.style.setProperty('--ry', `${(x - 0.5) * max}deg`);
      el.style.setProperty('--rx', `${(0.5 - y) * max}deg`);
    });
    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    });
  });
}

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  for (const en of entries) {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }
}, { rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// Background canvas
const cv = document.getElementById('bg') as HTMLCanvasElement | null;
const ctx = cv?.getContext('2d');
if (cv && ctx) {
  type P = { x: number; y: number; vx: number; vy: number; r: number };
  let w = 0, h = 0, pts: P[] = [];
  let mx = -1e4, my = -1e4;

  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = innerWidth; h = innerHeight;
    cv.width = w * dpr; cv.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(90, (w * h) / 16000));
    pts = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.4 + 0.4,
    }));
  };
  resize();
  addEventListener('resize', resize);
  addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });

  const grid = (t: number) => {
    const horizon = h * 0.62, vp = w / 2;
    const g = ctx.createLinearGradient(0, horizon, 0, h);
    g.addColorStop(0, 'rgba(179,160,255,0)');
    g.addColorStop(1, 'rgba(255,134,189,.2)');
    ctx.strokeStyle = g; ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = -14; i <= 14; i++) {
      ctx.moveTo(vp + i * 6, horizon);
      ctx.lineTo(vp + i * w * 0.14, h);
    }
    const off = (t * 0.00004) % 1;
    for (let k = 0; k < 14; k++) {
      const p = (k + off) / 14;
      const y = horizon + (h - horizon) * p * p;
      ctx.moveTo(0, y); ctx.lineTo(w, y);
    }
    ctx.stroke();
  };

  const frame = (t: number) => {
    ctx.clearRect(0, 0, w, h);
    grid(reduce ? 0 : t);
    if (!reduce) {
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        const dx = p.x - mx, dy = p.y - my;
        if (dx * dx + dy * dy < 14000) { p.x += dx * 0.012; p.y += dy * 0.012; }
        if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
      }
    }
    ctx.lineWidth = 0.6;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      for (let j = i + 1; j < pts.length; j++) {
        const b = pts[j], dx = a.x - b.x, dy = a.y - b.y, d = dx * dx + dy * dy;
        if (d < 13000) {
          ctx.strokeStyle = `rgba(179,160,255,${(1 - d / 13000) * 0.18})`;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      ctx.fillStyle = i % 3 ? 'rgba(179,160,255,.7)' : 'rgba(255,134,189,.8)';
      ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, 6.283); ctx.fill();
    }
    if (!reduce && !document.hidden) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !reduce) requestAnimationFrame(frame); });
}
