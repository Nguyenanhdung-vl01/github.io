// ==================== NGÂN HÀNG CÂU HỎI TỪ SGK VẬT LÝ 10, 11, 12 ====================
const QUESTION_BANK = {
  donghoc: {
    label: "📐 Động học",
    level: "Lớp 10",
    time: 20,
    questions: [
      {
        text: "Một vật chuyển động thẳng đều với vận tốc 10 m/s. Quãng đường vật đi được sau 5 giây là?",
        options: ["50 m", "20 m", "15 m", "2 m"],
        correct: 0,
        explanation: "s = v.t = 10 × 5 = 50 m.",
      },
      {
        text: "Một xe máy đi từ A đến B dài 120 km trong 2 giờ. Tốc độ trung bình của xe là?",
        options: ["60 km/h", "120 km/h", "240 km/h", "30 km/h"],
        correct: 0,
        explanation: "v = s/t = 120/2 = 60 km/h.",
      },
      {
        text: "Chuyển động thẳng biến đổi đều là chuyển động có:",
        options: [
          "Gia tốc không đổi",
          "Vận tốc không đổi",
          "Quỹ đạo cong",
          "Gia tốc thay đổi",
        ],
        correct: 0,
        explanation:
          "Chuyển động thẳng biến đổi đều có gia tốc không đổi theo thời gian.",
      },
      {
        text: "Một ô tô đang chạy với vận tốc 10 m/s thì tăng tốc với gia tốc 2 m/s². Sau 5 giây, vận tốc của ô tô là?",
        options: ["20 m/s", "15 m/s", "25 m/s", "10 m/s"],
        correct: 0,
        explanation: "v = v₀ + a.t = 10 + 2.5 = 20 m/s.",
      },
      {
        text: "Thả một hòn đá từ độ cao 45 m xuống đất. Lấy g = 10 m/s², thời gian rơi là?",
        options: ["3 s", "4.5 s", "9 s", "2 s"],
        correct: 0,
        explanation: "t = √(2h/g) = √(90/10) = 3 s.",
      },
      {
        text: "Một vật ném ngang với vận tốc 10 m/s từ độ cao 20 m. Lấy g = 10 m/s², tầm xa của vật là?",
        options: ["20 m", "10 m", "40 m", "5 m"],
        correct: 0,
        explanation: "L = v₀√(2h/g) = 10.√(40/10) = 10.2 = 20 m.",
      },
    ],
  },
  dongluchoc: {
    label: "⚙️ Động lực học",
    level: "Lớp 10",
    time: 25,
    questions: [
      {
        text: "Theo định luật II Newton, gia tốc của một vật:",
        options: [
          "Tỉ lệ thuận với lực tác dụng",
          "Tỉ lệ nghịch với khối lượng",
          "Cùng hướng với lực tác dụng",
          "Cả A, B, C đều đúng",
        ],
        correct: 3,
        explanation: "a = F/m, a cùng hướng với F.",
      },
      {
        text: "Một vật có khối lượng 2 kg chịu tác dụng của lực 10 N. Gia tốc của vật là?",
        options: ["5 m/s²", "0.2 m/s²", "20 m/s²", "12 m/s²"],
        correct: 0,
        explanation: "a = F/m = 10/2 = 5 m/s².",
      },
      {
        text: "Lực ma sát trượt không phụ thuộc vào yếu tố nào?",
        options: [
          "Áp lực",
          "Vật liệu bề mặt",
          "Diện tích tiếp xúc",
          "Tình trạng bề mặt",
        ],
        correct: 2,
        explanation:
          "F<sub>ms</sub> = μ.N, không phụ thuộc diện tích tiếp xúc.",
      },
      {
        text: "Một lò xo có độ cứng k = 100 N/m bị nén 5 cm. Lực đàn hồi của lò xo là?",
        options: ["5 N", "500 N", "0.5 N", "50 N"],
        correct: 0,
        explanation: "F<sub>đh</sub> = k.Δl = 100 × 0.05 = 5 N.",
      },
      {
        text: "Một vật chuyển động tròn đều. Lực hướng tâm có hướng:",
        options: [
          "Hướng vào tâm",
          "Hướng ra xa tâm",
          "Theo tiếp tuyến",
          "Cùng hướng vận tốc",
        ],
        correct: 0,
        explanation: "Lực hướng tâm luôn hướng vào tâm quỹ đạo.",
      },
      {
        text: "Hai lực cân bằng là hai lực:",
        options: [
          "Cùng phương, ngược chiều, cùng độ lớn",
          "Cùng phương, cùng chiều, cùng độ lớn",
          "Cùng điểm đặt",
          "Cùng phương, cùng chiều",
        ],
        correct: 0,
        explanation:
          "Hai lực cân bằng có cùng phương, ngược chiều, cùng độ lớn và cùng điểm đặt.",
      },
    ],
  },
  nangluong: {
    label: "💡 Năng lượng",
    level: "Lớp 10",
    time: 20,
    questions: [
      {
        text: "Công thức tính động năng của vật có khối lượng m chuyển động với vận tốc v là:",
        options: ["Wđ = mv²", "Wđ = ½ mv²", "Wđ = mgh", "Wđ = ½ kx²"],
        correct: 1,
        explanation: "Wđ = ½.m.v².",
      },
      {
        text: "Thế năng trọng trường của vật có khối lượng m ở độ cao h (gốc thế năng tại mặt đất) là:",
        options: ["Wt = mgh", "Wt = ½ mv²", "Wt = ½ kx²", "Wt = m.g.h²"],
        correct: 0,
        explanation: "Wt = m.g.h.",
      },
      {
        text: "Công của lực kéo 20 N làm vật dịch chuyển 5 m theo phương của lực là:",
        options: ["100 J", "4 J", "25 J", "0 J"],
        correct: 0,
        explanation: "A = F.s = 20 × 5 = 100 J.",
      },
      {
        text: "Một vật có khối lượng 2 kg rơi tự do từ độ cao 10 m xuống đất. Lấy g = 10 m/s², động năng của vật khi chạm đất là:",
        options: ["200 J", "100 J", "20 J", "400 J"],
        correct: 0,
        explanation: "Wđ = m.g.h = 2.10.10 = 200 J.",
      },
      {
        text: "Định luật bảo toàn cơ năng phát biểu:",
        options: [
          "Cơ năng được bảo toàn khi chỉ có trọng lực và lực đàn hồi",
          "Cơ năng luôn bảo toàn",
          "Cơ năng tăng dần",
          "Cơ năng giảm dần",
        ],
        correct: 0,
        explanation:
          "Khi chỉ có trọng lực và lực đàn hồi, cơ năng được bảo toàn.",
      },
    ],
  },
  songco: {
    label: "🌊 Sóng cơ",
    level: "Lớp 11",
    time: 20,
    questions: [
      {
        text: "Sóng dọc là sóng có phương dao động của các phần tử:",
        options: [
          "Trùng với phương truyền sóng",
          "Vuông góc với phương truyền sóng",
          "Nghiêng 45°",
          "Trùng với mặt phẳng phân cách",
        ],
        correct: 0,
        explanation: "Sóng dọc: dao động cùng phương truyền sóng.",
      },
      {
        text: "Bước sóng là quãng đường sóng truyền được trong:",
        options: [
          "Một chu kỳ",
          "Một giây",
          "Một phút",
          "Một dao động toàn phần",
        ],
        correct: 0,
        explanation: "λ = v.T.",
      },
      {
        text: "Một sóng có tần số 50 Hz, tốc độ truyền sóng 100 m/s. Bước sóng là?",
        options: ["2 m", "0.5 m", "150 m", "5000 m"],
        correct: 0,
        explanation: "λ = v/f = 100/50 = 2 m.",
      },
      {
        text: "Hiện tượng giao thoa sóng xảy ra khi hai sóng kết hợp gặp nhau. Điều kiện hai nguồn kết hợp là:",
        options: [
          "Cùng tần số, độ lệch pha không đổi",
          "Cùng biên độ",
          "Cùng pha",
          "Cùng tần số",
        ],
        correct: 0,
        explanation: "Hai nguồn kết hợp: cùng tần số và độ lệch pha không đổi.",
      },
      {
        text: "Trong sóng dừng, khoảng cách giữa hai nút liên tiếp bằng:",
        options: ["λ/2", "λ/4", "λ", "2λ"],
        correct: 0,
        explanation: "Khoảng cách giữa hai nút liên tiếp là λ/2.",
      },
    ],
  },
  songdt: {
    label: "📡 Sóng điện từ",
    level: "Lớp 11",
    time: 20,
    questions: [
      {
        text: "Sóng điện từ là:",
        options: [
          "Điện từ trường lan truyền",
          "Dao động cơ lan truyền",
          "Dòng điện xoay chiều",
          "Từ trường tĩnh",
        ],
        correct: 0,
        explanation:
          "Sóng điện từ là điện từ trường lan truyền trong không gian.",
      },
      {
        text: "Tốc độ sóng điện từ trong chân không là:",
        options: ["3.10⁸ m/s", "3.10⁵ m/s", "3.10⁶ m/s", "340 m/s"],
        correct: 0,
        explanation: "c = 3.10⁸ m/s.",
      },
      {
        text: "Sóng nào sau đây không phải là sóng điện từ?",
        options: ["Sóng âm", "Tia X", "Tia tử ngoại", "Sóng vô tuyến"],
        correct: 0,
        explanation: "Sóng âm là sóng cơ, không phải sóng điện từ.",
      },
      {
        text: "Tia hồng ngoại có bước sóng:",
        options: [
          "Lớn hơn ánh sáng đỏ",
          "Nhỏ hơn ánh sáng tím",
          "Bằng ánh sáng đỏ",
          "Bằng tia X",
        ],
        correct: 0,
        explanation: "Tia hồng ngoại có bước sóng dài hơn ánh sáng đỏ.",
      },
    ],
  },
  dientruong: {
    label: "⚡ Điện trường",
    level: "Lớp 11",
    time: 20,
    questions: [
      {
        text: "Định luật Coulomb cho biết lực tương tác giữa hai điện tích điểm:",
        options: [
          "Tỉ lệ thuận với tích độ lớn, tỉ lệ nghịch với bình phương khoảng cách",
          "Tỉ lệ nghịch với tích độ lớn, tỉ lệ thuận với bình phương khoảng cách",
          "Tỉ lệ thuận với khoảng cách",
          "Tỉ lệ nghịch với khoảng cách",
        ],
        correct: 0,
        explanation: "F = k.|q₁.q₂|/r².",
      },
      {
        text: "Cường độ điện trường tại một điểm là đại lượng:",
        options: [
          "Vectơ",
          "Vô hướng",
          "Có hướng phụ thuộc điện tích thử",
          "Cùng hướng với lực điện",
        ],
        correct: 0,
        explanation: "Cường độ điện trường là đại lượng vectơ.",
      },
      {
        text: "Một điện tích q = 2.10⁻⁶ C đặt trong điện trường E = 5000 V/m. Lực điện tác dụng lên điện tích là:",
        options: ["0.01 N", "2.5 N", "2500 N", "10⁻⁹ N"],
        correct: 0,
        explanation: "F = q.E = 2.10⁻⁶ × 5000 = 0.01 N.",
      },
      {
        text: "Đơn vị của điện thế là:",
        options: ["Vôn (V)", "Cu-lông (C)", "Fara (F)", "Niutơn (N)"],
        correct: 0,
        explanation: "Điện thế có đơn vị là Vôn.",
      },
    ],
  },
  khiliTuong: {
    label: "🎈 Khí lí tưởng",
    level: "Lớp 12",
    time: 20,
    questions: [
      {
        text: "Định luật Boyle mô tả quá trình:",
        options: ["Đẳng nhiệt", "Đẳng tích", "Đẳng áp", "Đoạn nhiệt"],
        correct: 0,
        explanation: "Boyle: p.V = const, quá trình đẳng nhiệt.",
      },
      {
        text: "Định luật Charles mô tả quá trình:",
        options: ["Đẳng áp", "Đẳng nhiệt", "Đẳng tích", "Đoạn nhiệt"],
        correct: 0,
        explanation: "Charles: V/T = const, quá trình đẳng áp.",
      },
      {
        text: "Phương trình trạng thái khí lí tưởng là:",
        options: ["pV = nRT", "pV = const", "V/T = const", "p/T = const"],
        correct: 0,
        explanation: "pV = nRT là phương trình Clapeyron.",
      },
      {
        text: "Trong quá trình đẳng tích, áp suất tỉ lệ:",
        options: [
          "Thuận với nhiệt độ tuyệt đối",
          "Nghịch với nhiệt độ tuyệt đối",
          "Không đổi",
          "Tỉ lệ với thể tích",
        ],
        correct: 0,
        explanation: "p/T = const.",
      },
    ],
  },
  vatLiHatNhan: {
    label: "☢️ Vật lí hạt nhân",
    level: "Lớp 12",
    time: 25,
    questions: [
      {
        text: "Hạt nhân được cấu tạo từ:",
        options: [
          "Proton và neutron",
          "Proton và electron",
          "Neutron và electron",
          "Proton và positron",
        ],
        correct: 0,
        explanation: "Hạt nhân gồm proton (p) và neutron (n).",
      },
      {
        text: "Độ hụt khối của hạt nhân là:",
        options: [
          "Δm = (Z.mp + N.mn) - m_hn",
          "Δm = m_hn - (Z.mp + N.mn)",
          "Δm = Z.mp - N.mn",
          "Δm = m_hn - A",
        ],
        correct: 0,
        explanation: "Δm = (Z.mp + N.mn) - m_hn.",
      },
      {
        text: "Năng lượng liên kết riêng đặc trưng cho:",
        options: [
          "Độ bền vững của hạt nhân",
          "Khối lượng hạt nhân",
          "Kích thước hạt nhân",
          "Điện tích hạt nhân",
        ],
        correct: 0,
        explanation: "Năng lượng liên kết riêng càng lớn, hạt nhân càng bền.",
      },
      {
        text: "Chu kỳ bán rã của một chất phóng xạ là thời gian để:",
        options: [
          "Một nửa số hạt nhân phân rã",
          "Tất cả hạt nhân phân rã",
          "Một nửa khối lượng biến mất",
          "Độ phóng xạ giảm một nửa",
        ],
        correct: 0,
        explanation: "T là thời gian để N = N₀/2.",
      },
      {
        text: "Tia γ là:",
        options: [
          "Bức xạ điện từ",
          "Dòng hạt α",
          "Dòng electron",
          "Dòng positron",
        ],
        correct: 0,
        explanation: "Tia γ là sóng điện từ có bước sóng cực ngắn.",
      },
    ],
  },
};

