(() => {
  const html = document.documentElement;
  const themeBtn = document.getElementById("themeToggle");
  const themeLabel = document.getElementById("themeLabel");
  const progressBar = document.getElementById("scrollProgress");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  // Restore saved showcase theme (dark espresso default, matching extension)
  const savedTheme = localStorage.getItem("sfl_showcase_theme") || "dark";
  applyTheme(savedTheme);

  function applyTheme(mode) {
    if (mode === "light") {
      html.setAttribute("data-theme", "light");
      if (themeLabel) themeLabel.textContent = "Espresso Dark";
    } else {
      html.removeAttribute("data-theme");
      if (themeLabel) themeLabel.textContent = "Parchment Light";
    }
    localStorage.setItem("sfl_showcase_theme", mode);
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = html.getAttribute("data-theme") === "light" ? "dark" : "light";
      applyTheme(next);
    });
  }

  // Scroll progress bar & active chapter tracking
  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    if (progressBar) progressBar.style.width = `${pct.toFixed(1)}%`;

    let activeId = "";
    const offset = scrollTop + 140;
    for (const sec of sections) {
      const top = sec.getBoundingClientRect().top + scrollTop;
      if (top <= offset) {
        activeId = `#${sec.id}`;
      }
    }
    for (const link of navLinks) {
      link.classList.toggle("active", link.getAttribute("href") === activeId);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (window.location.hash === "#opening-video") {
    const videoEl = document.getElementById("overview");
    if (videoEl) videoEl.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // Interactive HD Screenshot Lightbox
  const mediaEls = Array.from(document.querySelectorAll("[data-shot]"));
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbTitle = document.getElementById("lbTitle");
  const lbCount = document.getElementById("lbCount");
  const lbCaption = document.getElementById("lbCaption");
  const lbPrev = document.getElementById("lbPrev");
  const lbNext = document.getElementById("lbNext");
  const lbClose = document.getElementById("lbClose");

  let activeIndex = -1;

  function showSlide(idx) {
    if (!mediaEls.length) return;
    activeIndex = (idx + mediaEls.length) % mediaEls.length;
    const target = mediaEls[activeIndex];
    const img = target.querySelector("img");
    if (!img) return;
    lbImg.src = img.getAttribute("src") || "";
    lbImg.alt = img.getAttribute("alt") || "";
    lbTitle.textContent = target.getAttribute("data-title") || "Extension Screenshot";
    lbCount.textContent = `${activeIndex + 1} / ${mediaEls.length}`;
    lbCaption.textContent = target.getAttribute("data-caption") || "";
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
    activeIndex = -1;
  }

  mediaEls.forEach((el, idx) => {
    el.addEventListener("click", () => showSlide(idx));
  });

  if (lbPrev) lbPrev.addEventListener("click", () => showSlide(activeIndex - 1));
  if (lbNext) lbNext.addEventListener("click", () => showSlide(activeIndex + 1));
  if (lbClose) lbClose.addEventListener("click", closeLightbox);

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox || e.target.classList.contains("lightbox-stage")) {
        closeLightbox();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (!lightbox || !lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showSlide(activeIndex - 1);
    if (e.key === "ArrowRight") showSlide(activeIndex + 1);
  });
})();
