// ==================== LEADERBOARD-HELPER.JS (NÂNG CẤP) ====================
// Phụ thuộc: utils.js (cung cấp escapeHtml, showToast, formatDate)

const LEADERBOARD_KEY = "leaderboard";
const MAX_LEADERBOARD_ENTRIES = 50; // Lưu tối đa 50 điểm

/**
 * Lấy toàn bộ bảng xếp hạng
 * @returns {Array}
 */
function getLeaderboard() {
  try {
    const data = localStorage.getItem(LEADERBOARD_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error("Lỗi đọc leaderboard:", e);
    return [];
  }
}

/**
 * Lưu bảng xếp hạng
 * @param {Array} leaderboard
 */
function saveLeaderboard(leaderboard) {
  try {
    if (leaderboard.length > MAX_LEADERBOARD_ENTRIES) {
      leaderboard = leaderboard.slice(0, MAX_LEADERBOARD_ENTRIES);
    }
    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(leaderboard));
  } catch (e) {
    console.error("Lỗi lưu leaderboard:", e);
    if (typeof showToast === "function")
      showToast("Lỗi lưu bảng xếp hạng", "error");
  }
}

/**
 * Thêm một kết quả mới vào bảng xếp hạng
 * @param {Object} entry - { name, score, topicId, topicName, timestamp? }
 * @returns {boolean} true nếu thêm thành công
 */
function addLeaderboardEntry(entry) {
  if (
    !entry ||
    typeof entry.score !== "number" ||
    entry.score < 0 ||
    entry.score > 100
  ) {
    if (typeof showToast === "function")
      showToast("Điểm số không hợp lệ", "error");
    return false;
  }
  if (!entry.name || entry.name.trim() === "") {
    entry.name = "Học viên";
  }

  const leaderboard = getLeaderboard();
  const newEntry = {
    name: entry.name.trim(),
    score: entry.score,
    topicId: entry.topicId || "",
    topicName: entry.topicName || "",
    timestamp: entry.timestamp || Date.now(),
  };
  leaderboard.push(newEntry);
  // Sắp xếp: điểm cao nhất, nếu bằng thì mới hơn lên trước
  leaderboard.sort((a, b) => {
    if (a.score !== b.score) return b.score - a.score;
    return b.timestamp - a.timestamp;
  });
  saveLeaderboard(leaderboard);
  return true;
}

/**
 * Lấy bảng xếp hạng toàn thời gian (top N)
 * @param {number} limit
 * @returns {Array}
 */
function getAllTimeLeaderboard(limit = 10) {
  return getLeaderboard().slice(0, limit);
}

/**
 * Lấy bảng xếp hạng hôm nay (từ 00:00:00 đến 23:59:59)
 * @param {number} limit
 * @returns {Array}
 */
function getTodayLeaderboard(limit = 10) {
  const now = new Date();
  const todayStart = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
  ).getTime();
  const todayEnd = todayStart + 24 * 60 * 60 * 1000 - 1;
  const all = getLeaderboard();
  const todayEntries = all.filter(
    (entry) => entry.timestamp >= todayStart && entry.timestamp <= todayEnd,
  );
  return todayEntries.slice(0, limit);
}

/**
 * Lấy bảng xếp hạng trong khoảng thời gian (từ timestampStart đến timestampEnd)
 * @param {number} start - timestamp bắt đầu
 * @param {number} end - timestamp kết thúc
 * @param {number} limit
 * @returns {Array}
 */
function getLeaderboardByDateRange(start, end, limit = 10) {
  const all = getLeaderboard();
  const filtered = all.filter(
    (entry) => entry.timestamp >= start && entry.timestamp <= end,
  );
  return filtered.slice(0, limit);
}

/**
 * Lấy bảng xếp hạng theo chủ đề
 * @param {string} topicId
 * @param {number} limit
 * @returns {Array}
 */
function getTopicLeaderboard(topicId, limit = 10) {
  const all = getLeaderboard();
  const topicEntries = all.filter((entry) => entry.topicId === topicId);
  return topicEntries.slice(0, limit);
}

