// ===============================
// MOBILE MENU TOGGLE
// ===============================

const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");

if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
        siteNav.classList.toggle("open");

        const isOpen = siteNav.classList.contains("open");
        menuToggle.setAttribute("aria-expanded", isOpen);
    });
}

// ===============================
// THEME TOGGLE (LIGHT / DARK)
// ===============================

const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;

// Load saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme) {
    root.setAttribute("data-theme", savedTheme);
}

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const currentTheme = root.getAttribute("data-theme");

        if (currentTheme === "light") {
            root.removeAttribute("data-theme");
            localStorage.setItem("theme", "dark");
        } else {
            root.setAttribute("data-theme", "light");
            localStorage.setItem("theme", "light");
        }
    });
}

// ===============================
// SET FOOTER YEAR
// ===============================

const yearEl = document.getElementById("year");

if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}