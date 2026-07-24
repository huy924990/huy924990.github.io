(() => {
  const selectors = [
    '.hero-title-block', '.hero-note', '.hero-work-strip', '.hero-phone', '.hero-index',
    '.section-head > *', '.profile-grid > *', '.category-list button', '.project-card',
    '.brand-case-intro > *', '.case-facts > *', '.case-highlights > *', '.case-gallery figure',
    '.brand-module-head > *', '.manual-stage > *', '.sticker-stage > *',
    '.ip-case-head > *', '.ip-character', '.ip-asset-grid figure',
    '.illustration-case-head > *', '.illustration-showcase > *', '.illustration-gallery button',
    '.type-case-head > *', '.type-showcase > *', '.type-scene-grid button', '.type-cutout-grid figure',
    '.ai-video-case-head > *', '.ai-project-tabs button', '.ai-project-hero > *',
    '.ai-subhead > *', '.ai-frame-grid figure', '.ai-video-grid figure', '.ai-video-note',
    '.other-case-head > *', '.other-tabs button', '.other-showcase > *', '.other-gallery button',
    '.strength-card', '.contact-finale > *'
  ].join(',');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let observer;
  const reveal = element => { element.classList.add('is-revealed'); observer?.unobserve(element); };
  if (!reduceMotion && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) reveal(entry.target); });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  }
  const register = root => {
    const items = [];
    if (root.nodeType === 1 && root.matches(selectors)) items.push(root);
    if (root.querySelectorAll) items.push(...root.querySelectorAll(selectors));
    items.forEach((element, index) => {
      if (element.dataset.revealBound) return;
      element.dataset.revealBound = 'true';
      element.style.setProperty('--reveal-delay', `${Math.min(index % 8, 7) * 55}ms`);
      element.classList.add('reveal-ready');
      if (reduceMotion || !observer) reveal(element); else observer.observe(element);
    });
  };
  const start = () => {
    register(document);
    const mutationObserver = new MutationObserver(mutations => {
      mutations.forEach(mutation => mutation.addedNodes.forEach(node => register(node)));
    });
    mutationObserver.observe(document.getElementById('root') || document.body, { childList: true, subtree: true });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