// ==================== BIẾN TOÀN CỤC ====================
let currentTopicId = Object.keys(QUESTION_BANK)[0];
let currentQuestions = [];
let userAnswers = [];
let currentIndex = 0;
let timerInterval = null;
let timeLeft = 0;
let quizActive = false;
let user = getUser();

// ==================== KHỞI TẠO ====================
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  if (loader) setTimeout(() => loader.classList.add("hidden"), 800);
  initParticles();
  updateUserDisplay();
  renderTopicSelector();
  loadTopic(currentTopicId);
  renderLeaderboard();
  renderBadgesSection();
  if (!localStorage.getItem("seenInstruction")) {
    setTimeout(() => {
      document.getElementById("instructionModal")?.classList.add("active");
      localStorage.setItem("seenInstruction", "true");
    }, 1500);
  }
});

// ==================== USER DISPLAY ====================
function updateUserDisplay() {
  user = updateStreak(user);
  saveUser(user);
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

// ==================== RENDER TOPIC ====================
function renderTopicSelector() {
  const container = document.getElementById("topicSelector");
  if (!container) return;
  container.innerHTML = Object.keys(QUESTION_BANK)
    .map((id) => {
      const topic = QUESTION_BANK[id];
      return `<button class="topic-btn ripple-btn ${id === currentTopicId ? "active" : ""}" data-topic="${id}"><i class="fa-solid fa-book-open"></i> ${topic.label}</button>`;
    })
    .join("");
  document.querySelectorAll(".topic-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (
        quizActive &&
        !confirm(
          "Bạn đang làm bài dở dang. Chuyển chủ đề sẽ mất tiến trình hiện tại?",
        )
      )
        return;
      if (timerInterval) clearInterval(timerInterval);
      quizActive = false;
      document
        .querySelectorAll(".topic-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentTopicId = btn.dataset.topic;
      loadTopic(currentTopicId);
    });
  });
}

