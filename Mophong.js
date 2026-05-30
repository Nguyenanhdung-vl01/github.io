// ==================== MOPHONG.JS - PHÒNG THÍ NGHIỆM ẢO (NÂNG CẤP ĐỒNG BỘ) ====================

// ==================== KHỞI TẠO & LOADER ====================
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  if (loader) {
    setTimeout(() => {
      loader.classList.add("hidden");
      document
        .querySelectorAll(".fade-in-up")
        .forEach((el) => (el.style.opacity = "1"));
    }, 800);
  }
  initParticles();
  initTiltEffect();
  initUserDisplay();
  initTheme();
  initBackToTop();
  initMobileMenu();
  initTabs();
  // Khởi tạo tất cả các mô phỏng
  initSpring();
  initPendulum();
  initProjectile();
  initCircular();
  initCoulomb();
  initElectron();
  initInduction();
  initRC();
  initWave();
  initDoppler();
  initYoung();
});

// ==================== USER & DISPLAY (ĐỒNG BỘ VỚI CÁC TRANG KHÁC) ====================
let user = getUser();
user = updateStreak(user);
saveUser(user);

function initUserDisplay() {
  const userNameEl = document.getElementById("userName");
  const streakBadgeEl = document.getElementById("streakBadge");
  const headerXPEl = document.getElementById("headerXP");
  const headerDoneEl = document.getElementById("headerDone");
  const headerAvgEl = document.getElementById("headerAvg");

  if (userNameEl) userNameEl.innerText = user.name;
  if (streakBadgeEl)
    streakBadgeEl.innerHTML = `<i class="fa-solid fa-fire"></i> ${user.streak} ngày`;
  if (headerXPEl) headerXPEl.innerText = user.xp.toLocaleString();
  if (headerDoneEl) headerDoneEl.innerText = user.quizzesCompleted;
  if (headerAvgEl) headerAvgEl.innerText = (user.avgScore || 0) + "%";
}

// ==================== THEME TOGGLE ====================
function initTheme() {
  const themeToggle = document.getElementById("themeToggle");
  if (!themeToggle) return;
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "light") document.body.classList.add("light-mode");
  themeToggle.innerText = document.body.classList.contains("light-mode")
    ? "☀️"
    : "🌙";
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    const isLight = document.body.classList.contains("light-mode");
    themeToggle.innerText = isLight ? "☀️" : "🌙";
    localStorage.setItem("theme", isLight ? "light" : "dark");
  });
}

// ==================== BACK TO TOP ====================
function initBackToTop() {
  const backToTop = document.getElementById("backToTop");
  if (!backToTop) return;
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 300);
  });
  backToTop.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" }),
  );
}

// ==================== MOBILE MENU ====================
function initMobileMenu() {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.querySelector(".nav-links");
  if (!menuToggle || !navLinks) return;
  menuToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    navLinks.classList.toggle("show");
    const icon = menuToggle.querySelector("i");
    if (navLinks.classList.contains("show")) {
      icon.classList.remove("fa-bars");
      icon.classList.add("fa-xmark");
    } else {
      icon.classList.remove("fa-xmark");
      icon.classList.add("fa-bars");
    }
  });
  document.addEventListener("click", (e) => {
    if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
      navLinks.classList.remove("show");
      const icon = menuToggle.querySelector("i");
      icon.classList.remove("fa-xmark");
      icon.classList.add("fa-bars");
    }
  });
}

// ==================== 3D TILT EFFECT ====================
function initTiltEffect() {
  document.querySelectorAll(".sim-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    card.addEventListener("mouseleave", () => (card.style.transform = ""));
  });
}

// ==================== TAB SWITCH ====================
function initTabs() {
  document.querySelectorAll(".sim-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document
        .querySelectorAll(".sim-tab")
        .forEach((t) => t.classList.remove("active"));
      document
        .querySelectorAll(".sim-tab-pane")
        .forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      const target = document.getElementById(`tab-${tab.dataset.tab}`);
      if (target) target.classList.add("active");
    });
  });
}

