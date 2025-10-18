// script.js

(function () {
  const nav = document.getElementById('main-nav');
  const navList = document.getElementById('nav-list');
  const navToggle = document.getElementById('nav-toggle');

  // Configuration
  const SCROLL_THRESHOLD = 60; // px - when to switch to scrolled style

  // Add or remove "scrolled" class when page is scrolled downward
  function onScroll() {
    if (window.scrollY > SCROLL_THRESHOLD) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }

  // Debounce utility to limit how often onScroll executes (small optimization)
  function debounce(fn, wait = 10) {
    let t = null;
    return function () {
      if (t) clearTimeout(t);
      t = setTimeout(() => fn.apply(this, arguments), wait);
    };
  }

  // Initial check in case page loads scrolled (e.g., deep links)
  onScroll();

  window.addEventListener('scroll', debounce(onScroll, 12), { passive: true });

  // Mobile menu toggle (adds 'open' class to nav)
  navToggle.addEventListener('click', function () {
    const isOpen = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Optional: close mobile menu when user clicks outside the nav list
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && nav.classList.contains('open')) {
      nav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });

  // Optional: enhance keyboard navigation — set aria-current on click and allow Enter to activate
  const links = navList.querySelectorAll('.nav__link');
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      // If link points to a section within page, set aria-current for visual feedback
      links.forEach(l => l.removeAttribute('aria-current'));
      link.setAttribute('aria-current', 'page');

      // Close mobile menu automatically (nice UX on small screens)
      if (nav.classList.contains('open')) {
        nav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });

    // Allow keyboard Enter to set aria-current visually (for demo)
    link.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter') {
        links.forEach(l => l.removeAttribute('aria-current'));
        link.setAttribute('aria-current', 'page');
      }
    });
  });

})();
