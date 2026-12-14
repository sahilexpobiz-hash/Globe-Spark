(() => {
  const nav = document.querySelector('.nav-menu');
  const navToggle = document.querySelector('.nav-toggle, .mobile-menu-toggle, button[onclick*="toggleMobNav"]');
  const isTouchDesktop = window.matchMedia('(hover: none) and (min-width: 901px)').matches;

  if (nav && !nav.id) nav.id = 'primary-navigation';
  if (navToggle && nav) {
    navToggle.setAttribute('aria-controls', nav.id);
    navToggle.setAttribute('aria-expanded', String(nav.classList.contains('open')));
    window.toggleMobNav = () => {
      nav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(nav.classList.contains('open')));
    };
    navToggle.addEventListener('click', () => {
      window.setTimeout(() => {
        navToggle.setAttribute('aria-expanded', String(nav.classList.contains('open')));
      }, 0);
    });
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        if (nav.classList.contains('open')) {
          nav.classList.remove('open');
          navToggle.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  const dropdowns = document.querySelectorAll('.nav-menu .has-dropdown');
  const closeDropdown = (wrapper) => {
    wrapper.classList.remove('is-open');
    const trigger = wrapper.querySelector(':scope > a');
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
  };

  dropdowns.forEach((wrapper) => {
    const trigger = wrapper.querySelector(':scope > a');
    const menu = wrapper.querySelector(':scope > .dropdown');
    if (!trigger || !menu) return;

    trigger.setAttribute('aria-haspopup', 'true');
    trigger.setAttribute('aria-expanded', 'false');

    if (isTouchDesktop) {
      trigger.addEventListener('click', (event) => {
        if (!wrapper.classList.contains('is-open')) {
          event.preventDefault();
          wrapper.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        } else {
          closeDropdown(wrapper);
        }
      });
    }

    wrapper.addEventListener('focusout', () => {
      window.setTimeout(() => {
        if (!wrapper.contains(document.activeElement)) closeDropdown(wrapper);
      }, 0);
    });

    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => closeDropdown(wrapper));
    });
  });

  document.addEventListener('click', (event) => {
    dropdowns.forEach((wrapper) => {
      if (!wrapper.contains(event.target)) closeDropdown(wrapper);
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    dropdowns.forEach((wrapper) => {
      if (wrapper.classList.contains('is-open')) {
        const trigger = wrapper.querySelector(':scope > a');
        closeDropdown(wrapper);
        trigger?.focus();
      }
    });
    if (nav?.classList.contains('open')) {
      nav.classList.remove('open');
      navToggle?.setAttribute('aria-expanded', 'false');
    }
  });
})();
