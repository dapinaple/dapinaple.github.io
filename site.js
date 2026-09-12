// Shared site behavior: mobile nav toggle, active-link highlighting,
// dynamic footer year, and the hero waveform animation.

document.addEventListener("DOMContentLoaded", () => {
  setupNavToggle();
  setupActiveLinks();
  setupFooterYear();
  setupHeroWave();
});

function setupNavToggle() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("header nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function setupActiveLinks() {
  const navLinks = document.querySelectorAll("header nav a");
  if (!navLinks.length) return;

  const currentPage = (location.pathname.split("/").pop() || "index.html");

  const markCurrentPageLink = () => {
    navLinks.forEach((link) => {
      const linkPage = link.getAttribute("href").split("#")[0] || "index.html";
      const isSamePage =
        linkPage === currentPage ||
        (linkPage === "" && currentPage === "index.html");
      link.classList.toggle(
        "current",
        isSamePage && !link.getAttribute("href").includes("#")
      );
    });
  };
  markCurrentPageLink();

  // On the homepage, highlight whichever section is in view.
  const sections = document.querySelectorAll("main section[id]");
  if (!sections.length || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const targetId = link.getAttribute("href").split("#")[1];
          link.classList.toggle("current", targetId === entry.target.id);
        });
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

function setupFooterYear() {
  const yearEl = document.querySelector("[data-year]");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

function setupHeroWave() {
  const canvas = document.getElementById("hero-wave");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  let width, height, dpr;

  function resize() {
    dpr = window.devicePixelRatio || 1;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // Layered sine waves loosely evoking an audio waveform / oscilloscope trace.
  const layers = [
    { amp: 18, freq: 0.010, speed: 0.014, phase: 0, alpha: 0.9 },
    { amp: 28, freq: 0.006, speed: 0.009, phase: 2, alpha: 0.5 },
    { amp: 40, freq: 0.004, speed: 0.006, phase: 4, alpha: 0.25 },
  ];

  let t = 0;

  function draw() {
    ctx.clearRect(0, 0, width, height);
    const baseline = height * 0.72;

    layers.forEach((layer) => {
      ctx.beginPath();
      for (let x = 0; x <= width; x += 4) {
        const y =
          baseline +
          Math.sin(x * layer.freq + t * layer.speed + layer.phase) *
            layer.amp;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(232, 163, 61, ${layer.alpha})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    });

    t += 1;
  }

  function animate() {
    draw();
    if (!prefersReducedMotion) requestAnimationFrame(animate);
  }

  window.addEventListener("resize", () => {
    resize();
    if (prefersReducedMotion) draw();
  });

  resize();
  if (prefersReducedMotion) {
    draw();
  } else {
    animate();
  }
}