(() => {
  "use strict";

  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));

  function activate(index, moveFocus = false) {
    tabs.forEach((tab, i) => {
      const selected = i === index;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[i].hidden = !selected;
    });
    if (moveFocus) tabs[index].focus();
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activate(index));
    tab.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === "Home" ? 0
        : event.key === "End" ? tabs.length - 1
        : (index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
      activate(next, true);
    });
  });

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const revealItems = [...document.querySelectorAll("[data-reveal]")];
  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -7% 0px" });
    revealItems.forEach((item) => observer.observe(item));
  }

  const noteEyes = [...document.querySelectorAll(".note-eye i")];
  if (noteEyes.length && !reduceMotion.matches) {
    let frame = 0;
    let pointer = null;
    const paint = () => {
      frame = 0;
      if (!pointer) return;
      const note = document.querySelector(".note-eye");
      if (!note) return;
      const rect = note.getBoundingClientRect();
      const x = Math.max(-2, Math.min(2, (pointer.x - (rect.left + rect.width / 2)) / 40));
      const y = Math.max(-1.5, Math.min(1.5, (pointer.y - (rect.top + rect.height / 2)) / 40));
      noteEyes.forEach((eye) => { eye.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)`; });
    };
    window.addEventListener("pointermove", (event) => {
      pointer = { x: event.clientX, y: event.clientY };
      if (!frame) frame = requestAnimationFrame(paint);
    }, { passive: true });
  }
})();