/**
 * Xóa toàn bộ bảng xếp hạng
 */
function clearLeaderboard() {
  localStorage.removeItem(LEADERBOARD_KEY);
  if (typeof showToast === "function")
    showToast("Đã xóa bảng xếp hạng", "info");
}

/**
 * Xóa các entry cũ hơn số ngày quy định
 * @param {number} days - số ngày giữ lại
 */
function cleanOldLeaderboardEntries(days = 30) {
  const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
  const leaderboard = getLeaderboard();
  const filtered = leaderboard.filter((entry) => entry.timestamp >= cutoff);
  if (filtered.length !== leaderboard.length) {
    saveLeaderboard(filtered);
    if (typeof showToast === "function")
      showToast(`Đã xóa các entry cũ hơn ${days} ngày`, "info");
  }
}

/**
 * Render bảng xếp hạng vào container
 * @param {string} elementId - ID của phần tử chứa bảng
 * @param {string} type - 'all', 'today', 'topic', 'range'
 * @param {Object} options - { topicId, start, end, limit }
 */
function renderLeaderboard(elementId, type = "all", options = {}) {
  const container = document.getElementById(elementId);
  if (!container) return;

  let data = [];
  const limit = options.limit || 10;

  switch (type) {
    case "all":
      data = getAllTimeLeaderboard(limit);
      break;
    case "today":
      data = getTodayLeaderboard(limit);
      break;
    case "topic":
      if (options.topicId) data = getTopicLeaderboard(options.topicId, limit);
      break;
    case "range":
      if (options.start && options.end)
        data = getLeaderboardByDateRange(options.start, options.end, limit);
      break;
    default:
      return;
  }

  if (!data.length) {
    container.innerHTML =
      '<div class="leaderboard-item">Chưa có dữ liệu. Hãy làm bài để lên bảng!</div>';
    return;
  }

  const html = data
    .map((entry, index) => {
      const rank = index + 1;
      let rankClass = "";
      if (rank === 1) rankClass = "gold";
      else if (rank === 2) rankClass = "silver";
      else if (rank === 3) rankClass = "bronze";

      let timeStr = "";
      if (type === "today" || type === "all" || type === "range") {
        const timeTitle =
          typeof formatDate === "function"
            ? formatDate(entry.timestamp, true)
            : "";
        const timeDisplay =
          typeof formatDate === "function" ? formatDate(entry.timestamp) : "";
        timeStr = `<span class="leaderboard-time" title="${escapeHtml(timeTitle)}">${escapeHtml(timeDisplay)}</span>`;
      }

      const topicDisplay =
        type === "topic" && entry.topicName
          ? `<div class="leaderboard-topic">${escapeHtml(entry.topicName)}</div>`
          : "";

      return `
            <div class="leaderboard-item ${rankClass}">
                <div class="leaderboard-rank">${rank}</div>
                <div class="leaderboard-name">${escapeHtml(entry.name)}</div>
                <div class="leaderboard-score">${entry.score}%</div>
                ${timeStr}
                ${topicDisplay}
            </div>
        `;
    })
    .join("");

  container.innerHTML = html;
}

/**
 * Khởi tạo bảng xếp hạng với refresh button
 * @param {string} elementId
 * @param {string} type
 * @param {Object} options
 */
function initLeaderboard(elementId, type = "all", options = {}) {
  renderLeaderboard(elementId, type, options);
  const refreshBtn = document.getElementById("refreshLeaderboard");
  if (refreshBtn) {
    // Loại bỏ event cũ để tránh trùng lặp
    const newBtn = refreshBtn.cloneNode(true);
    refreshBtn.parentNode.replaceChild(newBtn, refreshBtn);
    newBtn.addEventListener("click", () => {
      renderLeaderboard(elementId, type, options);
      if (typeof showToast === "function")
        showToast("Đã làm mới bảng xếp hạng", "success");
    });
  }
}

// Tự động dọn dẹp entry cũ khi load (giữ 30 ngày)
if (typeof window !== "undefined") {
  window.addEventListener("load", () => {
    cleanOldLeaderboardEntries(30);
  });
}
