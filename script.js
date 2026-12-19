/* Portfolio Florian Denis — script commun à toutes les pages */
(() => {
  const racine = document.documentElement;
  const CLE = 'fd-vue';

  /* 1. Bascule « Le site / Sa maquette »
     Le choix est gardé pendant la visite (sessionStorage) pour passer d'une page à l'autre. */
  const boutons = document.querySelectorAll('[data-vue]');
  const appliquer = (vue) => {
    racine.classList.toggle('wf', vue === 'maquette');
    boutons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.vue === vue)));
  };
  let vue = 'site';
  try { vue = sessionStorage.getItem(CLE) || 'site'; } catch (e) {}
  appliquer(vue);
  boutons.forEach((b) => b.addEventListener('click', () => {
    appliquer(b.dataset.vue);
    try { sessionStorage.setItem(CLE, b.dataset.vue); } catch (e) {}
  }));

  /* 2. Images manquantes : on affiche un emplacement propre avec son nom */
  document.querySelectorAll('.media img').forEach((img) => {
    const marquer = () => img.closest('.media').classList.add('vide');
    if (img.complete && img.naturalWidth === 0) marquer();
    else img.addEventListener('error', marquer);
  });

  /* 3. Apparitions au défilement (désactivées si l'utilisateur réduit les animations) */
  const elements = document.querySelectorAll('.apparait');
  const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduit || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('vu'));
    return;
  }
  const observateur = new IntersectionObserver((entrees) => {
    entrees.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('vu'); observateur.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  elements.forEach((el) => observateur.observe(el));
})();

/* 4. Formulaire de devis : tant que l'identifiant Formspree n'est pas renseigné, on n'envoie rien */
(() => {
  const form = document.querySelector('.formulaire');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    if (form.action.includes('%5BTON-ID%5D') || form.action.includes('[TON-ID]')) {
      e.preventDefault();
      form.querySelector('.retour').textContent = 'Formulaire de démonstration : rien n’a été envoyé. Écrivez-moi par e-mail en attendant.';
    }
  });
})();
