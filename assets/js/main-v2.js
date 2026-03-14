document.addEventListener("DOMContentLoaded", () => {
    const root = document.documentElement;
    const body = document.body;

    const themeToggle = document.getElementById("themeToggle");
    const menuToggle = document.getElementById("menuToggle");
    const siteNav = document.getElementById("siteNav");
    const yearEl = document.getElementById("year");

    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        root.setAttribute("data-theme", "dark");
    } else {
        root.setAttribute("data-theme", "light");
    }

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const currentTheme = root.getAttribute("data-theme");
            const nextTheme = currentTheme === "dark" ? "light" : "dark";
            root.setAttribute("data-theme", nextTheme);
            localStorage.setItem("theme", nextTheme);
        });
    }

    function closeMobileNav() {
        if (siteNav && menuToggle) {
            siteNav.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            body.classList.remove("nav-open");
        }
    }

    function openMobileNav() {
        if (siteNav && menuToggle) {
            siteNav.classList.add("open");
            menuToggle.setAttribute("aria-expanded", "true");
            body.classList.add("nav-open");
        }
    }

    function toggleMobileNav(event) {
        if (event) {
            event.preventDefault();
            event.stopPropagation();
        }

        if (!siteNav || !menuToggle) return;

        if (siteNav.classList.contains("open")) {
            closeMobileNav();
        } else {
            openMobileNav();
        }
    }

    if (menuToggle && siteNav) {
        menuToggle.addEventListener("click", toggleMobileNav);
        menuToggle.addEventListener("touchstart", toggleMobileNav, { passive: false });

        const navLinks = siteNav.querySelectorAll("a");
        navLinks.forEach((link) => {
            link.addEventListener("click", () => {
                closeMobileNav();
            });
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 768) {
                closeMobileNav();
            }
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                closeMobileNav();
            }
        });

        document.addEventListener("click", (event) => {
            const clickedInsideNav = siteNav.contains(event.target);
            const clickedMenuButton = menuToggle.contains(event.target);

            if (!clickedInsideNav && !clickedMenuButton && siteNav.classList.contains("open")) {
                closeMobileNav();
            }
        });
    }
});