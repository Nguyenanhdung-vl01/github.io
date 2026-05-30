// ==================== BADGES.JS - HỆ THỐNG THÀNH TÍCH (NÂNG CẤP) ====================
// Phụ thuộc: utils.js (cung cấp getUser, saveUser, showToast, escapeHtml)

const BADGES_DB = {
  FIRST_QUIZ: {
    id: "first_quiz",
    name: "Người mới bắt đầu",
    desc: "Hoàn thành bài tập đầu tiên",
    icon: "🎉",
    condition: (user, quizResult) => user.quizzesCompleted === 1,
    requireQuizResult: false,
  },
  PERFECT_SCORE: {
    id: "perfect_score",
    name: "Siêu nhân Vật lý",
    desc: "Đạt điểm 10 tuyệt đối trong một bài kiểm tra",
    icon: "💯",
    condition: (user, quizResult) => quizResult && quizResult.percent === 100,
    requireQuizResult: true,
  },
  STREAK_3: {
    id: "streak_3",
    name: "Nỗ lực",
    desc: "Duy trì chuỗi học tập 3 ngày",
    icon: "🌟",
    condition: (user) => user.streak >= 3,
    requireQuizResult: false,
  },
  STREAK_7: {
    id: "streak_7",
    name: "Chăm chỉ",
    desc: "Duy trì chuỗi học tập 7 ngày",
    icon: "🔥",
    condition: (user) => user.streak >= 7,
    requireQuizResult: false,
  },
  STREAK_30: {
    id: "streak_30",
    name: "Kiên trì",
    desc: "Duy trì chuỗi học tập 30 ngày",
    icon: "🏅",
    condition: (user) => user.streak >= 30,
    requireQuizResult: false,
  },
  TOPIC_MASTER: {
    id: "topic_master",
    name: "Bậc thầy chủ đề",
    desc: "Hoàn thành xuất sắc 3 chủ đề bất kỳ (điểm ≥ 80%)",
    icon: "🏆",
    condition: (user) => {
      if (!user.topicBestScores) return false;
      const excellentTopics = Object.values(user.topicBestScores).filter(
        (score) => score >= 80,
      ).length;
      return excellentTopics >= 3;
    },
    requireQuizResult: false,
  },
  KNOWLEDGE_SEEKER: {
    id: "knowledge_seeker",
    name: "Người yêu tri thức",
    desc: "Đã đọc 10 bài học trong thư viện kiến thức",
    icon: "📚",
    condition: (user) => (user.readKnowledgeCount || 0) >= 10,
    requireQuizResult: false,
  },
  HELPER: {
    id: "helper",
    name: "Trợ lý tập sự",
    desc: "Đã hỏi AI 5 câu hỏi",
    icon: "🤖",
    condition: (user) => (user.aiQuestionsCount || 0) >= 5,
    requireQuizResult: false,
  },
};

/**
 * Kiểm tra và trao thưởng huy hiệu mới
 * @param {object} user - Đối tượng người dùng hiện tại
 * @param {object} quizResult - Kết quả bài tập (nếu có)
 * @returns {array} Danh sách huy hiệu mới được trao
 */
function checkAndAwardBadges(user, quizResult = null) {
  if (!user.badges) user.badges = [];
  const newBadges = [];

  for (const [key, badge] of Object.entries(BADGES_DB)) {
    // Bỏ qua nếu đã có huy hiệu
    if (user.badges.includes(badge.id)) continue;

    let conditionMet = false;
    // Nếu huy hiệu yêu cầu quizResult nhưng không có, thì bỏ qua
    if (badge.requireQuizResult && !quizResult) {
      continue;
    }

    // Gọi hàm điều kiện với đúng số tham số
    if (badge.condition.length === 1) {
      conditionMet = badge.condition(user);
    } else if (badge.condition.length === 2 && quizResult) {
      conditionMet = badge.condition(user, quizResult);
    }

    if (conditionMet) {
      user.badges.push(badge.id);
      newBadges.push(badge);
    }
  }

  if (newBadges.length > 0) {
    saveUser(user);
    // Hiển thị thông báo từng huy hiệu một (cách nhau 0.5s)
    newBadges.forEach((badge, index) => {
      setTimeout(() => {
        if (typeof showToast === "function") {
          showToast(`${badge.icon} ${badge.name}: ${badge.desc}`, "success");
        } else {
          alert(`${badge.icon} ${badge.name}: ${badge.desc}`);
        }
      }, index * 500);
    });
  }
  return newBadges;
}

/**
 * Lấy danh sách huy hiệu đã đạt được (kèm thông tin đầy đủ)
 * @param {object} user
 * @returns {array}
 */
function getEarnedBadges(user) {
  if (!user.badges) return [];
  return user.badges.map((id) => BADGES_DB[id]).filter((b) => b);
}

/**
 * Lấy danh sách huy hiệu chưa đạt được
 * @param {object} user
 * @returns {array}
 */
function getLockedBadges(user) {
  const earnedIds = new Set(user.badges || []);
  return Object.values(BADGES_DB).filter((badge) => !earnedIds.has(badge.id));
}

/**
 * Render danh sách huy hiệu ra HTML
 * @param {string} containerId - ID của phần tử chứa
 * @param {object} user
 */
function renderBadges(containerId, user) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const earned = getEarnedBadges(user);
  const locked = getLockedBadges(user);

  if (earned.length === 0 && locked.length === 0) {
    container.innerHTML =
      '<p class="text-muted">Chưa có huy hiệu nào. Hãy hoàn thành thử thách để nhận!</p>';
    return;
  }

  let html = '<div class="badges-grid">';
  // Hiển thị huy hiệu đã đạt
  earned.forEach((badge) => {
    html += `
            <div class="badge-card earned" data-tooltip="${escapeHtml(badge.desc)}">
                <div class="badge-icon">${badge.icon}</div>
                <div class="badge-name">${escapeHtml(badge.name)}</div>
                <div class="badge-status">✅ Đã đạt</div>
            </div>
        `;
  });
  // Hiển thị huy hiệu chưa đạt
  locked.forEach((badge) => {
    html += `
            <div class="badge-card locked" data-tooltip="${escapeHtml(badge.desc)}">
                <div class="badge-icon">❓</div>
                <div class="badge-name">${escapeHtml(badge.name)}</div>
                <div class="badge-status">🔒 Chưa đạt</div>
            </div>
        `;
  });
  html += "</div>";
  container.innerHTML = html;
}
