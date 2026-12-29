document.addEventListener("DOMContentLoaded", () => {
    if (!window.AOS) return;
    const configured = new Set();

    // Shared helper so all reveal targets get consistent motion settings.
    const applyReveal = (element, animation, delay) => {
        if (!element.hasAttribute("data-aos")) {
            element.setAttribute("data-aos", animation);
        }
        element.setAttribute("data-aos-duration", "750");
        element.setAttribute("data-aos-delay", String(delay));
        element.setAttribute("data-aos-easing", "ease-out-cubic");
        element.setAttribute("data-aos-once", "true");
        configured.add(element);
    };

    // Prioritize hero-like containers with a distinct entrance animation.
    const heroBlocks = document.querySelectorAll("main > header, .hero, .cv-header");
    heroBlocks.forEach((hero, index) => {
        applyReveal(hero, "fade-down", Math.min(index * 80, 180));
    });

    const sections = document.querySelectorAll("section");

    sections.forEach((section, index) => {
        if (configured.has(section)) {
            return;
        }
        // Default reveal for all regular sections.
        applyReveal(section, "fade-up", Math.min(index * 60, 300));
    });

    if (window.AOS) {
        window.AOS.init({
            once: true,
            offset: 60,
            duration: 700,
            easing: "ease-out-cubic",
        });
    }
});
