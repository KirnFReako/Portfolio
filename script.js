// Minimal enhancements only:
// - Respect reduced motion
// - Update footer year
// - Optional: add smooth scrolling via JS for older browsers

(function () {
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // If reduced motion is requested, disable CSS smooth scrolling.
    if (prefersReducedMotion) {
        document.documentElement.style.scrollBehavior = "auto";
    }

    // Optional smooth-scroll fallback (works even if CSS is overridden)
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
        a.addEventListener("click", (e) => {
            const id = a.getAttribute("href");
            if (!id || id === "#") return;

            const target = document.querySelector(id);
            if (!target) return;

            e.preventDefault();
            target.scrollIntoView({
                behavior: prefersReducedMotion ? "auto" : "smooth",
                block: "start",
            });
        });
    });
})();