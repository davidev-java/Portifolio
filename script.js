// ═══════════════════════════════════════════════════════════════
//  Os blocos aparecem quando entram na tela.
//
//  O CSS só esconde quando a classe js-anim existe no <html>, e
//  quem a liga é uma linha no <head>. Sem JS, nada some.
//
//  O menu não entra nessa lista de propósito: ele aparece em toda
//  página, e navegação que pisca a cada clique cansa.
// ═══════════════════════════════════════════════════════════════

const querMenosMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const blocos = document.querySelectorAll('.faixa .interno > *');

if (querMenosMovimento) {
  blocos.forEach((bloco) => bloco.classList.add('visivel'));
} else if (blocos.length) {
  const observador = new IntersectionObserver((entradas, obs) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      entrada.target.classList.add('visivel');
      obs.unobserve(entrada.target); // revela uma vez só
    });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.05 });

  // dentro de cada faixa os blocos entram em cascata curta
  document.querySelectorAll('.faixa').forEach((faixa) => {
    faixa.querySelectorAll(':scope > .interno > *').forEach((filho, indice) => {
      filho.style.transitionDelay = Math.min(indice * 50, 200) + 'ms';
      observador.observe(filho);
    });
  });
}
