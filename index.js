// ==================== LOADER & INITIALIZATION ====================
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  if (loader) {
    setTimeout(() => {
      loader.classList.add("hidden");
      document.querySelectorAll(".fade-in-up").forEach((el) => {
        el.style.opacity = "1";
      });
    }, 1000);
  }

  initParticles();
  initTiltEffect();
  initCounters();
  initScrollReveal();
  renderBadgesSection();
  initLeaderboard("leaderboardList", "today", { limit: 5 });
  initAI();
});

// ==================== USER PROGRESS & STREAK ====================
let user = getUser();
user = updateStreak(user);
saveUser(user);

function updateUserDisplay() {
  const userNameEl = document.getElementById("userName");
  const streakBadgeEl = document.getElementById("streakBadge");
  const totalXPEl = document.getElementById("totalXP");
  const completedQuizzesEl = document.getElementById("completedQuizzes");
  const avgScoreEl = document.getElementById("avgScore");
  const streakCountEl = document.getElementById("streakCount");

  if (userNameEl) userNameEl.innerText = user.name;
  if (streakBadgeEl)
    streakBadgeEl.innerHTML = `<i class="fa-solid fa-fire"></i> ${user.streak} ngày`;
  if (totalXPEl) totalXPEl.innerText = user.xp.toLocaleString();
  if (completedQuizzesEl) completedQuizzesEl.innerText = user.quizzesCompleted;
  if (avgScoreEl) avgScoreEl.innerText = (user.avgScore || 0) + "%";
  if (streakCountEl) streakCountEl.innerText = user.streak + " ngày";
}
updateUserDisplay();

// Cập nhật vòng tròn tiến trình (dựa trên XP / 5000)
const xpPercent = Math.min(100, Math.floor((user.xp / 5000) * 100));
const progressPercentEl = document.getElementById("progressPercent");
if (progressPercentEl) progressPercentEl.innerText = xpPercent;

const ring = document.getElementById("progressRing");
if (ring) {
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (xpPercent / 100) * circumference;
  setTimeout(() => {
    ring.style.transition = "stroke-dashoffset 1.5s ease-out";
    ring.style.strokeDashoffset = offset;
  }, 500);
}

// Cập nhật timeline chủ đề
const topicStatusMap = {
  donghoc: "status1",
  dongluchoc: "status2",
  nangluong: "status3",
};
if (user.completedTopics && user.completedTopics.length) {
  user.completedTopics.forEach((topicId) => {
    const statusId = topicStatusMap[topicId];
    if (statusId) {
      const el = document.getElementById(statusId);
      if (el) {
        el.innerText = "✅ Hoàn thành";
        el.style.color = "var(--success)";
        el.style.background = "rgba(16, 185, 129, 0.15)";
        const dot = el
          .closest(".timeline-item")
          ?.querySelector(".timeline-dot");
        if (dot) {
          dot.style.background = "var(--success)";
          dot.style.boxShadow = "0 0 10px var(--success)";
        }
      }
    }
  });
}

// ==================== RESET PROGRESS ====================
const resetBtn = document.getElementById("resetProgressBtn");
if (resetBtn) {
  resetBtn.addEventListener("click", () => {
    if (
      confirm(
        "⚠️ Bạn có chắc muốn đặt lại toàn bộ tiến trình? Hành động này không thể hoàn tác.",
      )
    ) {
      document.body.classList.add("shake");
      setTimeout(() => {
        localStorage.removeItem("physicsUser");
        localStorage.removeItem("leaderboard");
        localStorage.removeItem("readKnowledge");
        localStorage.removeItem("quizHistory");
        location.reload();
      }, 500);
    }
  });
}

// ==================== 3D TILT EFFECT ====================
function initTiltEffect() {
  const cards = document.querySelectorAll(".tilt-card");
  cards.forEach((card) => {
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
    card.addEventListener("mouseleave", () => {
      card.style.transform =
        "perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)";
    });
  });
}

// ==================== COUNTER ANIMATION ====================
function initCounters() {
  const counters = document.querySelectorAll(".counter");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const counter = entry.target;
          const target = parseInt(counter.dataset.target);
          let count = 0;
          const duration = 2000;
          const increment = target / (duration / 16);
          const updateCount = () => {
            count += increment;
            if (count < target) {
              counter.innerText =
                Math.ceil(count).toLocaleString() +
                (counter.innerText.includes("%") ? "%" : "+");
              requestAnimationFrame(updateCount);
            } else {
              counter.innerText =
                target.toLocaleString() +
                (counter.innerText.includes("%") ? "%" : "+");
            }
          };
          updateCount();
          observer.unobserve(counter);
        }
      });
    },
    { threshold: 0.5 },
  );
  counters.forEach((counter) => observer.observe(counter));
}

