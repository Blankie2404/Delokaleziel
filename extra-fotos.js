/*
  De Lokale Ziel — extra foto's per dag
  ─────────────────────────────────────
  Eén lijst voor site én reisboek.

  Toevoegen: zet de foto in images/ en noteer hem hieronder bij de juiste dag.
    'cr-dag20': ['cr-dag20-2.jpg', 'cr-dag20-3.jpg'],
  Met bijschrift:
    'cr-dag20': [{ src: 'cr-dag20-2.jpg', bij: 'De trapiche' }],

  Site:  onder de tekst van die dag verschijnt een fotostrook.
         Dagen zonder extra foto's blijven ongewijzigd.
  Boek:  de foto's worden NIET per dag geplaatst, maar verspreid door het
         hele boek (vaste willekeurige volgorde, zodat elke druk gelijk is).
*/
window.EXTRA_FOTOS = {
  // Costa Rica
  // 'cr-dag20': ['cr-dag20-2.jpg'],
  'cr-dag21': [{ src: 'cr-dag21-2.jpg', bij: 'De restjes op' }],

  // Curaçao
  // 'dag3': ['dag3-2.jpg'],
};

(function () {
  var host = document.getElementById('extra-fotos');
  if (!host) return;
  var lijst = (window.EXTRA_FOTOS || {})[host.dataset.dag] || [];
  if (!lijst.length) { host.remove(); return; }

  var css = document.createElement('style');
  css.textContent = [
    '.xf { padding: 3rem 0 0; }',
    '.xf-label { font-family: var(--sans); font-size: 0.62rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--ink-faint); margin-bottom: 1rem; }',
    '.xf-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }',
    '.xf-grid button { all: unset; cursor: zoom-in; display: block; aspect-ratio: 4/3; overflow: hidden; background: var(--paper-warm, #ece4d6); }',
    '.xf-grid img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.5s ease; }',
    '.xf-grid button:hover img { transform: scale(1.04); }',
    '.xf-grid button:focus-visible { outline: 1px solid var(--ink-soft); outline-offset: 2px; }',
    '.xf-dlg { border: 0; padding: 0; background: transparent; max-width: 94vw; max-height: 92vh; margin: auto; }',
    '.xf-dlg::backdrop { background: rgba(20,16,12,0.88); }',
    '.xf-dlg img { max-width: 94vw; max-height: 84vh; display: block; cursor: zoom-out; }',
    '.xf-dlg p { font-family: var(--serif); font-style: italic; font-size: 1rem; color: rgba(246,242,234,0.85); text-align: center; margin-top: 0.75rem; }',
    '@media (max-width: 600px) { .xf-grid { grid-template-columns: repeat(2, 1fr); } }',
    '@media (prefers-reduced-motion: reduce) { .xf-grid button:hover img { transform: none; } }'
  ].join('\n');
  document.head.appendChild(css);

  host.className = 'xf';
  host.innerHTML = '<p class="xf-label">Meer van de dag</p><div class="xf-grid"></div>';
  var grid = host.querySelector('.xf-grid');

  var dlg = document.createElement('dialog');
  dlg.className = 'xf-dlg';
  dlg.innerHTML = '<img alt=""><p></p>';
  dlg.addEventListener('click', function () { dlg.close(); });
  document.body.appendChild(dlg);

  lijst.forEach(function (f) {
    var src = typeof f === 'string' ? f : f.src;
    var bij = typeof f === 'string' ? '' : (f.bij || '');
    var b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', 'Foto vergroten' + (bij ? ': ' + bij : ''));
    var img = document.createElement('img');
    img.src = 'images/' + src;
    img.alt = bij;
    img.loading = 'lazy';
    img.onerror = function () {
      b.remove();
      if (!grid.children.length) host.remove();
    };
    b.appendChild(img);
    b.addEventListener('click', function () {
      dlg.querySelector('img').src = img.src;
      dlg.querySelector('img').alt = bij;
      dlg.querySelector('p').textContent = bij;
      if (dlg.showModal) dlg.showModal(); else window.open(img.src);
    });
    grid.appendChild(b);
  });
})();
