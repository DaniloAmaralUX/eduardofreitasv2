(function () {
  'use strict';

  // ─── Breakpoint ─────────────────────────────────────────────────────────────
  function getBreakpoint() {
    const w = window.innerWidth;
    return {
      isMobile: w < 640,
      isTablet: w < 1024,
      isDesktop: w >= 1024
    };
  }

  // ─── Nav scroll ─────────────────────────────────────────────────────────────
  const nav = document.getElementById('nav');
  if (nav) {
    const onScroll = () => {
      nav.classList.toggle('scrolled', window.scrollY > 10);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ─── Mobile menu ────────────────────────────────────────────────────────────
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const iconMenu = mobileMenuBtn?.querySelector('.icon-menu');
  const iconClose = mobileMenuBtn?.querySelector('.icon-close');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      if (iconMenu) iconMenu.style.display = isOpen ? 'none' : 'block';
      if (iconClose) iconClose.style.display = isOpen ? 'block' : 'none';
    });

    mobileMenu.querySelectorAll('.mobile-menu-btn, .mobile-menu-cta').forEach((btn) => {
      btn.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        if (iconMenu) iconMenu.style.display = 'block';
        if (iconClose) iconClose.style.display = 'none';
      });
    });

    window.addEventListener('resize', () => {
      if (getBreakpoint().isDesktop) {
        mobileMenu.classList.remove('open');
        if (iconMenu) iconMenu.style.display = 'block';
        if (iconClose) iconClose.style.display = 'none';
      }
    });
  }

  // ─── About expand ───────────────────────────────────────────────────────────
  const expandBtn = document.getElementById('expandBtn');
  const aboutTextInner = document.getElementById('aboutTextInner');
  const aboutText = document.getElementById('aboutText');
  const aboutFade = document.getElementById('aboutFade');
  const expandBtnText = document.getElementById('expandBtnText');

  if (expandBtn && aboutTextInner && aboutText) {
    expandBtn.addEventListener('click', () => {
      const expanded = aboutTextInner.classList.toggle('expanded');
      aboutText.classList.toggle('expanded', expanded);
      expandBtn.classList.toggle('expanded', expanded);
      expandBtn.setAttribute('aria-expanded', expanded);
      if (expandBtnText) expandBtnText.textContent = expanded ? 'Ler menos' : 'Ler mais';
    });
  }

  // ─── Carousel ───────────────────────────────────────────────────────────────
  const carouselTrack = document.getElementById('carouselTrack');
  const carouselPrev = document.getElementById('carouselPrev');
  const carouselNext = document.getElementById('carouselNext');
  const carouselDots = document.getElementById('carouselDots');
  const carouselWrapper = document.getElementById('carousel');

  if (carouselTrack && carouselPrev && carouselNext) {
    const slides = carouselTrack.querySelectorAll('.carousel-slide');
    const total = slides.length;
    let index = 0;

    function updateCarousel() {
      carouselTrack.style.transform = `translateX(-${index * 100}%)`;

      carouselDots.querySelectorAll('.carousel-dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
      });
    }

    // Create dots
    if (carouselDots) {
      for (let i = 0; i < total; i++) {
        const dot = document.createElement('button');
        dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('aria-label', `Slide ${i + 1}`);
        dot.addEventListener('click', () => {
          index = i;
          updateCarousel();
        });
        carouselDots.appendChild(dot);
      }
    }

    carouselPrev.addEventListener('click', () => {
      index = (index - 1 + total) % total;
      updateCarousel();
    });

    carouselNext.addEventListener('click', () => {
      index = (index + 1) % total;
      updateCarousel();
    });

    // Touch swipe
    if (carouselWrapper) {
      let touchStartX = null;
      carouselWrapper.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
      }, { passive: true });
      carouselWrapper.addEventListener('touchend', (e) => {
        if (touchStartX === null) return;
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 40) {
          if (diff > 0) {
            index = (index + 1) % total;
          } else {
            index = (index - 1 + total) % total;
          }
          updateCarousel();
        }
        touchStartX = null;
      }, { passive: true });
    }
  }

  // ─── Testimonials carousel ────────────────────────────────────────────────────
  const testimonialsCarouselTrack = document.getElementById('testimonialsCarouselTrack');
  const testimonialsCarouselPrev = document.getElementById('testimonialsCarouselPrev');
  const testimonialsCarouselNext = document.getElementById('testimonialsCarouselNext');
  const testimonialsCarouselDots = document.getElementById('testimonialsCarouselDots');
  const testimonialsCarouselWrapper = document.getElementById('testimonialsCarousel');

  if (testimonialsCarouselTrack && testimonialsCarouselPrev && testimonialsCarouselNext) {
    const testimonialSlides = testimonialsCarouselTrack.querySelectorAll('.testimonial-card');
    const testimonialTotal = testimonialSlides.length;
    let testimonialIndex = 0;

    function updateTestimonialsCarousel() {
      testimonialsCarouselTrack.style.transform = `translateX(-${testimonialIndex * 100}%)`;

      if (testimonialsCarouselDots) {
        testimonialsCarouselDots.querySelectorAll('.testimonials-carousel-dot').forEach((dot, i) => {
          dot.classList.toggle('active', i === testimonialIndex);
        });
      }
    }

    if (testimonialsCarouselDots) {
      for (let i = 0; i < testimonialTotal; i++) {
        const dot = document.createElement('button');
        dot.className = 'testimonials-carousel-dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('aria-label', `Depoimento ${i + 1}`);
        dot.addEventListener('click', () => {
          testimonialIndex = i;
          updateTestimonialsCarousel();
        });
        testimonialsCarouselDots.appendChild(dot);
      }
    }

    testimonialsCarouselPrev.addEventListener('click', () => {
      testimonialIndex = (testimonialIndex - 1 + testimonialTotal) % testimonialTotal;
      updateTestimonialsCarousel();
    });

    testimonialsCarouselNext.addEventListener('click', () => {
      testimonialIndex = (testimonialIndex + 1) % testimonialTotal;
      updateTestimonialsCarousel();
    });

    if (testimonialsCarouselWrapper) {
      let touchStartX = null;
      testimonialsCarouselWrapper.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
      }, { passive: true });
      testimonialsCarouselWrapper.addEventListener('touchend', (e) => {
        if (touchStartX === null) return;
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 40) {
          if (diff > 0) {
            testimonialIndex = (testimonialIndex + 1) % testimonialTotal;
          } else {
            testimonialIndex = (testimonialIndex - 1 + testimonialTotal) % testimonialTotal;
          }
          updateTestimonialsCarousel();
        }
        touchStartX = null;
      }, { passive: true });
    }
  }

  // ─── Parallax hero glow ──────────────────────────────────────────────────────
  const heroGlow = document.getElementById('heroGlow');
  if (heroGlow) {
    const onScrollParallax = () => {
      const y = window.scrollY;
      const parallaxY = Math.min(y * 0.1, 60);
      const opacity = Math.max(1 - (y / 400) * 0.6, 0.4);
      heroGlow.style.transform = `translateX(-50%) translateY(${parallaxY}px)`;
      heroGlow.style.opacity = opacity;
    };
    window.addEventListener('scroll', onScrollParallax, { passive: true });
  }

  // ─── Responsive layout-pad (mobile only) ─────────────────────────────────────
  function updateLayoutPad() {
    const bp = getBreakpoint();
    if (bp.isMobile) {
      document.documentElement.style.setProperty('--layout-pad', '20px');
      document.documentElement.style.setProperty('--section-pad-y', '64px');
    } else {
      document.documentElement.style.setProperty('--layout-pad', '32px');
      document.documentElement.style.setProperty('--section-pad-y', '104px');
    }
  }
  updateLayoutPad();
  window.addEventListener('resize', updateLayoutPad);
})();