// ==================== SCROLL REVEAL ====================
function initScrollReveal() {
  const revealElements = document.querySelectorAll(".fade-in-up");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 },
  );
  revealElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out";
    observer.observe(el);
  });
}

// ==================== AI PHYSICS MENTOR (NÂNG CẤP) ====================
function initAI() {
  const aiInput = document.getElementById("aiInput");
  const aiSendBtn = document.getElementById("aiSendBtn");
  const aiMessageDiv = document.getElementById("aiMessage");
  const typingIndicator = document.getElementById("typingIndicator");

  const aiResponses = {
    "định luật 2 newton":
      "Định luật II Newton: Gia tốc của một vật cùng hướng với lực tác dụng lên vật. Độ lớn gia tốc tỉ lệ thuận với độ lớn của lực và tỉ lệ nghịch với khối lượng của vật. Công thức: F = m.a.",
    "động năng":
      "Động năng là năng lượng của vật do chuyển động. Công thức: Wđ = ½.m.v² (J).",
    "thế năng":
      "Thế năng trọng trường là năng lượng của vật khi ở một độ cao so với mặt đất: Wt = m.g.h. Thế năng đàn hồi: Wt = ½.k.x².",
    "cơ năng":
      "Cơ năng là tổng động năng và thế năng. Định luật bảo toàn cơ năng: Khi vật chịu tác dụng của trọng lực và lực đàn hồi, cơ năng được bảo toàn.",
    "dao động điều hòa":
      "Dao động điều hòa là dao động mà li độ biến thiên theo hàm cosin hoặc sin theo thời gian: x = A.cos(ωt + φ).",
    "con lắc lò xo":
      "Chu kỳ con lắc lò xo: T = 2π√(m/k). Tần số góc: ω = √(k/m).",
    "con lắc đơn": "Chu kỳ con lắc đơn: T = 2π√(l/g).",
    "sóng cơ":
      "Sóng cơ là dao động cơ lan truyền trong môi trường vật chất. Sóng ngang: phần tử dao động vuông góc phương truyền. Sóng dọc: phần tử dao động trùng phương truyền.",
    "giao thoa sóng":
      "Hiện tượng hai sóng kết hợp gặp nhau tạo nên các điểm dao động cực đại và cực tiểu. Điều kiện: cùng tần số, độ lệch pha không đổi.",
    "điện trường":
      "Điện trường là dạng vật chất tồn tại xung quanh điện tích. Cường độ điện trường: E = F/q = k|Q|/r².",
    "tụ điện":
      "Tụ điện là hệ hai vật dẫn đặt gần nhau, ngăn cách bởi điện môi. Điện dung: C = Q/U. Năng lượng: W = ½.C.U².",
    "định luật ôm":
      "Cường độ dòng điện qua dây dẫn tỉ lệ thuận với hiệu điện thế hai đầu dây, tỉ lệ nghịch với điện trở: I = U/R.",
    "cảm ứng điện từ":
      "Hiện tượng xuất hiện dòng điện cảm ứng khi từ thông qua mạch kín biến thiên. Suất điện động cảm ứng: e = -ΔΦ/Δt.",
    "máy biến áp":
      "Máy biến áp hoạt động dựa trên hiện tượng cảm ứng điện từ. Công thức: U1/U2 = N1/N2.",
    "phóng xạ":
      "Hiện tượng hạt nhân không bền tự phát phân rã, phát ra tia α, β, γ. Chu kỳ bán rã T: sau thời gian T, một nửa số hạt nhân bị phân rã.",
    chào: "Xin chào! Tôi là AI Physics Mentor, trợ lý ảo chuyên về Vật lý. Bạn cần tôi giải thích khái niệm, công thức hay bài tập nào không?",
    "cảm ơn": "Rất vui được giúp bạn! Hãy tiếp tục hỏi nếu còn thắc mắc nhé.",
  };

  function getAIResponse(question) {
    const lower = question.toLowerCase().trim();
    for (let key in aiResponses) {
      if (lower.includes(key)) return aiResponses[key];
    }
    return "Tôi chưa hiểu rõ câu hỏi. Bạn có thể hỏi về: Định luật Newton, Động năng, Thế năng, Dao động, Sóng cơ, Điện trường, Tụ điện, Định luật Ôm, Cảm ứng điện từ, Phóng xạ...";
  }

  function typeWriter(text, element, speed = 30) {
    let i = 0;
    element.innerHTML = "";
    function type() {
      if (i < text.length) {
        element.innerHTML += text.charAt(i);
        i++;
        setTimeout(type, speed);
      }
    }
    type();
  }

  async function askAI() {
    const question = aiInput.value.trim();
    if (!question) return;

    const userQuestionHTML = `<div style="margin-bottom:12px;"><strong>🧑‍🎓 Bạn:</strong> ${escapeHtml(question)}</div>`;
    aiMessageDiv.innerHTML += userQuestionHTML;
    typingIndicator.style.display = "flex";
    aiInput.value = "";

    setTimeout(() => {
      typingIndicator.style.display = "none";
      const answer = getAIResponse(question);
      const aiAnswerContainer = document.createElement("div");
      aiAnswerContainer.style.marginBottom = "12px";
      aiAnswerContainer.innerHTML =
        '<strong>🤖 AI:</strong> <span class="ai-typing-text"></span>';
      aiMessageDiv.appendChild(aiAnswerContainer);
      const typingTextSpan = aiAnswerContainer.querySelector(".ai-typing-text");
      typeWriter(answer, typingTextSpan);
      aiMessageDiv.scrollTop = aiMessageDiv.scrollHeight;

      if (!user.aiQuestionsCount) user.aiQuestionsCount = 0;
      user.aiQuestionsCount++;
      saveUser(user);
      if (typeof checkAndAwardBadges === "function") checkAndAwardBadges(user);
    }, 800);
  }

  if (aiSendBtn) aiSendBtn.addEventListener("click", askAI);
  if (aiInput)
    aiInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") askAI();
    });

  document.querySelectorAll(".suggest-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      aiInput.value = btn.getAttribute("data-question");
      askAI();
    });
  });
}

