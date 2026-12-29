// Smooth page fade and scroll-in animations
document.addEventListener("DOMContentLoaded", () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window) || !document.body.animate) return;

    const ease = "cubic-bezier(.22, 1, .36, 1)";
    const items = document.querySelectorAll(
        ".hero-left, .hero-center, .hero-right, .hero-content, .intro, .section-heading, .design-intro, " +
        ".about-visual, .about-text, .about > *, .skill-card, .project-card, .design-card, .card, .tour-card, .contact-box"
    );

    const observer = new IntersectionObserver(entries => {
        entries.filter(e => e.isIntersecting).forEach((entry, i) => {
            const el = entry.target;
            el.style.opacity = "";
            el.animate(
                [{ opacity: 0, transform: "translateY(30px)" }, { opacity: 1, transform: "translateY(0)" }],
                { duration: 800, delay: Math.min(i, 5) * 100, easing: ease, fill: "backwards" }
            );
            observer.unobserve(el);
        });
    }, { threshold: 0.1 });

    items.forEach(el => { el.style.opacity = "0"; observer.observe(el); });
});

// Page links: fade out before leaving, only where the browser cannot animate it itself
document.addEventListener("click", event => {
    if ("PageRevealEvent" in window || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const link = event.target.closest("a[href]");
    if (!link || event.defaultPrevented || event.button !== 0 || link.target === "_blank" ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const url = new URL(link.href);
    if (url.protocol !== location.protocol || url.host !== location.host || url.pathname === location.pathname) return;
    event.preventDefault();
    document.body.classList.add("page-leaving");
    setTimeout(() => location.assign(url.href), 220);
});

// Coming back with the Back button must not leave the page faded out
window.addEventListener("pageshow", () => document.body.classList.remove("page-leaving"));
