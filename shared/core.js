/* =========================================================
   HỌC LIỆU TOÁN TƯƠNG TÁC - CORE SCRIPT (v1.2 FINAL)
   ========================================================= */

window.HLTT = (function () {
  const KEY_THEME = "hltt_theme";
  const KEY_PROJECTOR = "hltt_projector";

  const AUTHOR = {
    name: "Cô Nguyễn Thị Bích Ngọc",
    role: "Giáo viên Toán • Trường THPT Nguyễn Du, Sơn La",
    brand: "Cô Ngọc Toán – Trường THPT Nguyễn Du",
    year: new Date().getFullYear(),
    formUrl: "",
    channelUrl: ""
  };

  const TOPICS = {
    DS: "Số học & Đại số",
    GT: "Giải tích",
    HH: "Hình học (2D/3D)",
    XS: "Xác suất & Thống kê",
    SH: "Số học (HSG)",
    TH: "Tổ hợp (HSG)",
    BDT: "Bất đẳng thức & PTH"
  };

  const TYPES = {
    MP:   { label: "Mô phỏng khám phá",  cls: "badge-mp" },
    LT:   { label: "Luyện tập từng bước", cls: "badge-lt" },
    DSAI: { label: "Chống bẫy Đúng/Sai",  cls: "badge-dsai" },
    HSG:  { label: "Bồi dưỡng HSG",       cls: "badge-hsg" },
    VMO:  { label: "Chuyên sâu VMO",      cls: "badge-vmo" }
  };

  function normalizeVN(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .trim();
  }

  function formatGrade(grade) {
    return String(grade).toUpperCase() === "VMO" ? "Đội tuyển VMO" : `Lớp ${grade}`;
  }

  function applySavedPreferences() {
    const theme = localStorage.getItem(KEY_THEME) || "light";
    const projector = localStorage.getItem(KEY_PROJECTOR) === "true";
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.setAttribute("data-projector", String(projector));
    updateToggleButtons(theme, projector);
  }

  function updateToggleButtons(theme, projector) {
    const btnTheme = document.getElementById("btn-theme");
    const btnProj = document.getElementById("btn-projector");
    if (btnTheme) btnTheme.textContent = theme === "dark" ? "☀️ Nền sáng" : "🌙 Nền tối";
    if (btnProj) {
      btnProj.classList.toggle("active", projector);
      btnProj.textContent = projector ? "📽️ Máy chiếu: BẬT" : "📽️ Máy chiếu";
    }
  }

  function toggleTheme() {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    localStorage.setItem(KEY_THEME, next);
    applySavedPreferences();
  }

  function toggleProjector() {
    const next = document.documentElement.getAttribute("data-projector") !== "true";
    localStorage.setItem(KEY_PROJECTOR, String(next));
    applySavedPreferences();
  }

  function bindGlobalControls() {
    const btnTheme = document.getElementById("btn-theme");
    const btnProj = document.getElementById("btn-projector");
    if (btnTheme) btnTheme.addEventListener("click", toggleTheme);
    if (btnProj) btnProj.addEventListener("click", toggleProjector);
  }

  function initLessonHeader(lessonTitle, backUrl = "../../index.html") {
    const nav = document.createElement("header");
    nav.className = "hltt-navbar";
    nav.innerHTML = `
      <div class="hltt-brand">
        <a href="${backUrl}" class="btn">← Trang chủ</a>
        <div><h1>${lessonTitle}</h1></div>
      </div>
      <div class="hltt-tools">
        <button id="btn-projector" class="btn" type="button">📽️ Máy chiếu</button>
        <button id="btn-theme" class="btn" type="button">🌙 Nền tối</button>
      </div>
    `;
    document.body.prepend(nav);
    bindGlobalControls();
    applySavedPreferences();
  }

  function setupThreeTierHint(buttonId, hintBoxId, levels) {
    const btn = document.getElementById(buttonId);
    const box = document.getElementById(hintBoxId);
    if (!btn || !box || !Array.isArray(levels)) return;

    let step = 0;
    btn.addEventListener("click", () => {
      if (step < levels.length) {
        step++;
        box.classList.add("visible");
        box.innerHTML = levels
          .slice(0, step)
          .map((txt, idx) => `<p style="margin-bottom:0.35rem;"><strong>Gợi ý ${idx + 1}:</strong> ${txt}</p>`)
          .join("");
        btn.textContent = step < levels.length ? `💡 Gợi ý tiếp (${step}/${levels.length})` : "✅ Đã hiện đủ gợi ý";
      }
    });
  }

  function renderFooter() {
    if (document.querySelector(".hltt-footer")) return;
    const links = [];
    if (AUTHOR.formUrl) links.push(`<a href="${AUTHOR.formUrl}" target="_blank" rel="noopener">📩 Gửi đề bài cần mô phỏng</a>`);
    if (AUTHOR.channelUrl) links.push(`<a href="${AUTHOR.channelUrl}" target="_blank" rel="noopener">🎬 Kênh video bài giảng</a>`);

    const footer = document.createElement("footer");
    footer.className = "hltt-footer";
    footer.innerHTML = `
      <div><strong>${AUTHOR.brand}</strong> — Học liệu Toán Tương tác</div>
      <div>Biên soạn &amp; phát triển: <strong>${AUTHOR.name}</strong> (${AUTHOR.role}) • © ${AUTHOR.year}</div>
      ${links.length ? `<div class="hltt-footer-links">${links.join("")}</div>` : ""}
    `;
    document.body.appendChild(footer);
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindGlobalControls();
    applySavedPreferences();
    renderFooter();
  });

  return { TOPICS, TYPES, normalizeVN, formatGrade, initLessonHeader, setupThreeTierHint };
})();