// ==================== BADGES RENDERING ====================
function renderBadgesSection() {
  const container = document.getElementById("badgesContainer");
  if (!container) return;
  if (
    typeof getEarnedBadges === "undefined" ||
    typeof getLockedBadges === "undefined"
  )
    return;

  const earned = getEarnedBadges(user);
  const locked = getLockedBadges(user);
  const totalBadges = Object.keys(BADGES_DB).length;
  const badgesCountEl = document.getElementById("badgesCount");
  if (badgesCountEl)
    badgesCountEl.innerHTML = `(${earned.length}/${totalBadges})`;

  if (earned.length === 0 && locked.length === 0) {
    container.innerHTML =
      '<p class="text-muted">Chưa có huy hiệu nào. Hãy hoàn thành thử thách để nhận!</p>';
    return;
  }

  let html = "";
  earned.forEach((badge) => {
    html += `<div class="badge-card earned" data-tooltip="${escapeHtml(badge.desc)}">
              <div class="badge-icon">${badge.icon}</div>
              <div class="badge-name">${escapeHtml(badge.name)}</div>
              <div class="badge-status">✅ Đã đạt</div>
            </div>`;
  });
  locked.slice(0, 6).forEach((badge) => {
    html += `<div class="badge-card locked" data-tooltip="${escapeHtml(badge.desc)}">
              <div class="badge-icon">❓</div>
              <div class="badge-name">${escapeHtml(badge.name)}</div>
              <div class="badge-status">🔒 Chưa đạt</div>
            </div>`;
  });
  container.innerHTML = html;
}

// ==================== INIT LEADERBOARD ====================
function initLeaderboard(containerId, type = "today", options = {}) {
  const container = document.getElementById(containerId);
  if (!container) return;
  if (typeof getTodayLeaderboard === "function") {
    const data =
      type === "today"
        ? getTodayLeaderboard(options.limit || 5)
        : getAllTimeLeaderboard(options.limit || 5);
    if (data.length === 0) {
      container.innerHTML =
        '<div class="leaderboard-item">Chưa có dữ liệu hôm nay. Hãy là người đầu tiên!</div>';
      return;
    }
    container.innerHTML = data
      .map(
        (entry, idx) => `
      <div class="leaderboard-item fade-in-up" style="animation-delay: ${idx * 0.05}s">
        <span class="leaderboard-rank">#${idx + 1}</span>
        <span class="leaderboard-name">${escapeHtml(entry.name)}</span>
        <span class="leaderboard-score">${entry.score}%</span>
      </div>
    `,
      )
      .join("");
  }
}