function loadTopic(topicId) {
  const data = QUESTION_BANK[topicId];
  if (!data) return;
  currentQuestions = data.questions;
  userAnswers = new Array(currentQuestions.length).fill(null);
  currentIndex = 0;
  timeLeft = data.time * 60;
  quizActive = true;
  document.getElementById("quizTitle").innerText = data.label;
  document.getElementById("topicBadge").innerText = data.level;
  document.getElementById("totalQuestions").innerText = currentQuestions.length;
  document.getElementById("resultArea").style.display = "none";
  document.getElementById("quizPanel").style.display = "block";
  startTimer();
  renderQuestionNav();
  renderCurrentQuestion();
  setTimeout(initTiltEffect, 100);
}

function startTimer() {
  if (timerInterval) clearInterval(timerInterval);
  updateTimerDisplay();
  timerInterval = setInterval(() => {
    if (!quizActive) return;
    timeLeft--;
    updateTimerDisplay();
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      showToast("⏰ Hết giờ! Bài làm sẽ được nộp tự động.", "warning");
      submitQuiz(true);
    }
  }, 1000);
}

function updateTimerDisplay() {
  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const td = document.getElementById("timeDisplay");
  if (td) {
    td.innerText = `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
    if (timeLeft <= 60) td.classList.add("time-warning");
    else td.classList.remove("time-warning");
  }
}

function renderQuestionNav() {
  const container = document.getElementById("questionNav");
  if (!container) return;
  container.innerHTML = currentQuestions
    .map((_, idx) => {
      const isAnswered = userAnswers[idx] !== null ? "answered" : "";
      const isActive = idx === currentIndex ? "active" : "";
      return `<button class="nav-btn ripple-btn ${isAnswered} ${isActive}" data-idx="${idx}">${idx + 1}</button>`;
    })
    .join("");
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentIndex = parseInt(btn.dataset.idx);
      renderQuestionNav();
      renderCurrentQuestion();
    });
  });
}

function renderCurrentQuestion() {
  const container = document.getElementById("currentQuestion");
  if (!container) return;
  const q = currentQuestions[currentIndex];
  const selected = userAnswers[currentIndex];
  container.innerHTML = `
    <div class="question-card fade-in-up">
      <div class="question-text">Câu ${currentIndex + 1}: ${escapeHtml(q.text)}</div>
      <div class="options">
        ${q.options
          .map(
            (
              opt,
              i,
            ) => `<div class="option ${selected === i ? "selected" : ""}" data-opt="${i}">
          <input type="radio" name="q${currentIndex}" value="${i}" ${selected === i ? "checked" : ""}>
          <span>${String.fromCharCode(65 + i)}. ${escapeHtml(opt)}</span>
        </div>`,
          )
          .join("")}
      </div>
    </div>
  `;
  document.querySelectorAll(".option").forEach((opt) => {
    opt.addEventListener("click", (e) => {
      if (e.target.tagName === "INPUT") return;
      const optVal = parseInt(opt.dataset.opt);
      userAnswers[currentIndex] = optVal;
      document
        .querySelectorAll(".option")
        .forEach((o) => o.classList.remove("selected"));
      opt.classList.add("selected");
      opt.querySelector("input").checked = true;
      renderQuestionNav();
    });
  });
}

document.getElementById("prevBtn")?.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    renderQuestionNav();
    renderCurrentQuestion();
  }
});
document.getElementById("nextBtn")?.addEventListener("click", () => {
  if (currentIndex < currentQuestions.length - 1) {
    currentIndex++;
    renderQuestionNav();
    renderCurrentQuestion();
  }
});
document.getElementById("submitQuizBtn")?.addEventListener("click", () => {
  if (!quizActive) return;
  const unanswered = userAnswers.filter((a) => a === null).length;
  if (
    unanswered > 0 &&
    !confirm(
      `Bạn còn ${unanswered} câu chưa trả lời. Bạn có chắc muốn nộp bài không?`,
    )
  )
    return;
  submitQuiz(false);
});

function submitQuiz(autoSubmit = false) {
  quizActive = false;
  if (timerInterval) clearInterval(timerInterval);
  let score = 0;
  currentQuestions.forEach((q, i) => {
    if (userAnswers[i] === q.correct) score++;
  });
  const percent = Math.round((score / currentQuestions.length) * 100);
  const earnedXP = score * 10 + (percent === 100 ? 50 : 0);
  user.xp += earnedXP;
  user.quizzesCompleted += 1;
  user.avgScore = Math.round(
    (user.avgScore * (user.quizzesCompleted - 1) + percent) /
      user.quizzesCompleted,
  );
  if (!user.completedTopics.includes(currentTopicId))
    user.completedTopics.push(currentTopicId);
  updateTopicBestScore(currentTopicId, percent);
  saveUser(user);
  updateUserDisplay();
  addLeaderboardEntry({
    name: user.name,
    score: percent,
    topicId: currentTopicId,
    topicName: QUESTION_BANK[currentTopicId].label,
  });
  if (typeof checkAndAwardBadges === "function")
    checkAndAwardBadges(user, { percent: percent });
  if (percent >= 80) shootConfetti();
  showResult(score, percent, earnedXP);
}

function showResult(score, percent, earnedXP) {
  document.getElementById("quizPanel").style.display = "none";
  const resultArea = document.getElementById("resultArea");
  resultArea.style.display = "block";
  resultArea.innerHTML = `
    <div class="fade-in-up">
      <h2 class="glitch-text" data-text="Kết quả bài làm">Kết quả bài làm</h2>
      <div class="result-stats">
        <div class="result-stat"><div class="value">${score}/${currentQuestions.length}</div><p>Số câu đúng</p></div>
        <div class="result-stat"><div class="value">${percent}%</div><p>Điểm số</p></div>
        <div class="result-stat"><div class="value">+${earnedXP}</div><p>XP nhận được</p></div>
      </div>
      <div class="result-detail"><h3><i class="fa-solid fa-list-check"></i> Chi tiết từng câu</h3>
      ${currentQuestions
        .map((q, i) => {
          const isCorrect = userAnswers[i] === q.correct;
          const userAnsText =
            userAnswers[i] !== null ? q.options[userAnswers[i]] : "Chưa chọn";
          return `<div class="result-item fade-in-up" style="animation-delay: ${i * 0.05}s">
          <p><strong>Câu ${i + 1}:</strong> ${escapeHtml(q.text)}</p>
          <p>Đáp án đúng: <span class="correct-answer">${String.fromCharCode(65 + q.correct)}. ${escapeHtml(q.options[q.correct])}</span></p>
          <p>Bạn chọn: <span class="${isCorrect ? "correct-answer" : "wrong-answer"}">${String.fromCharCode(65 + (userAnswers[i] || 0))}. ${escapeHtml(userAnsText)}</span></p>
          <span class="explanation-text"><i class="fa-solid fa-lightbulb"></i> ${escapeHtml(q.explanation)}</span>
        </div>`;
        })
        .join("")}</div>
      <div class="quiz-controls">
        <button class="btn btn-secondary ripple-btn" onclick="location.href='index.html'"><i class="fa-solid fa-house"></i> Về trang chủ</button>
        <button class="btn btn-primary ripple-btn glow-on-hover" onclick="loadTopic('${currentTopicId}')"><i class="fa-solid fa-rotate-right"></i> Làm lại bài này</button>
      </div>
    </div>
  `;
  resultArea.scrollIntoView({ behavior: "smooth" });
}

function renderLeaderboard() {
  const list = document.getElementById("leaderboardList");
  if (!list) return;
  if (typeof getTodayLeaderboard === "function") {
    const data = getTodayLeaderboard(5);
    if (data.length === 0) {
      list.innerHTML =
        '<div class="leaderboard-item"><span class="leaderboard-name">Chưa có dữ liệu hôm nay. Hãy là người đầu tiên!</span></div>';
      return;
    }
    list.innerHTML = data
      .map(
        (entry, idx) =>
          `<div class="leaderboard-item fade-in-up" style="animation-delay: ${idx * 0.05}s"><span class="leaderboard-rank">#${idx + 1}</span><span class="leaderboard-name">${escapeHtml(entry.name)}</span><span class="leaderboard-score">${entry.score}%</span></div>`,
      )
      .join("");
  }
}

