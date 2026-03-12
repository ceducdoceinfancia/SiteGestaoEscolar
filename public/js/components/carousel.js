function handleCarouselTrigger(trigger) {
  const target = trigger.dataset.carouselTarget;
  const action = trigger.dataset.carouselAction;
  if (!target || !action) return;

  if (action === "next") {
    advanceCarousel(target, 1);
  } else if (action === "prev") {
    advanceCarousel(target, -1);
  } else if (action === "go") {
    const rawIndex = Number.parseInt(trigger.dataset.index || "", 10);
    if (!Number.isNaN(rawIndex)) {
      setCarouselIndex(target, rawIndex);
    }
  }

  if (target === "hero") {
    if (window.restartHeroAutoRotate) window.restartHeroAutoRotate();
  }
}

function getCarouselCollections(target) {
  if (target === "hero") {
    return { slides: window.heroSlides, dots: window.heroDots };
  }
  if (target === "structure") {
    return { slides: window.structureSlides, dots: window.structureDots };
  }

  // Dynamic lookup for custom carousels
  const container = document.querySelector(`[data-carousel-instance="${target}"]`);
  if (container) {
    const slides = Array.from(container.querySelectorAll('.custom-carousel-slide'));
    const dots = Array.from(container.querySelectorAll('.carousel-dot'));
    return { slides, dots };
  }

  return { slides: [], dots: [] };
}

function advanceCarousel(target, step) {
  const { slides } = getCarouselCollections(target);
  if (!slides.length) return;
  const current = window.carouselState[target] || 0;
  const next = (current + step + slides.length) % slides.length;
  setCarouselIndex(target, next);
}

function setCarouselIndex(target, index) {
  const { slides, dots } = getCarouselCollections(target);
  if (!slides.length) return;

  const safeIndex = ((index % slides.length) + slides.length) % slides.length;
  window.carouselState[target] = safeIndex;

  slides.forEach((slide, slideIndex) => {
    const active = slideIndex === safeIndex;
    slide.classList.toggle("is-active", active);
    slide.setAttribute("aria-hidden", active ? "false" : "true");
  });

  dots.forEach((dot, dotIndex) => {
    const active = dotIndex === safeIndex;
    dot.classList.toggle("is-active", active);
    dot.setAttribute("aria-current", active ? "true" : "false");
  });
}

function startHeroAutoRotate() {
  if (!window.heroSlides || !window.heroSlides.length || window.currentPublicPage !== "home") return;
  stopHeroAutoRotate();
  window.heroAutoRotateTimer = window.setInterval(() => {
    advanceCarousel("hero", 1);
  }, 7000);
}

function stopHeroAutoRotate() {
  if (!window.heroAutoRotateTimer) return;
  window.clearInterval(window.heroAutoRotateTimer);
  window.heroAutoRotateTimer = null;
}

function restartHeroAutoRotate() {
  stopHeroAutoRotate();
  startHeroAutoRotate();
}

window.handleCarouselTrigger = handleCarouselTrigger;
window.getCarouselCollections = getCarouselCollections;
window.advanceCarousel = advanceCarousel;
window.setCarouselIndex = setCarouselIndex;
window.startHeroAutoRotate = startHeroAutoRotate;
window.stopHeroAutoRotate = stopHeroAutoRotate;
window.restartHeroAutoRotate = restartHeroAutoRotate;