// ==================== THEME TOGGLE ====================
const themeToggle = document.getElementById("themeToggle");
const setTheme = (isLight) => {
  if (isLight) {
    document.body.classList.add("light-mode");
    if (themeToggle) themeToggle.innerText = "☀️";
  } else {
    document.body.classList.remove("light-mode");
    if (themeToggle) themeToggle.innerText = "🌙";
  }
  localStorage.setItem("theme", isLight ? "light" : "dark");
};
const savedTheme = localStorage.getItem("theme");
setTheme(savedTheme === "light");
if (themeToggle)
  themeToggle.addEventListener("click", () =>
    setTheme(!document.body.classList.contains("light-mode")),
  );

// ==================== BACK TO TOP ====================
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () =>
  backToTop?.classList.toggle("visible", window.scrollY > 300),
);
backToTop?.addEventListener("click", () =>
  window.scrollTo({ top: 0, behavior: "smooth" }),
);

// ==================== MOBILE MENU ====================
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");
if (menuToggle && navLinks) {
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

// ==================== PARTICLE BACKGROUND ====================
function initParticles() {
  const bgCanvas = document.getElementById("bg3dCanvas");
  if (!bgCanvas) return;
  const bgCtx = bgCanvas.getContext("2d");
  let bgParticles = [];
  let mouse = { x: null, y: null, radius: 150 };

  function resizeBgCanvas() {
    bgCanvas.width = window.innerWidth;
    bgCanvas.height = window.innerHeight;
  }
  resizeBgCanvas();
  window.addEventListener("resize", resizeBgCanvas);
  window.addEventListener("mousemove", (event) => {
    mouse.x = event.x;
    mouse.y = event.y;
  });

  class BgParticle {
    constructor() {
      this.x = Math.random() * bgCanvas.width;
      this.y = Math.random() * bgCanvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.5;
      this.speedY = (Math.random() - 0.5) * 0.5;
      this.opacity = Math.random() * 0.5 + 0.1;
      this.density = Math.random() * 30 + 1;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > bgCanvas.width) this.speedX *= -1;
      if (this.y < 0 || this.y > bgCanvas.height) this.speedY *= -1;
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
      bgCtx.beginPath();
      bgCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      bgCtx.fillStyle = `rgba(99, 102, 241, ${this.opacity})`;
      bgCtx.fill();
    }
  }

  function initBgParticles() {
    bgParticles = [];
    let numberOfParticles = (bgCanvas.height * bgCanvas.width) / 9000;
    for (let i = 0; i < numberOfParticles; i++)
      bgParticles.push(new BgParticle());
  }

  function connect() {
    for (let a = 0; a < bgParticles.length; a++) {
      for (let b = a; b < bgParticles.length; b++) {
        let distance =
          (bgParticles[a].x - bgParticles[b].x) ** 2 +
          (bgParticles[a].y - bgParticles[b].y) ** 2;
        if (distance < (bgCanvas.width / 7) * (bgCanvas.height / 7)) {
          let opacityValue = 1 - distance / 20000;
          bgCtx.strokeStyle = `rgba(99, 102, 241, ${opacityValue * 0.1})`;
          bgCtx.lineWidth = 1;
          bgCtx.beginPath();
          bgCtx.moveTo(bgParticles[a].x, bgParticles[a].y);
          bgCtx.lineTo(bgParticles[b].x, bgParticles[b].y);
          bgCtx.stroke();
        }
      }
    }
  }

  function animateBg() {
    bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
    for (let i = 0; i < bgParticles.length; i++) {
      bgParticles[i].update();
      bgParticles[i].draw();
    }
    connect();
    requestAnimationFrame(animateBg);
  }

  initBgParticles();
  animateBg();
}

// ==================== SYNC ACROSS TABS ====================
window.addEventListener("storage", (e) => {
  if (e.key === "physicsUser") {
    user = getUser();
    updateUserDisplay();
    renderBadgesSection();
    const newXpPercent = Math.min(100, Math.floor((user.xp / 5000) * 100));
    const progressPercentEl = document.getElementById("progressPercent");
    if (progressPercentEl) progressPercentEl.innerText = newXpPercent;
    if (ring) {
      const circumference = 2 * Math.PI * 54;
      const offset = circumference - (newXpPercent / 100) * circumference;
      ring.style.strokeDashoffset = offset;
    }
  }
});
