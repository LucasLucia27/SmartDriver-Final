// SmartDriver — Recursos: Compra y Venta
// Efecto de entrada suave al hacer scroll

document.addEventListener('DOMContentLoaded', () => {
  const revealTargets = document.querySelectorAll(
    '.resource-card, .info-panel, .closing-banner'
  );

  // Ocultar al cargar
  revealTargets.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity .5s ease, transform .5s ease';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealTargets.forEach(el => observer.observe(el));
});