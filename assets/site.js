/* PlainKit shared utilities */
(function () {
  "use strict";

  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-site-nav]");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  let toastTimer = null;
  function showToast(message) {
    let el = document.getElementById("pk-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "pk-toast";
      el.className = "toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("is-visible");
    }, 2200);
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatMoney(amount, currency) {
    const code = currency || "USD";
    const num = Number.isFinite(amount) ? amount : 0;
    try {
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: code,
        maximumFractionDigits: Math.abs(num) >= 1000 && code === "PKR" ? 0 : 2,
      }).format(num);
    } catch (e) {
      return code + " " + num.toFixed(2);
    }
  }

  function formatBytes(bytes) {
    if (!bytes || bytes <= 0) return "0 B";
    const units = ["B", "KB", "MB", "GB"];
    const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
    const val = bytes / Math.pow(1024, i);
    return (val >= 10 || i === 0 ? val.toFixed(0) : val.toFixed(1)) + " " + units[i];
  }

  function downloadCsv(filename, rows) {
    const csv = rows
      .map(function (row) {
        return row
          .map(function (cell) {
            const text = String(cell == null ? "" : cell);
            return '"' + text.replace(/"/g, '""') + '"';
          })
          .join(",");
      })
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("Downloaded " + filename);
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(label || "Copied to clipboard");
    } catch (e) {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      document.body.removeChild(area);
      showToast(label || "Copied to clipboard");
    }
  }

  // Homepage live search and category filter
  const searchInput = document.getElementById("tool-search");
  const filterButtons = document.querySelectorAll("[data-filter]");
  const toolCards = document.querySelectorAll("[data-tool-card]");
  const countEl = document.getElementById("tool-count");
  const emptyEl = document.getElementById("tools-empty");

  if (toolCards.length > 0 && (searchInput || filterButtons.length > 0)) {
    let activeCategory = "all";

    function applyFilters() {
      const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
      let shown = 0;

      toolCards.forEach(function (card) {
        const cat = card.getAttribute("data-category") || "";
        const text = (card.textContent + " " + (card.getAttribute("data-keywords") || "")).toLowerCase();
        const catMatch = activeCategory === "all" || cat === activeCategory;
        const queryMatch = !query || text.indexOf(query) !== -1;
        const visible = catMatch && queryMatch;
        card.style.display = visible ? "" : "none";
        if (visible) shown++;
      });

      if (countEl) {
        countEl.textContent = shown + (shown === 1 ? " tool" : " tools");
      }
      if (emptyEl) {
        emptyEl.hidden = shown > 0;
      }
    }

    if (searchInput) {
      searchInput.addEventListener("input", applyFilters);
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeCategory = btn.getAttribute("data-filter") || "all";
        filterButtons.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        applyFilters();
      });
    });

    applyFilters();
  }

  // Keep footer copyright year fresh
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  window.PlainKit = {
    showToast: showToast,
    escapeHtml: escapeHtml,
    formatMoney: formatMoney,
    formatBytes: formatBytes,
    downloadCsv: downloadCsv,
    copyText: copyText,
  };
})();