function renderBadgesSection() {
  const container = document.getElementById("badgesContainer");
  if (!container) return;
  if (typeof getEarnedBadges === "undefined") return;
  const earned = getEarnedBadges(user);
  const locked = getLockedBadges(user);
  document.getElementById("badgesCount").innerText = `(${earned.length})`;
  if (earned.length === 0 && locked.length === 0) {
    container.innerHTML = '<p class="text-muted">Chưa có huy hiệu nào.</p>';
    return;
  }
  let html = "";
  earned.slice(0, 4).forEach((badge) => {
    html += `<div class="badge-card-small earned" data-tooltip="${escapeHtml(badge.desc)}"><div class="badge-icon-small">${badge.icon}</div><div class="badge-name-small">${escapeHtml(badge.name)}</div></div>`;
  });
  locked.slice(0, 3).forEach((badge) => {
    html += `<div class="badge-card-small locked" data-tooltip="${escapeHtml(badge.desc)}"><div class="badge-icon-small">❓</div><div class="badge-name-small">${escapeHtml(badge.name)}</div></div>`;
  });
  container.innerHTML = html;
}

// ==================== MODAL INSTRUCTION ====================
const instructionModal = document.getElementById("instructionModal");
const closeInstructionBtn = document.getElementById("closeInstructionBtn");
const closeModalIcon = document.querySelector("#instructionModal .close-modal");
function closeInstructionModal() {
  instructionModal.classList.remove("active");
}
if (closeInstructionBtn)
  closeInstructionBtn.addEventListener("click", closeInstructionModal);
if (closeModalIcon)
  closeModalIcon.addEventListener("click", closeInstructionModal);
if (instructionModal)
  instructionModal.addEventListener("click", (e) => {
    if (e.target === instructionModal) closeInstructionModal();
  });

// ==================== THEME TOGGLE ====================
const themeToggle = document.getElementById("themeToggle");
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    themeToggle.innerText = document.body.classList.contains("light-mode")
      ? "☀️"
      : "🌙";
    localStorage.setItem(
      "theme",
      document.body.classList.contains("light-mode") ? "light" : "dark",
    );
  });
  if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light-mode");
    themeToggle.innerText = "☀️";
  }
}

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
    if (!navLinks.contains(e.target) && !menuToggle.contains(e.target))
      navLinks.classList.remove("show");
  });
}

// ==================== 3D TILT ====================
function initTiltEffect() {
  document.querySelectorAll(".tilt-card").forEach((card) => {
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

// ==================== PARTICLE BACKGROUND ====================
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
        const directionX = forceDirectionX * force * 5;
        const directionY = forceDirectionY * force * 5;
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
