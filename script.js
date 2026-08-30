/* =========================================================
   THE CASTLE LOUNGE — Interactions
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Preloader ---------- */
  const preloader = document.querySelector('.preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      setTimeout(() => preloader.classList.add('done'), 300);
    });
  }

  /* ---------- AOS ---------- */
  if (window.AOS) {
    AOS.init({ duration: 900, easing: 'ease-out-cubic', once: true, offset: 60 });
  }

  /* ---------- Navbar scroll state ---------- */
  const navbar = document.querySelector('.navbar');
  const isHome = navbar && navbar.classList.contains('has-hero');
  const setNavState = () => {
    if (!navbar) return;
    if (window.scrollY > 60) navbar.classList.add('scrolled');
    else if (isHome) navbar.classList.remove('scrolled');
  };
  setNavState();
  window.addEventListener('scroll', setNavState);

  /* ---------- Mobile nav toggle ---------- */
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  const backdrop = document.querySelector('.nav-backdrop');
  const closeBtn = document.querySelector('.nav-drawer-close');

  const openMenu = () => {
    links?.classList.add('open');
    toggle?.classList.add('active');
    backdrop?.classList.add('open');
    document.body.classList.add('menu-open');
  };
  const closeMenu = () => {
    links?.classList.remove('open');
    toggle?.classList.remove('active');
    backdrop?.classList.remove('open');
    document.body.classList.remove('menu-open');
  };

  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.contains('open') ? closeMenu() : openMenu();
    });
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
    closeBtn?.addEventListener('click', closeMenu);
    backdrop?.addEventListener('click', closeMenu);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
  }

  /* ---------- Dark mode (persisted across pages via localStorage) ---------- */
  const modeToggle = document.querySelector('.mode-toggle');
  const applyMode = (dark) => {
    document.body.classList.toggle('dark', dark);
    if (modeToggle) modeToggle.innerHTML = dark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
  };
  let dark = localStorage.getItem('castleDarkMode') === 'true';
  applyMode(dark);
  if (modeToggle) {
    modeToggle.addEventListener('click', () => {
      dark = !dark;
      localStorage.setItem('castleDarkMode', dark);
      applyMode(dark);
    });
  }

  /* ---------- GSAP hero entrance ---------- */
  if (window.gsap) {
    gsap.from('.hero-content .script', { y: 24, opacity: 0, duration: 1, delay: .3, ease: 'power3.out' });
    gsap.from('.hero-content h1', { y: 36, opacity: 0, duration: 1.1, delay: .5, ease: 'power3.out' });
    gsap.from('.hero-content p', { y: 24, opacity: 0, duration: 1, delay: .75, ease: 'power3.out' });
    gsap.from('.hero-btns .btn', { y: 20, opacity: 0, duration: .9, delay: .95, stagger: .12, ease: 'power3.out' });
    gsap.from('.page-header-content .script, .page-header-content h1, .breadcrumb', {
      y: 26, opacity: 0, duration: 1, stagger: .15, delay: .25, ease: 'power3.out'
    });

    gsap.utils.toArray('.reveal').forEach((el) => {
      gsap.to(el, {
        y: 0, opacity: 1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%' }
      });
    });
    if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  }

  /* ---------- Menu category filters ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const categories = document.querySelectorAll('.menu-category');
  if (filterBtns.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const target = btn.dataset.filter;
        categories.forEach(cat => {
          if (target === 'all' || cat.dataset.category === target) {
            cat.style.display = '';
          } else {
            cat.style.display = 'none';
          }
          // clear any residual per-item hiding left over from a previous search
          cat.querySelectorAll('.menu-item, .simple-list li').forEach(el => el.style.display = '');
        });
        const searchInput = document.querySelector('.menu-search input');
        if (searchInput) searchInput.value = '';
        document.querySelector('.no-results')?.classList.remove('show');
        document.getElementById('menu-list')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  /* ---------- Side dish selector (main courses) ---------- */
  document.querySelectorAll('.side-selector').forEach(group => {
    group.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        group.querySelectorAll('button').forEach(b => b.classList.remove('sel'));
        btn.classList.add('sel');
      });
    });
  });

  /* ---------- Gallery filters ---------- */
  const gFilterBtns = document.querySelectorAll('.g-filter');
  const gItems = document.querySelectorAll('.g-item');
  if (gFilterBtns.length) {
    gFilterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        gFilterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const target = btn.dataset.filter;
        gItems.forEach(item => {
          item.style.display = (target === 'all' || item.dataset.category === target) ? '' : 'none';
        });
      });
    });
  }

  /* ---------- Lightbox ---------- */
  const lightbox = document.querySelector('.lightbox');
  if (lightbox) {
    const lbImg = lightbox.querySelector('img');
    const visibleImgs = () => Array.from(gItems).filter(i => i.style.display !== 'none');
    let idx = 0;
    gItems.forEach((item) => {
      item.addEventListener('click', () => {
        const vis = visibleImgs();
        idx = vis.indexOf(item);
        lbImg.src = item.querySelector('img').src;
        lightbox.classList.add('open');
      });
    });
    lightbox.querySelector('.lightbox-close')?.addEventListener('click', () => lightbox.classList.remove('open'));
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.classList.remove('open'); });
    lightbox.querySelector('.lightbox-next')?.addEventListener('click', () => {
      const vis = visibleImgs(); idx = (idx + 1) % vis.length;
      lbImg.src = vis[idx].querySelector('img').src;
    });
    lightbox.querySelector('.lightbox-prev')?.addEventListener('click', () => {
      const vis = visibleImgs(); idx = (idx - 1 + vis.length) % vis.length;
      lbImg.src = vis[idx].querySelector('img').src;
    });
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') lightbox.classList.remove('open');
      if (e.key === 'ArrowRight') lightbox.querySelector('.lightbox-next')?.click();
      if (e.key === 'ArrowLeft') lightbox.querySelector('.lightbox-prev')?.click();
    });
  }

  /* ---------- Guest stepper (reservation) ---------- */
  const stepper = document.querySelector('.guest-stepper');
  if (stepper) {
    const display = stepper.querySelector('span');
    let count = 2;
    const render = () => display.textContent = count + (count === 1 ? ' Guest' : ' Guests');
    render();
    stepper.querySelector('.minus').addEventListener('click', () => { if (count > 1) { count--; render(); } });
    stepper.querySelector('.plus').addEventListener('click', () => { if (count < 20) { count++; render(); } });
    stepper.dataset.get = () => count;
  }

  /* ---------- Reservation form (real WhatsApp submission) ---------- */
  const reserveForm = document.querySelector('.reserve-form form');
  if (reserveForm) {
    const RESTAURANT_WHATSAPP = '212616062525';
    const submitBtn = reserveForm.querySelector('button[type="submit"]');
    const successBox = document.querySelector('.form-success');

    // Prevent picking a past date in the date picker itself
    const dateInput = reserveForm.querySelector('#fdate');
    if (dateInput) {
      const now = new Date();
      const yyyy = now.getFullYear();
      const mm = String(now.getMonth() + 1).padStart(2, '0');
      const dd = String(now.getDate()).padStart(2, '0');
      dateInput.min = `${yyyy}-${mm}-${dd}`;
    }

    // Read the live guest count straight from the existing stepper UI
    const getGuestCount = () => {
      const span = reserveForm.querySelector('.guest-stepper span');
      const match = span ? span.textContent.match(/\d+/) : null;
      const n = match ? parseInt(match[0], 10) : 2;
      return Math.min(20, Math.max(1, n));
    };

    reserveForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (submitBtn.disabled) return; // guard against double submission

      // Native HTML5 validation (required fields + proper email format).
      // reportValidity() shows the browser's built-in inline error bubbles.
      if (!reserveForm.checkValidity()) {
        reserveForm.reportValidity();
        return;
      }

      const name = reserveForm.querySelector('#fname').value.trim();
      const phone = reserveForm.querySelector('#fphone').value.trim();
      const email = reserveForm.querySelector('#femail').value.trim();
      const dateVal = reserveForm.querySelector('#fdate').value;
      const time = reserveForm.querySelector('#ftime').value;
      const occasion = reserveForm.querySelector('#foccasion').value || 'Not specified';
      const notes = reserveForm.querySelector('#fnotes').value.trim() || 'None';
      const guests = getGuestCount();

      if (!name || !phone || !email || !dateVal || !time) {
        reserveForm.reportValidity();
        return;
      }

      // Extra guard in case the native date picker's min gets bypassed
      const selectedDate = new Date(dateVal + 'T00:00:00');
      const todayMidnight = new Date();
      todayMidnight.setHours(0, 0, 0, 0);
      if (isNaN(selectedDate.getTime()) || selectedDate < todayMidnight) {
        alert('Please choose a reservation date that is today or later.');
        return;
      }

      const formattedDate = selectedDate.toLocaleDateString('en-US', {
        year: 'numeric', month: 'long', day: 'numeric'
      });

      const message =
`🍽️ NEW RESERVATION — THE CASTLE LOUNGE

👤 Name: ${name}
📞 Phone: ${phone}
📧 Email: ${email}

📅 Date: ${formattedDate}
🕐 Time: ${time}
👥 Guests: ${guests}

🎉 Occasion: ${occasion}
📝 Special requests: ${notes}`;

      const whatsappURL = `https://wa.me/${RESTAURANT_WHATSAPP}?text=${encodeURIComponent(message)}`;

      const originalBtnText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Opening WhatsApp…';

      // Open WhatsApp synchronously (same tick as the click) so mobile
      // Safari / desktop popup blockers don't swallow the new tab/app.
      window.open(whatsappURL, '_blank', 'noopener');

      // Reveal the success state a beat later, purely for a smooth transition —
      // WhatsApp has already been triggered above.
      setTimeout(() => {
        reserveForm.style.display = 'none';
        if (successBox) {
          const h3 = successBox.querySelector('h3');
          const p = successBox.querySelector('p');
          if (h3) h3.textContent = 'Reservation Request Sent';
          if (p) p.textContent = 'Your reservation request has been prepared. Please send the WhatsApp message to complete your request. Our team will confirm your table shortly.';
          successBox.classList.add('show');
        }
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
      }, 500);
    });
  }

  /* ---------- Contact form submit ---------- */
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      const original = btn.innerHTML;
      btn.innerHTML = 'Message Sent <i class="fa-solid fa-check"></i>';
      contactForm.reset();
      setTimeout(() => btn.innerHTML = original, 2600);
    });
  }

  /* ---------- Newsletter ---------- */
  const newsletter = document.querySelector('.newsletter-form');
  if (newsletter) {
    newsletter.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletter.querySelector('input');
      input.value = 'Thank you for subscribing!';
      setTimeout(() => input.value = '', 2800);
    });
  }

  /* ---------- Swiper: testimonials ---------- */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (window.Swiper && document.querySelector('.testimonial-swiper')) {
    new Swiper('.testimonial-swiper', {
      loop: true,
      autoplay: prefersReducedMotion ? false : { delay: 5500, disableOnInteraction: false },
      speed: 600,
      observer: true,
      observeParents: true,
      slidesPerView: 1,
      spaceBetween: 30,
      pagination: { el: '.testimonial-swiper .swiper-pagination', clickable: true },
    });
  }

  /* ---------- Swiper: chef's recommendations ---------- */
  if (window.Swiper && document.querySelector('.chef-swiper')) {
    new Swiper('.chef-swiper', {
      loop: true,
      autoplay: prefersReducedMotion ? false : { delay: 4500, disableOnInteraction: false },
      speed: 600,
      observer: true,
      observeParents: true,
      slidesPerView: 1,
      spaceBetween: 20,
      pagination: { el: '.chef-swiper .swiper-pagination', clickable: true },
    });
  }

  /* ---------- Swiper: gallery preview (home) ---------- */
  if (window.Swiper && document.querySelector('.gallery-swiper')) {
    new Swiper('.gallery-swiper', {
      loop: true,
      speed: 600,
      observer: true,
      observeParents: true,
      slidesPerView: 1.15,
      spaceBetween: 20,
      centeredSlides: false,
      breakpoints: {
        640: { slidesPerView: 2.2 },
        1024: { slidesPerView: 3.3 }
      },
      navigation: { nextEl: '.gallery-swiper-next', prevEl: '.gallery-swiper-prev' },
    });
  }

  /* ---------- Scroll progress bar ---------- */
  const progress = document.querySelector('.scroll-progress');
  if (progress) {
    const setProgress = () => {
      const h = document.documentElement;
      const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
      progress.style.width = scrolled + '%';
    };
    setProgress();
    window.addEventListener('scroll', setProgress);
  }

  /* ---------- Animated counters ---------- */
  const counters = document.querySelectorAll('.counter-num');
  if (counters.length) {
    const animateCounter = (el) => {
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const isDecimal = target % 1 !== 0;
      const duration = 1800;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = target * eased;
        el.textContent = (isDecimal ? val.toFixed(1) : Math.round(val)) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach(c => counterObserver.observe(c));
  }

  /* ---------- Mouse parallax (hero floating accents) ---------- */
  const parallaxEls = document.querySelectorAll('.float-accent');
  if (parallaxEls.length && window.matchMedia('(min-width:960px)').matches) {
    document.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5);
      const y = (e.clientY / window.innerHeight - 0.5);
      parallaxEls.forEach(el => {
        const depth = parseFloat(el.dataset.depth || 20);
        el.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
      });
    });
  }

  /* ---------- Menu search ---------- */
  const menuSearch = document.querySelector('.menu-search input');
  if (menuSearch) {
    const allDishNames = document.querySelectorAll('.menu-item, .simple-list li');
    const noResults = document.querySelector('.no-results');
    menuSearch.addEventListener('input', () => {
      const q = menuSearch.value.trim().toLowerCase();
      let anyVisible = false;
      // reset filter buttons to "all" view while searching
      if (q) {
        filterBtns.forEach(b => b.classList.remove('active'));
        categories.forEach(cat => cat.style.display = '');
      } else {
        document.querySelector('.filter-btn[data-filter="all"]')?.classList.add('active');
      }
      allDishNames.forEach(item => {
        const name = (item.querySelector('h4, h5')?.textContent || item.textContent || '').toLowerCase();
        const match = !q || name.includes(q);
        item.style.display = match ? '' : 'none';
        if (match) anyVisible = true;
      });
      if (noResults) noResults.classList.toggle('show', q && !anyVisible);
    });
  }

  /* ---------- Page transition on internal navigation ---------- */
  const overlay = document.querySelector('.page-transition');
  if (overlay) {
    document.querySelectorAll('a[href$=".html"]').forEach(link => {
      if (link.target === '_blank') return;
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (!href || href.startsWith('http')) return;
        e.preventDefault();
        overlay.classList.add('leave');
        setTimeout(() => { window.location.href = href; }, 420);
      });
    });
  }

  /* ---------- Active nav link ---------- */
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) a.classList.add('active');
  });

});