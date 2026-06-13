/* ============================================
   RENACA BÉNIN — app.js
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* --- Navbar scroll effect --- */
  const navbar = document.querySelector('.navbar');
  const scrollTop = document.querySelector('.scroll-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar?.classList.add('scrolled');
      scrollTop?.classList.add('visible');
    } else {
      navbar?.classList.remove('scrolled');
      scrollTop?.classList.remove('visible');
    }
  });

  scrollTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* --- Hamburger / Menu mobile --- */
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  const mobileClose = document.querySelector('.mobile-close');

  function openMobileNav() {
    hamburger?.classList.add('open');
    mobileNav?.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileNav() {
    hamburger?.classList.remove('open');
    mobileNav?.classList.remove('open');
    document.body.style.overflow = '';
  }

  hamburger?.addEventListener('click', () => {
    mobileNav?.classList.contains('open') ? closeMobileNav() : openMobileNav();
  });
  mobileClose?.addEventListener('click', closeMobileNav);

  /* --- Sous-menus mobile --- */
  document.querySelectorAll('.mobile-has-submenu > a').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const parent = link.closest('.mobile-has-submenu');
      const submenu = parent.querySelector('.mobile-submenu');
      const chevron = link.querySelector('.mobile-chevron');
      const isOpen = submenu?.classList.contains('open');

      // Fermer les autres
      document.querySelectorAll('.mobile-submenu.open').forEach(el => el.classList.remove('open'));
      document.querySelectorAll('.mobile-chevron.rotate').forEach(el => el.classList.remove('rotate'));

      if (!isOpen) {
        submenu?.classList.add('open');
        chevron?.classList.add('rotate');
      }
    });
  });

  /* --- Compteur animé --- */
  function animateCounter(el) {
    const target = parseFloat(el.dataset.target.replace(/\s/g, ''));
    const isFormatted = el.dataset.format === 'space';
    const suffix = el.dataset.suffix || '';
    const duration = 2000;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);

      if (isFormatted) {
        el.textContent = current.toLocaleString('fr-FR') + suffix;
      } else {
        el.textContent = current + suffix;
      }

      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  /* --- Intersection Observer pour animations --- */
  const countersStarted = new Set();

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');

        // Compteurs
        if (entry.target.dataset.target && !countersStarted.has(entry.target)) {
          countersStarted.add(entry.target);
          animateCounter(entry.target);
        }

        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.animate-in, [data-target]').forEach(el => observer.observe(el));

  /* --- Slider témoignages --- */
  const track = document.querySelector('.testimonials-track');
  const dots = document.querySelectorAll('.slider-dot');
  let current = 0;
  let autoplay;

  function getVisibleCount() {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  }

  function goToSlide(index) {
    if (!track) return;
    const cards = track.querySelectorAll('.testimonial-card');
    const visible = getVisibleCount();
    const max = cards.length - visible;
    current = Math.max(0, Math.min(index, max));

    const cardWidth = cards[0]?.offsetWidth || 0;
    const gap = 24;
    track.style.transform = `translateX(-${current * (cardWidth + gap)}px)`;

    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      clearInterval(autoplay);
      goToSlide(i);
    });
  });

  function startAutoplay() {
    autoplay = setInterval(() => {
      const cards = track?.querySelectorAll('.testimonial-card');
      if (!cards) return;
      const visible = getVisibleCount();
      const max = cards.length - visible;
      goToSlide(current >= max ? 0 : current + 1);
    }, 5000);
  }

  if (track) {
    goToSlide(0);
    startAutoplay();
    window.addEventListener('resize', () => goToSlide(0));
  }

  /* --- Touch/swipe slider --- */
  if (track) {
    let startX = 0;
    track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', e => {
      const diff = startX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        clearInterval(autoplay);
        diff > 0 ? goToSlide(current + 1) : goToSlide(current - 1);
      }
    });
  }

  /* --- Active nav link --- */
  const path = window.location.pathname;
  document.querySelectorAll('.nav-links > li > a').forEach(a => {
    if (a.getAttribute('href') && path.includes(a.getAttribute('href').split('/').pop())) {
      a.classList.add('active');
    }
  });

  /* --- Lightbox galerie basique --- */
  const galleryItems = document.querySelectorAll('.gallery-item');
  if (galleryItems.length) {
    const overlay = document.createElement('div');
    overlay.id = 'lightbox';
    overlay.style.cssText = `
      display:none; position:fixed; inset:0; background:rgba(0,0,0,0.92);
      z-index:9999; align-items:center; justify-content:center; cursor:zoom-out;
    `;
    overlay.innerHTML = '<img id="lb-img" style="max-width:90vw;max-height:88vh;border-radius:8px;object-fit:contain;">';
    document.body.appendChild(overlay);

    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const src = item.querySelector('img')?.src;
        if (src) {
          document.getElementById('lb-img').src = src;
          overlay.style.display = 'flex';
          document.body.style.overflow = 'hidden';
        }
      });
    });
    overlay.addEventListener('click', () => {
      overlay.style.display = 'none';
      document.body.style.overflow = '';
    });
  }

});

  /* ============================================
     HERO CARROUSEL
     ============================================ */
  (function() {
    const slides    = document.querySelectorAll('.hero-slide');
    const dots      = document.querySelectorAll('.hero-dot');
    const prevBtn   = document.querySelector('.hero-prev');
    const nextBtn   = document.querySelector('.hero-next');

    if (!slides.length) return;

    let current   = 0;
    let timer     = null;
    const DELAY   = 5500; // ms entre chaque slide

    function goTo(index) {
      slides[current].classList.remove('active');
      dots[current]?.classList.remove('active');

      current = (index + slides.length) % slides.length;

      slides[current].classList.add('active');
      dots[current]?.classList.add('active');
    }

    function startAuto() {
      clearInterval(timer);
      timer = setInterval(() => goTo(current + 1), DELAY);
    }

    function stopAuto() {
      clearInterval(timer);
    }

    // Dots
    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        stopAuto();
        goTo(i);
        startAuto();
      });
    });

    // Flèches
    prevBtn?.addEventListener('click', () => { stopAuto(); goTo(current - 1); startAuto(); });
    nextBtn?.addEventListener('click', () => { stopAuto(); goTo(current + 1); startAuto(); });

    // Swipe tactile sur le hero
    const heroEl = document.querySelector('.hero');
    let touchStartX = 0;
    heroEl?.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    heroEl?.addEventListener('touchend', e => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        stopAuto();
        diff > 0 ? goTo(current + 1) : goTo(current - 1);
        startAuto();
      }
    });

    // Pause au survol (desktop)
    heroEl?.addEventListener('mouseenter', stopAuto);
    heroEl?.addEventListener('mouseleave', startAuto);

    // Init
    startAuto();
  })();
