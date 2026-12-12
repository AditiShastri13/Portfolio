const year = document.getElementById('year');
if (year) {
  year.textContent = new Date().getFullYear();
}

const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
const navSections = navLinks
  .map((link) => document.getElementById(link.hash.slice(1)))
  .filter((section) => section);

if (navSections.length > 0 && 'IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    const visibleSections = entries
      .filter((entry) => entry.isIntersecting)
      .sort((first, second) => first.boundingClientRect.top - second.boundingClientRect.top);

    if (visibleSections.length === 0) {
      return;
    }

    const currentHash = `#${visibleSections[0].target.id}`;
    navLinks.forEach((link) => {
      const isActive = link.hash === currentHash;
      link.classList.toggle('is-active', isActive);

      if (isActive) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }, { rootMargin: '-96px 0px -220px 0px' });

  navSections.forEach((section) => sectionObserver.observe(section));
}

const revealItems = document.querySelectorAll('[data-reveal]');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (revealItems.length > 0 && !prefersReducedMotion && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('has-reveal');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item, index) => {
    item.style.setProperty('--reveal-delay', `${(index % 3) * 70}ms`);
    revealObserver.observe(item);
  });
}
