// Smooth scroll for lesson nav links
const navLinks = Array.from(document.querySelectorAll(".lesson-nav-link"));

navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.getAttribute("href").substring(1);
    const section = document.getElementById(targetId);
    if (!section) return;

    const offset = 16;
    const top = section.getBoundingClientRect().top + window.scrollY - offset;

    window.scrollTo({
      top,
      behavior: "smooth",
    });
  });
});

// Highlight active section in sidebar based on scroll
const sections = Array.from(document.querySelectorAll(".lesson-section"));

function updateActiveNavOnScroll() {
  const scrollPosition = window.scrollY;
  let currentId = null;

  for (const section of sections) {
    const offsetTop = section.offsetTop - 140;
    if (scrollPosition >= offsetTop) {
      currentId = section.id;
    }
  }

  if (!currentId) return;

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    const isActive = href === `#${currentId}`;
    link.classList.toggle("active", isActive);
  });
}

window.addEventListener("scroll", updateActiveNavOnScroll);
updateActiveNavOnScroll();

// Show / hide answers for exercises
const answerButtons = Array.from(document.querySelectorAll(".show-answer"));

answerButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const answerId = btn.getAttribute("data-answer-id");
    if (!answerId) return;
    const answer = document.getElementById(answerId);
    if (!answer) return;

    const isVisible = answer.style.display === "block";
    answer.style.display = isVisible ? "none" : "block";
    btn.textContent = isVisible ? "Show Answer" : "Hide Answer";
  });
});

// ===============================================
// Mobile Menu Toggle (for responsive design)
// ===============================================
function initMobileLessonMenu() {
  const sidebar = document.querySelector(".lesson-sidebar");
  if (!sidebar) return;

  // Create mobile menu toggle button if it doesn't exist
  let toggleBtn = document.querySelector(".mobile-lesson-toggle");
  if (!toggleBtn && window.innerWidth < 768) {
    toggleBtn = document.createElement("button");
    toggleBtn.className = "mobile-lesson-toggle";
    toggleBtn.textContent = "☰";
    toggleBtn.setAttribute("aria-label", "Toggle lesson navigation");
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
  document.querySelectorAll(".lesson-nav-link").forEach((link) => {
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
window.addEventListener("load", initMobileLessonMenu);
window.addEventListener("resize", initMobileLessonMenu);