// ==================== PARTICLE BACKGROUND (GIỐNG CÁC TRANG KHÁC) ====================
function initParticles() {
  const pCanvas = document.getElementById("particleCanvas");
  if (!pCanvas) return;
  const pCtx = pCanvas.getContext("2d");
  let particles = [];
  let mouse = { x: null, y: null, radius: 150 };

  function resizeCanvas() {
    pCanvas.width = window.innerWidth;
    pCanvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);
  window.addEventListener("mousemove", (event) => {
    mouse.x = event.x;
    mouse.y = event.y;
  });

  class Particle {
    constructor() {
      this.x = Math.random() * pCanvas.width;
      this.y = Math.random() * pCanvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.5;
      this.speedY = (Math.random() - 0.5) * 0.5;
      this.opacity = Math.random() * 0.5 + 0.1;
      this.density = Math.random() * 30 + 1;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > pCanvas.width) this.speedX *= -1;
      if (this.y < 0 || this.y > pCanvas.height) this.speedY *= -1;
      let dx = mouse.x - this.x;
      let dy = mouse.y - this.y;
      let distance = Math.sqrt(dx * dx + dy * dy);
      if (distance < mouse.radius) {
        const forceDirectionX = dx / distance;
        const forceDirectionY = dy / distance;
        const maxDistance = mouse.radius;
        const force = (maxDistance - distance) / maxDistance;
        const directionX = forceDirectionX * force * this.density;
        const directionY = forceDirectionY * force * this.density;
        this.x -= directionX;
        this.y -= directionY;
      }
    }
    draw() {
      pCtx.beginPath();
      pCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      pCtx.fillStyle = `rgba(99, 102, 241, ${this.opacity})`;
      pCtx.fill();
    }
  }

  function initParticlesArray() {
    particles = [];
    let numberOfParticles = (pCanvas.height * pCanvas.width) / 9000;
    for (let i = 0; i < numberOfParticles; i++) particles.push(new Particle());
  }

  function connect() {
    for (let a = 0; a < particles.length; a++) {
      for (let b = a; b < particles.length; b++) {
        let distance =
          (particles[a].x - particles[b].x) ** 2 +
          (particles[a].y - particles[b].y) ** 2;
        if (distance < (pCanvas.width / 7) * (pCanvas.height / 7)) {
          let opacityValue = 1 - distance / 20000;
          pCtx.strokeStyle = `rgba(99, 102, 241, ${opacityValue * 0.1})`;
          pCtx.lineWidth = 1;
          pCtx.beginPath();
          pCtx.moveTo(particles[a].x, particles[a].y);
          pCtx.lineTo(particles[b].x, particles[b].y);
          pCtx.stroke();
        }
      }
    }
  }

  function animate() {
    pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
    }
    connect();
    requestAnimationFrame(animate);
  }

  initParticlesArray();
  animate();
}

// ==================== CÁC HÀM VẼ LƯỚI (DÙNG CHUNG) ====================
function drawGrid(ctx, w, h) {
  if (!ctx) return;
  ctx.strokeStyle = "rgba(99,102,241,0.1)";
  ctx.lineWidth = 0.5;
  ctx.beginPath();
  for (let x = 0; x <= w; x += 40) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
  }
  for (let y = 0; y <= h; y += 40) {
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
  }
  ctx.stroke();
}

