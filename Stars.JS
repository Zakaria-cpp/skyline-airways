(function () {
  // Canvas
  const cv = document.createElement('canvas');
  cv.id = 'star-canvas';
  document.body.prepend(cv);
  const cx = cv.getContext('2d');

  // Nebula glows
  ['n1','n2','n3'].forEach(c => {
    const d = document.createElement('div');
    d.className = 'nebula ' + c;
    document.body.appendChild(d);
  });

  function rsz() { cv.width = window.innerWidth; cv.height = window.innerHeight; }
  rsz();
  window.addEventListener('resize', rsz);

  // Stars
  const stars = Array.from({ length: 280 }, () => ({
    x:  Math.random(),
    y:  Math.random() * 0.9,
    r:  Math.random() * 1.6 + 0.2,
    o:  Math.random() * 0.7 + 0.15,
    sp: Math.random() * 0.018 + 0.003,
    ph: Math.random() * Math.PI * 2,
    gold: Math.random() < 0.05,
  }));

  // Planes
  const planes = [
    { x: -0.05, y: 0.10, sp: 0.00095, sz: 3.5, o: 0.50, trail: 100 },
    { x:  0.55, y: 0.26, sp: 0.00055, sz: 2.2, o: 0.30, trail: 70  },
    { x:  0.20, y: 0.62, sp: 0.00035, sz: 1.6, o: 0.20, trail: 50  },
  ];

  let t = 0;

  function draw() {
    const W = cv.width, H = cv.height;
    cx.clearRect(0, 0, W, H);

    cx.fillStyle = '#02060e';
    cx.fillRect(0, 0, W, H);

    const g = cx.createRadialGradient(W * .45, H * .2, 0, W * .45, H * .2, W * .7);
    g.addColorStop(0, 'rgba(12,30,90,0.35)');
    g.addColorStop(0.5, 'rgba(40,10,80,0.12)');
    g.addColorStop(1, 'transparent');
    cx.fillStyle = g;
    cx.fillRect(0, 0, W, H);

    stars.forEach(s => {
      const flk = 0.5 + 0.5 * Math.sin(t * s.sp * 60 + s.ph);
      cx.beginPath();
      cx.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2);
      cx.fillStyle = s.gold
        ? `rgba(255,220,120,${(s.o * flk).toFixed(2)})`
        : `rgba(200,220,255,${(s.o * flk).toFixed(2)})`;
      cx.fill();
    });

    planes.forEach(p => {
      p.x += p.sp;
      if (p.x > 1.12) p.x = -0.12;
      const px = p.x * W, py = p.y * H;

      cx.save();
      cx.globalAlpha = p.o;
      cx.font = `${p.sz * 7}px serif`;
      cx.fillStyle = '#fff';
      cx.fillText('✈', px, py);

      const tr = cx.createLinearGradient(px - p.trail * p.sz, py, px, py);
      tr.addColorStop(0, 'rgba(150,200,255,0)');
      tr.addColorStop(0.7, 'rgba(180,220,255,0.15)');
      tr.addColorStop(1, `rgba(255,240,200,${p.o * .5})`);
      cx.fillStyle = tr;
      cx.fillRect(px - p.trail * p.sz, py - 1, p.trail * p.sz, 1.5);
      cx.restore();
    });

    // Horizon glow
    const hg = cx.createLinearGradient(0, H * .7, 0, H);
    hg.addColorStop(0, 'transparent');
    hg.addColorStop(1, 'rgba(8,20,60,0.5)');
    cx.fillStyle = hg;
    cx.fillRect(0, 0, W, H);

    t++;
    requestAnimationFrame(draw);
  }

  draw();

  // Floating particles
  setInterval(() => {
    const d = document.createElement('div');
    d.className = 'dot';
    const sz = Math.random() * 3 + 1;
    const gold = Math.random() < 0.4;
    d.style.cssText = `
      width:${sz}px;height:${sz}px;
      left:${Math.random() * 100}%;
      background:rgba(${gold ? '232,160,32' : '140,180,255'},${(Math.random() * .25 + .08).toFixed(2)});
      animation-duration:${Math.random() * 14 + 10}s;
      animation-delay:0s;
    `;
    document.body.appendChild(d);
    setTimeout(() => d.remove(), 25000);
  }, 700);
})();