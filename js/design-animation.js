// Animations for views/design.html
(() => {
  // Respect the visitor's "reduce motion" setting
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!("IntersectionObserver" in window) || !Element.prototype.animate) return;

  const ease = "cubic-bezier(0.22, 1, 0.36, 1)";
  const cards = document.querySelectorAll(".design-card");

  // Hover and keyboard focus effects
  const style = document.createElement("style");
  style.textContent = `
    .design-card { transition: translate .3s ease, box-shadow .3s ease; }
    .design-card:hover, .design-card:focus-visible {
      translate: 0 -8px;
      box-shadow: 0 18px 36px rgba(60, 20, 25, .18);
    }
    .design-card-preview { overflow: hidden; }
    .design-card-preview img { transition: scale .5s ease; }
    .design-card:hover img, .design-card:focus-visible img { scale: 1.06; }
    .design-card-info > span { display: inline-block; transition: rotate .3s ease; }
    .design-card:hover .design-card-info > span { rotate: 45deg; }
    .design-filters button { transition: scale .15s ease, background-color .25s ease; }
    .design-filters button:active { scale: .94; }
  `;
  document.head.appendChild(style);

  const rise = (element, delay = 0) => {
    element.style.opacity = "";
    element.animate(
      [
        { opacity: 0, transform: "translateY(40px) scale(0.96)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 600, delay, easing: ease, fill: "backwards" }
    );
  };

  // Cards appear one after another as you scroll to them
  const observer = new IntersectionObserver(
    (entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach((entry, index) => {
          observer.unobserve(entry.target);
          rise(entry.target, Math.min(index, 6) * 90);
        });
    },
    { threshold: 0.1 }
  );

  const watch = () => {
    cards.forEach((card) => {
      observer.unobserve(card);
      if (card.hidden) return;
      card.style.opacity = "0";
      observer.observe(card);
    });
  };
  watch();

  // Replay the animation when a category is clicked
  document.querySelectorAll(".design-filters button").forEach((button) => {
    button.addEventListener("click", watch);
  });

  // Pop-up opening animation
  const popIn = () => {
    requestAnimationFrame(() => {
      const box = document.querySelector("#projectModal .modal-content");
      box?.animate(
        [
          { opacity: 0, scale: "0.88" },
          { opacity: 1, scale: "1" },
        ],
        { duration: 350, easing: ease }
      );
    });
  };

  cards.forEach((card) => {
    card.addEventListener("click", popIn);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") popIn();
    });
  });
})();