// ==================== 1. CON LẮC LÒ XO ====================
function initSpring() {
  const canvas = document.getElementById("springCanvas");
  const eCanvas = document.getElementById("energyCanvas");
  if (!canvas || !eCanvas) return;
  const ctx = canvas.getContext("2d"),
    eCtx = eCanvas.getContext("2d");
  let m = 0.2,
    k = 20,
    A = 0.1,
    t = 0,
    hist = [];

  function loop() {
    t += 0.03;
    const w = Math.sqrt(k / m),
      x = A * Math.cos(w * t),
      v = -w * A * Math.sin(w * t);
    const Wd = 0.5 * m * v * v,
      Wt = 0.5 * k * x * x;
    hist.push({ kd: Wd, pe: Wt });
    if (hist.length > 100) hist.shift();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawGrid(ctx, canvas.width, canvas.height);
    const cy = canvas.height / 2,
      wx = 50,
      bx = wx + 100 + x * 800;
    ctx.fillStyle = "#475569";
    ctx.fillRect(wx - 10, cy - 50, 10, 100);
    ctx.beginPath();
    ctx.moveTo(wx, cy);
    for (let i = 0; i <= 12; i++) {
      const xi = wx + ((bx - wx) * i) / 12,
        yi = cy + (i % 2 === 0 ? 0 : i % 4 === 1 ? -12 : 12);
      if (i === 0 || i === 12) ctx.lineTo(xi, cy);
      else ctx.lineTo(xi, yi);
    }
    ctx.strokeStyle = "#14b8a6";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#6366f1";
    ctx.fillRect(bx - 18, cy - 18, 36, 36);
    eCtx.clearRect(0, 0, eCanvas.width, eCanvas.height);
    const maxE = 0.5 * k * A * A;
    eCtx.beginPath();
    eCtx.moveTo(0, eCanvas.height);
    hist.forEach((p, i) =>
      eCtx.lineTo(
        (i / 100) * eCanvas.width,
        eCanvas.height - (p.kd / maxE) * eCanvas.height,
      ),
    );
    eCtx.strokeStyle = "#f59e0b";
    eCtx.stroke();
    eCtx.beginPath();
    eCtx.moveTo(0, eCanvas.height);
    hist.forEach((p, i) =>
      eCtx.lineTo(
        (i / 100) * eCanvas.width,
        eCanvas.height - (p.pe / maxE) * eCanvas.height,
      ),
    );
    eCtx.strokeStyle = "#14b8a6";
    eCtx.stroke();
    const T = 2 * Math.PI * Math.sqrt(m / k);
    const info = document.getElementById("springInfo");
    if (info)
      info.innerHTML = `T = ${T.toFixed(2)} s | W = ${(0.5 * k * A * A).toFixed(3)} J`;
    requestAnimationFrame(loop);
  }
  loop();
  document.getElementById("massSlider")?.addEventListener("input", (e) => {
    m = parseFloat(e.target.value) / 1000;
    t = 0;
    hist = [];
  });
  document.getElementById("kSlider")?.addEventListener("input", (e) => {
    k = parseFloat(e.target.value);
    t = 0;
    hist = [];
  });
  document.getElementById("ampSlider")?.addEventListener("input", (e) => {
    A = parseFloat(e.target.value) / 100;
    t = 0;
    hist = [];
  });
}

