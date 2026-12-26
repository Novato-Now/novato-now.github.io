// Homepage polish: content eases in as it is reached, and looping effects
// rest while off screen. Styles are in css/premium.css.
(function () {
  if (!('IntersectionObserver' in window)) return;

  const resting = new IntersectionObserver(entries => {
    entries.forEach(e => e.target.classList.toggle('is-resting', !e.isIntersecting));
  }, { rootMargin: '100px 0px' });
  document.querySelectorAll('.targeting-section, .showcase-row, .features, .footer')
    .forEach(el => resting.observe(el));

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const STAGGER = 0.09;
  const groups = [
    ['.create-zoneup-title', '.create-zoneup-desc', '.create-zoneup-illustration'],
    ['.pg-gallery-header', '#creativeInfiniteSlider'],
    ['.targeting-title', '.targeting-desc', '.targeting-portal'],
    ['.features-header'],
    ['.faq-title', '.faq-list'],
    ['.footer-grid']
  ].map(selectors => [...document.querySelectorAll(selectors.join(','))]);

  document.querySelectorAll('.showcase-row').forEach(row => {
    groups.push([...row.querySelectorAll('.showcase-video-card, .showcase-title, .showcase-desc')]);
  });

  const columns = window.innerWidth > 720 ? 3 : 1;
  const cards = [...document.querySelectorAll('.feature-item')];
  for (let i = 0; i < cards.length; i += columns) groups.push(cards.slice(i, i + columns));

  const reveal = new IntersectionObserver(entries => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      reveal.unobserve(target);
      target.classList.add('is-shown');
      // Hand the element back to its normal styles, hover effects included
      const delay = parseFloat(target.style.getPropertyValue('--reveal-delay')) || 0;
      setTimeout(() => {
        target.classList.remove('reveal', 'is-shown');
        target.style.removeProperty('--reveal-delay');
      }, (delay + 1) * 1000);
    });
  }, { rootMargin: '0px 0px -8% 0px' });

  // Measure everything first, then write, so the page is laid out only once
  const pending = groups.flatMap(group => group.map((el, i) => ({
    el, delay: i * STAGGER, below: el.getBoundingClientRect().top > window.innerHeight
  }))).filter(item => item.below);

  pending.forEach(({ el, delay }) => {
    el.style.setProperty('--reveal-delay', delay + 's');
    el.classList.add('reveal');
    reveal.observe(el);
  });
})();
