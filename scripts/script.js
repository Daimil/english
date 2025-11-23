// Smooth scroll for sidebar nav links
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.getAttribute("href").substring(1);
    const target = document.getElementById(targetId);
    if (!target) return;

    window.scrollTo({
      top: target.offsetTop - 16,
      behavior: "smooth",
    });
  });
});

// Update active nav link on scroll
const partSections = Array.from(document.querySelectorAll(".part"));
const navLinks = Array.from(document.querySelectorAll(".nav-link"));

function updateActiveNav() {
  const scrollPos = window.scrollY;
  let currentPartId = null;

  for (const section of partSections) {
    const top = section.offsetTop - 120;
    if (scrollPos >= top) {
      currentPartId = section.id;
    }
  }

  if (!currentPartId) return;

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    const matches = href === `#${currentPartId}`;
    link.classList.toggle("active", matches);
  });
}

window.addEventListener("scroll", () => {
  updateActiveNav();
});

// Toggle part collapse
document.querySelectorAll(".part-toggle").forEach((btn) => {
  btn.addEventListener("click", () => {
    const part = btn.closest(".part");
    const collapsed = part.classList.toggle("collapsed");
    btn.setAttribute("aria-expanded", String(!collapsed));
    btn.textContent = collapsed ? "Expand" : "Collapse";
  });
});

// Optional: highlight active chapter on click
document.querySelectorAll(".chapter-header").forEach((btn) => {
  btn.addEventListener("click", () => {
    const chapter = btn.closest(".chapter");
    document
      .querySelectorAll(".chapter.active-chapter")
      .forEach((c) => c.classList.remove("active-chapter"));
    chapter.classList.add("active-chapter");
  });
});

// Search filter by chapter title or content
const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearch");
const chapters = Array.from(document.querySelectorAll(".chapter"));

function filterChapters(query) {
  const q = query.trim().toLowerCase();

  if (!q) {
    chapters.forEach((ch) => ch.classList.remove("hide-by-search"));
    clearSearchBtn.classList.remove("visible");
    return;
  }

  clearSearchBtn.classList.add("visible");

  chapters.forEach((ch) => {
    const title = ch.dataset.title || "";
    const text = ch.textContent || "";
    const haystack = (title + " " + text).toLowerCase();
    const match = haystack.includes(q);
    ch.classList.toggle("hide-by-search", !match);
  });
}

if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    filterChapters(e.target.value);
  });
}

if (clearSearchBtn) {
  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    filterChapters("");
    searchInput.focus();
  });
}

// Theme toggle (dark / light)
const toggleThemeBtn = document.getElementById("toggleTheme");

function setTheme(theme) {
  if (theme === "light") {
    document.body.classList.add("light");
  } else {
    document.body.classList.remove("light");
  }
  localStorage.setItem("englishBookTheme", theme);
}

function initTheme() {
  const stored = localStorage.getItem("englishBookTheme");
  if (stored === "light" || stored === "dark") {
    setTheme(stored);
  } else {
    // default: dark
    setTheme("dark");
  }
}

if (toggleThemeBtn) {
  toggleThemeBtn.addEventListener("click", () => {
    const isLight = document.body.classList.contains("light");
    setTheme(isLight ? "dark" : "light");
  });
}

initTheme();

// Initial nav highlight
updateActiveNav();

// ===============================================
// Mobile Menu Toggle (for responsive design)
// ===============================================
function initMobileMenu() {
  const sidebar = document.querySelector(".sidebar");
  if (!sidebar) return;

  // Create mobile menu toggle button if it doesn't exist
  let toggleBtn = document.querySelector(".mobile-menu-toggle");
  if (!toggleBtn && window.innerWidth < 768) {
    toggleBtn = document.createElement("button");
    toggleBtn.className = "mobile-menu-toggle";
    toggleBtn.textContent = "☰";
    toggleBtn.setAttribute("aria-label", "Toggle navigation menu");
    document.body.appendChild(toggleBtn);

    toggleBtn.addEventListener("click", () => {
      sidebar.classList.toggle("open");
      toggleBtn.setAttribute(
        "aria-expanded",
        String(sidebar.classList.contains("open"))
      );
    });
  }

  // Close sidebar when a nav link is clicked
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      sidebar.classList.remove("open");
      if (toggleBtn) {
        toggleBtn.setAttribute("aria-expanded", "false");
      }
    });
  });

  // Close sidebar on outside click
  document.addEventListener("click", (e) => {
    if (
      sidebar &&
      !sidebar.contains(e.target) &&
      toggleBtn &&
      !toggleBtn.contains(e.target)
    ) {
      sidebar.classList.remove("open");
      toggleBtn.setAttribute("aria-expanded", "false");
    }
  });
}

// Initialize on load and on window resize
window.addEventListener("load", initMobileMenu);
window.addEventListener("resize", initMobileMenu);