// ==================== 2. CON LẮC ĐƠN ====================
function initPendulum() {
  const canvas = document.getElementById("pendulumCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let l = 1.0,
    g = 9.8,
    t = 0;
  function loop() {
    t += 0.03;
    const w = Math.sqrt(g / l),
      th = (Math.PI / 6) * Math.cos(w * t);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawGrid(ctx, canvas.width, canvas.height);
    const ox = canvas.width / 2,
      oy = 80,
      lx = l * 100;
    const bx = ox + Math.sin(th) * lx,
      by = oy + Math.cos(th) * lx;
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(bx, by);
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(bx, by, 12, 0, Math.PI * 2);
    ctx.fillStyle = "#6366f1";
    ctx.fill();
    const T = 2 * Math.PI * Math.sqrt(l / g);
    const info = document.getElementById("pendulumInfo");
    if (info)
      info.innerHTML = `T = ${T.toFixed(2)} s | f = ${(1 / T).toFixed(2)} Hz`;
    requestAnimationFrame(loop);
  }
  loop();
  document.getElementById("lengthSlider")?.addEventListener("input", (e) => {
    l = parseFloat(e.target.value);
    t = 0;
  });
  document.getElementById("gSlider")?.addEventListener("input", (e) => {
    g = parseFloat(e.target.value);
    t = 0;
  });
}

// ==================== 3. NÉM XIÊN ====================
function initProjectile() {
  const canvas = document.getElementById("projectileCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let v0 = 20,
    ang = 45,
    t = 0,
    run = true,
    trail = [];
  function loop() {
    if (run) {
      t += 0.04;
      const rad = (ang * Math.PI) / 180,
        x = v0 * Math.cos(rad) * t,
        y = v0 * Math.sin(rad) * t - 0.5 * 9.8 * t * t;
      if (y < 0) run = false;
      else {
        trail.push({ x, y });
        if (trail.length > 40) trail.shift();
      }
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const s = 4,
      gy = canvas.height - 30,
      sx = 30;
    ctx.fillStyle = "#334155";
    ctx.fillRect(0, gy, canvas.width, 30);
    ctx.beginPath();
    trail.forEach((p, i) => {
      const px = sx + p.x * s,
        py = gy - p.y * s;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.strokeStyle = "rgba(245,158,11,0.6)";
    ctx.lineWidth = 2;
    ctx.stroke();
    if (trail.length) {
      const l = trail[trail.length - 1];
      ctx.beginPath();
      ctx.arc(sx + l.x * s, gy - l.y * s, 6, 0, Math.PI * 2);
      ctx.fillStyle = "#f59e0b";
      ctx.fill();
    }
    const rad = (ang * Math.PI) / 180,
      L = (v0 ** 2 * Math.sin(2 * rad)) / 9.8,
      H = (v0 ** 2 * Math.sin(rad) ** 2) / (2 * 9.8);
    const info = document.getElementById("projectileInfo");
    if (info)
      info.innerHTML = `Tầm xa L = ${L.toFixed(1)} m | Độ cao H = ${H.toFixed(1)} m`;
    requestAnimationFrame(loop);
  }
  loop();
  document.getElementById("v0Slider")?.addEventListener("input", (e) => {
    v0 = parseFloat(e.target.value);
    run = true;
    t = 0;
    trail = [];
  });
  document.getElementById("angleSlider")?.addEventListener("input", (e) => {
    ang = parseFloat(e.target.value);
    run = true;
    t = 0;
    trail = [];
  });
  document.getElementById("resetProjBtn")?.addEventListener("click", () => {
    run = true;
    t = 0;
    trail = [];
  });
}

// ==================== 4. CHUYỂN ĐỘNG TRÒN ĐỀU ====================
function initCircular() {
  const canvas = document.getElementById("circularCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let v = 8,
    r = 70,
    a = 0;
  function loop() {
    a += 0.04;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const cx = canvas.width / 2,
      cy = canvas.height / 2;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(255,255,255,0.1)";
    ctx.stroke();
    const px = cx + r * Math.cos(a),
      py = cy + r * Math.sin(a);
    ctx.beginPath();
    ctx.arc(px, py, 8, 0, Math.PI * 2);
    ctx.fillStyle = "#14b8a6";
    ctx.fill();
    const omega = v / (r / 50),
      aht = v ** 2 / (r / 50);
    const info = document.getElementById("circularInfo");
    if (info)
      info.innerHTML = `ω = ${omega.toFixed(2)} rad/s | aht = ${aht.toFixed(2)} m/s²`;
    requestAnimationFrame(loop);
  }
  loop();
  document.getElementById("circVSlider")?.addEventListener("input", (e) => {
    v = parseFloat(e.target.value);
  });
  document.getElementById("circRSlider")?.addEventListener("input", (e) => {
    r = parseFloat(e.target.value);
  });
}

// ==================== 5. COULOMB ====================
function initCoulomb() {
  const canvas = document.getElementById("coulombCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let q1 = 12,
    q2 = -8,
    d = 140;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const cy = canvas.height / 2,
      x1 = canvas.width / 2 - d / 2,
      x2 = canvas.width / 2 + d / 2;
    ctx.fillStyle = q1 > 0 ? "#ef4444" : "#3b82f6";
    ctx.beginPath();
    ctx.arc(x1, cy, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = q2 > 0 ? "#ef4444" : "#3b82f6";
    ctx.beginPath();
    ctx.arc(x2, cy, 20, 0, Math.PI * 2);
    ctx.fill();
    const rm = d * 0.01,
      F = (9e9 * Math.abs(q1 * q2 * 1e-18)) / (rm * rm),
      att = q1 * q2 < 0;
    const info = document.getElementById("coulombInfo");
    if (info)
      info.innerHTML = `Lực: ${(F * 1e3).toFixed(2)} mN (${att ? "hút" : "đẩy"}) | r = ${rm.toFixed(2)} m`;
  }
  draw();
  document.getElementById("q1Slider")?.addEventListener("input", (e) => {
    q1 = parseInt(e.target.value);
    draw();
  });
  document.getElementById("q2Slider")?.addEventListener("input", (e) => {
    q2 = parseInt(e.target.value);
    draw();
  });
  document.getElementById("distSliderC")?.addEventListener("input", (e) => {
    d = parseInt(e.target.value);
    draw();
  });
}

// ==================== 6. ELECTRON TRONG ĐIỆN TRƯỜNG ====================
function initElectron() {
  const canvas = document.getElementById("electronCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let x = 50,
    y = 150,
    vx = 2e7,
    vy = 0,
    E = 12,
    fly = true;
  function loop() {
    if (fly) {
      const ay = (1.6e-19 * E * 1000) / 9.1e-31;
      vy += ay * 0.0004;
      x += vx * 0.0004 * 40;
      y += vy * 0.0004 * 40;
      if (x > canvas.width || y > canvas.height || y < 0) fly = false;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#475569";
    ctx.fillRect(0, 0, canvas.width, 75);
    ctx.fillRect(0, canvas.height - 75, canvas.width, 75);
    ctx.beginPath();
    ctx.arc(x, y, 6, 0, Math.PI * 2);
    ctx.fillStyle = "#f59e0b";
    ctx.fill();
    const info = document.getElementById("electronInfo");
    if (info)
      info.innerHTML = `Độ lệch: ${(y - 150).toFixed(1)} px | Vận tốc: ${(Math.sqrt(vx ** 2 + vy ** 2) / 1e6).toFixed(2)}×10⁶ m/s`;
    requestAnimationFrame(loop);
  }
  loop();
  document.getElementById("efieldSlider")?.addEventListener("input", (e) => {
    E = parseFloat(e.target.value);
  });
  document.getElementById("resetElectron")?.addEventListener("click", () => {
    x = 50;
    y = 150;
    vx = 2e7;
    vy = 0;
    fly = true;
  });
}

// ==================== 7. CẢM ỨNG ĐIỆN TỪ ====================
function initInduction() {
  const canvas = document.getElementById("inductionCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let my = 30,
    mv = 0,
    fall = false,
    flux = 0,
    emf = 0,
    last = 0;
  function loop() {
    if (fall) {
      mv += 9.8 * 0.04;
      my += mv * 1.0;
      if (my > 100 && my < 240) {
        const t = (my - 100) / 140;
        flux = Math.sin(t * Math.PI) * 0.012;
        emf = -(flux - last) / 0.05;
        last = flux;
      } else {
        flux = 0;
        emf = 0;
        last = 0;
      }
      if (my > 300) fall = false;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#334155";
    ctx.fillRect(canvas.width / 2 - 35, 100, 70, 140);
    ctx.strokeStyle = "#cbd5e1";
    for (let i = 0; i < 12; i++) {
      ctx.beginPath();
      ctx.ellipse(
        canvas.width / 2,
        100 + (140 * i) / 12,
        40,
        10,
        0,
        0,
        Math.PI * 2,
      );
      ctx.stroke();
    }
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(canvas.width / 2 - 12, my - 15, 24, 15);
    ctx.fillStyle = "#3b82f6";
    ctx.fillRect(canvas.width / 2 - 12, my, 24, 15);
    ctx.fillStyle = emf !== 0 ? "#10b981" : "#475569";
    ctx.beginPath();
    ctx.arc(canvas.width - 40, 40, 12, 0, Math.PI * 2);
    ctx.fill();
    const info = document.getElementById("inductionInfo");
    if (info)
      info.innerHTML = `Φ = ${flux.toFixed(4)} Wb | |e| = ${Math.abs(emf).toFixed(2)} V`;
    requestAnimationFrame(loop);
  }
  loop();
  document.getElementById("dropMagnet")?.addEventListener("click", () => {
    my = 30;
    mv = 0;
    fall = true;
    flux = 0;
    emf = 0;
    last = 0;
  });
  document.getElementById("resetMagnet")?.addEventListener("click", () => {
    my = 30;
    mv = 0;
    fall = false;
    flux = 0;
    emf = 0;
    last = 0;
  });
}

// ==================== 8. MẠCH RC ====================
function initRC() {
  const canvas = document.getElementById("rcCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let R = 10,
    C = 100,
    t = 0,
    chg = true;
  function loop() {
    if (chg) {
      t += 0.02;
      const tau = (R * C) / 1000,
        Uc = 5 * (1 - Math.exp(-t / tau));
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const w = canvas.width - 40,
        h = (Uc / 5) * (canvas.height - 60);
      ctx.fillStyle = "#6366f1";
      ctx.fillRect(20, canvas.height - 30 - h, w, h);
      const info = document.getElementById("rcInfo");
      if (info)
        info.innerHTML = `τ = ${tau.toFixed(2)} s | UC = ${Uc.toFixed(2)} V`;
      if (Uc > 4.99) chg = false;
    }
    requestAnimationFrame(loop);
  }
  loop();
  document.getElementById("rSlider")?.addEventListener("input", (e) => {
    R = parseFloat(e.target.value);
    t = 0;
    chg = true;
  });
  document.getElementById("cSlider")?.addEventListener("input", (e) => {
    C = parseFloat(e.target.value);
    t = 0;
    chg = true;
  });
  document.getElementById("resetRCBtn")?.addEventListener("click", () => {
    t = 0;
    chg = true;
  });
}

// ==================== 9. SÓNG NƯỚC ====================
function initWave() {
  const canvas = document.getElementById("waveCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let f = 2.0,
    A = 15,
    run = true;
  function draw() {
    if (!run) {
      requestAnimationFrame(draw);
      return;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const cx = canvas.width / 2,
      cy = canvas.height / 2,
      time = Date.now() / 1000;
    for (let x = 0; x < canvas.width; x += 5) {
      for (let y = 0; y < canvas.height; y += 5) {
        const r = Math.sqrt((x - cx) ** 2 + (y - cy) ** 2),
          amp = A * Math.sin(2 * Math.PI * f * time - r / 20);
        if (amp > 0) {
          ctx.fillStyle = `rgba(99,102,241,${Math.min(0.6, amp / 30)})`;
          ctx.fillRect(x, y, 4, 4);
        }
      }
    }
    const info = document.getElementById("waveInfo");
    if (info)
      info.innerHTML = `Bước sóng ≈ ${((20 / f) * 2).toFixed(1)} px | Lan truyền tròn`;
    requestAnimationFrame(draw);
  }
  draw();
  document.getElementById("freqSlider")?.addEventListener("input", (e) => {
    f = parseFloat(e.target.value);
  });
  document.getElementById("ampWaveSlider")?.addEventListener("input", (e) => {
    A = parseFloat(e.target.value);
  });
  document.getElementById("pauseWaveBtn")?.addEventListener("click", () => {
    run = !run;
  });
}

// ==================== 10. DOPPLER ====================
function initDoppler() {
  const canvas = document.getElementById("dopplerCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let vs = 40,
    f0 = 440,
    x = 50,
    dir = true;
  function loop() {
    x += dir ? 2 : -2;
    if (x > canvas.width - 50) dir = false;
    if (x < 50) dir = true;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const lx = canvas.width - 60,
      ly = canvas.height / 2;
    ctx.beginPath();
    ctx.arc(x, ly, 10, 0, Math.PI * 2);
    ctx.fillStyle = "#6366f1";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(lx, ly, 10, 0, Math.PI * 2);
    ctx.fillStyle = "#14b8a6";
    ctx.fill();
    const fa = (f0 * 340) / (340 - vs),
      fr = (f0 * 340) / (340 + vs);
    const info = document.getElementById("dopplerInfo");
    if (info)
      info.innerHTML = `f' gần: ${fa.toFixed(1)} Hz | f' xa: ${fr.toFixed(1)} Hz`;
    requestAnimationFrame(loop);
  }
  loop();
  document
    .getElementById("sourceSpeedSlider")
    ?.addEventListener("input", (e) => {
      vs = parseFloat(e.target.value);
    });
  document.getElementById("f0Slider")?.addEventListener("input", (e) => {
    f0 = parseFloat(e.target.value);
  });
}

// ==================== 11. GIAO THOA ÁNH SÁNG (YOUNG) ====================
function initYoung() {
  const canvas = document.getElementById("youngCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let lam = 550;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const cx = canvas.width / 2,
      i = ((lam * 1e-9 * 2) / 0.5e-3) * 1000;
    const iVal = document.getElementById("iVal");
    if (iVal) iVal.innerHTML = i.toFixed(3) + " mm";
    const info = document.getElementById("youngInfo");
    if (info) info.innerHTML = `i = ${i.toFixed(3)} mm | Vị trí vân sáng: k.i`;
    for (let k = -5; k <= 5; k++) {
      const x = cx + k * i * 2;
      if (x > 0 && x < canvas.width) {
        ctx.fillStyle = "#6366f1";
        ctx.fillRect(x - 1, 50, 3, 80);
      }
    }
  }
  draw();
  document.getElementById("lambdaSlider")?.addEventListener("input", (e) => {
    lam = parseFloat(e.target.value);
    draw();
  });
}

// ==================== ĐỒNG BỘ USER KHI CÓ THAY ĐỔI TỪ TAB KHÁC ====================
window.addEventListener("storage", (e) => {
  if (e.key === "physicsUser") {
    user = getUser();
    initUserDisplay();
  }
});
