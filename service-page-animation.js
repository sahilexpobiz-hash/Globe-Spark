(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion || typeof window.anime !== 'function') return;

  const timeline = window.anime.timeline({ easing: 'easeOutExpo' });

  timeline
    .add({
      targets: '.top-strip',
      opacity: [0, 1],
      translateY: [-10, 0],
      duration: 420,
      delay: 60
    })
    .add({
      targets: '.main-nav',
      opacity: [0, 1],
      translateY: [-14, 0],
      duration: 560
    }, '-=300')
    .add({
      targets: '.service-detail-breadcrumbs',
      opacity: [0, 1],
      translateY: [12, 0],
      duration: 480
    }, '-=250')
    .add({
      targets: '.service-detail-eyebrow',
      opacity: [0, 1],
      translateY: [12, 0],
      duration: 520
    }, '-=280')
    .add({
      targets: '.service-detail-heading h1',
      opacity: [0, 1],
      translateY: [24, 0],
      duration: 720
    }, '-=300')
    .add({
      targets: '.service-detail-lead',
      opacity: [0, 1],
      translateY: [16, 0],
      duration: 560
    }, '-=400')
    .add({
      targets: '.service-detail-actions > *',
      opacity: [0, 1],
      translateY: [12, 0],
      delay: window.anime.stagger(90),
      duration: 520
    }, '-=320')
    .add({
      targets: '.service-quick-brief',
      opacity: [0, 1],
      translateY: [16, 0],
      duration: 560
    }, '-=300');
})();
