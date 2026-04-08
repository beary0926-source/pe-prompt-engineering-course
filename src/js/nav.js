(function () {
  const navLinks = Array.from(document.querySelectorAll('[data-target]'));
  const navItems = Array.from(document.querySelectorAll('.nav-item'));
  const sideSectionIds = Array.from(
    new Set(
      navLinks
        .map((link) => link.dataset.target || '')
        .filter((id) => id.startsWith('ch'))
    )
  );
  const sections = sideSectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const syncOpenStateByActive = () => {
    navItems.forEach((item) => {
      const hasActiveChild = !!item.querySelector('a.active');
      item.classList.toggle('is-open', hasActiveChild);
    });
  };

  const setActive = (id) => {
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.target === id);
    });
    syncOpenStateByActive();
  };

  if (sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible && visible.target.id) {
          setActive(visible.target.id);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.2, 0.4, 0.6] }
    );
    sections.forEach((section) => observer.observe(section));
  }

  navItems.forEach((item) => {
    item.addEventListener('mouseenter', () => item.classList.add('is-open'));
    item.addEventListener('mouseleave', () => syncOpenStateByActive());
  });

  // Initialize open state at load.
  syncOpenStateByActive();

  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const toggleMobileNav = (open) => {
    if (!mobileNav || !menuBtn) return;
    mobileNav.classList.toggle('is-open', open);
    mobileNav.setAttribute('aria-hidden', open ? 'false' : 'true');
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  };

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
      const isOpen = mobileNav.classList.contains('is-open');
      toggleMobileNav(!isOpen);
    });

    mobileNav.addEventListener('click', (e) => {
      const target = e.target;
      if (target instanceof HTMLElement && target.tagName === 'A') {
        toggleMobileNav(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') toggleMobileNav(false);
    });
  }
})();
