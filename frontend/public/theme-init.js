/*
 * Aplica o tema ANTES da primeira pintura (evita "flash" de tema errado).
 * Ordem: preferência salva → preferência do sistema operacional → claro.
 * Na página inicial, pré-carrega a imagem principal do tema ativo.
 */
(function () {
  var root = document.documentElement;
  // Caminho base deduzido do próprio script ("/" ou "/megabyte-site/" no GitHub Pages).
  var script = document.currentScript;
  var base = ((script && script.getAttribute('src')) || '/theme-init.js').replace(/theme-init\.js.*$/, '');
  var theme = 'light';
  try {
    var saved = localStorage.getItem('megabyte-theme');
    if (saved === 'light' || saved === 'dark') theme = saved;
    else if (window.matchMedia('(prefers-color-scheme: dark)').matches) theme = 'dark';
  } catch {
    /* localStorage indisponível: mantém o padrão */
  }
  root.setAttribute('data-theme', theme);
  root.style.colorScheme = theme;
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#0A0A09' : '#F8F7F3');

  if (location.pathname === base || location.pathname + '/' === base) {
    var link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.setAttribute('fetchpriority', 'high');
    link.href = base + 'images/workstation-' + theme + '.webp';
    document.head.appendChild(link);
  }
})();
