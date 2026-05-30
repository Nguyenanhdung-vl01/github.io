// ==================== UTILS.JS - CÁC HÀM TIỆN ÍCH DÙNG CHUNG (NÂNG CẤP) ====================

/**
 * Escape HTML để chống XSS
 * @param {string} str - Chuỗi cần escape
 * @returns {string} Chuỗi đã được escape
 */
function escapeHtml(str) {
  if (str === undefined || str === null) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Hiển thị thông báo tạm thời (toast) - Nâng cấp: tự động xóa toast cũ, thêm animation
 * @param {string} message - Nội dung thông báo
 * @param {string} type - Loại thông báo: 'success', 'warning', 'error', 'info'
 * @param {number} duration - Thời gian hiển thị (ms)
 */
function showToast(message, type = "success", duration = 3000) {
  // Xóa toast cũ nếu có
  const oldToast = document.querySelector(".custom-toast");
  if (oldToast) oldToast.remove();

  const toast = document.createElement("div");
  toast.className = "custom-toast";

  const colors = {
    success: "linear-gradient(135deg, #10b981, #059669)",
    warning: "linear-gradient(135deg, #f59e0b, #d97706)",
    error: "linear-gradient(135deg, #ef4444, #dc2626)",
    info: "linear-gradient(135deg, #3b82f6, #2563eb)",
  };
  toast.style.background = colors[type] || colors.success;
  toast.textContent = message;
  document.body.appendChild(toast);

  // Force reflow để kích hoạt animation
  toast.offsetHeight;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

/**
 * Định dạng ngày giờ theo locale VI
 * @param {number|string} timestamp - Timestamp (ms) hoặc chuỗi ngày
 * @param {boolean} includeTime - Có bao gồm giờ phút không
 * @returns {string} Chuỗi ngày đã định dạng
 */
function formatDate(timestamp, includeTime = false) {
  if (!timestamp) return "Không rõ";
  const date =
    typeof timestamp === "number" ? new Date(timestamp) : new Date(timestamp);
  if (isNaN(date.getTime())) return "Không rõ";

  const options = { year: "numeric", month: "2-digit", day: "2-digit" };
  if (includeTime) {
    options.hour = "2-digit";
    options.minute = "2-digit";
  }
  return date.toLocaleDateString("vi-VN", options);
}

/**
 * Lấy dữ liệu người dùng từ localStorage, tạo mới nếu chưa có
 * @returns {object} Đối tượng user
 */
function getUser() {
  let user = localStorage.getItem("physicsUser");
  if (!user) {
    user = {
      name: "Học viên",
      xp: 0,
      quizzesCompleted: 0,
      avgScore: 0,
      streak: 0,
      lastLogin: null,
      completedTopics: [],
      badges: [],
      readKnowledgeCount: 0,
      aiQuestionsCount: 0,
      topicBestScores: {}, // lưu điểm cao nhất theo từng chủ đề
    };
    localStorage.setItem("physicsUser", JSON.stringify(user));
    return user;
  }
  return JSON.parse(user);
}

/**
 * Lưu đối tượng user vào localStorage
 * @param {object} user
 */
function saveUser(user) {
  localStorage.setItem("physicsUser", JSON.stringify(user));
}

/**
 * Cập nhật streak dựa trên ngày đăng nhập
 * @param {object} user
 * @returns {object} User đã cập nhật streak
 */
function updateStreak(user) {
  const today = new Date().toDateString();
  if (user.lastLogin !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const isConsecutive = user.lastLogin === yesterday.toDateString();
    user.streak = isConsecutive ? (user.streak || 0) + 1 : 1;
    user.lastLogin = today;
    saveUser(user);
  }
  return user;
}

/**
 * Hiển thị confetti ngắn (3 giây)
 */
function shootConfetti() {
  const canvas = document.getElementById("confettiCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  let particles = [];
  const colors = [
    "#6366f1",
    "#14b8a6",
    "#f59e0b",
    "#ef4444",
    "#10b981",
    "#ec4899",
  ];
  for (let i = 0; i < 200; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      size: Math.random() * 8 + 3,
      speedY: Math.random() * 8 + 5,
      speedX: (Math.random() - 0.5) * 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 10,
    });
  }

  let animationId = null;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let anyAlive = false;
    for (let p of particles) {
      p.y += p.speedY;
      p.x += p.speedX;
      p.rotation += p.rotationSpeed;
      if (p.y < canvas.height) anyAlive = true;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size / 2);
      ctx.restore();
    }
    if (anyAlive) animationId = requestAnimationFrame(draw);
    else cancelAnimationFrame(animationId);
  }
  draw();
  setTimeout(() => {
    if (animationId) cancelAnimationFrame(animationId);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }, 3000);
}

/**
 * Lấy tham số URL
 * @param {string} param
 * @returns {string|null}
 */
function getUrlParam(param) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(param);
}

/**
 * Lưu điểm cao nhất cho một chủ đề (dùng trong bài tập)
 * @param {string} topicId
 * @param {number} percent
 */
function updateTopicBestScore(topicId, percent) {
  let user = getUser();
  if (!user.topicBestScores) user.topicBestScores = {};
  if (
    !user.topicBestScores[topicId] ||
    percent > user.topicBestScores[topicId]
  ) {
    user.topicBestScores[topicId] = percent;
    saveUser(user);
    // Kiểm tra lại huy hiệu (ví dụ Bậc thầy chủ đề)
    if (typeof checkAndAwardBadges === "function") {
      checkAndAwardBadges(user);
    }
  }
}

// Export nếu dùng module (không bắt buộc)
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    escapeHtml,
    showToast,
    formatDate,
    getUser,
    saveUser,
    updateStreak,
    shootConfetti,
    getUrlParam,
    updateTopicBestScore,
  };
}
