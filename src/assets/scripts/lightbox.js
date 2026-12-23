// Rozkliknutí obrázků v článku na celou obrazovku.
// Zavření: Esc, křížek nebo klik na obrázek. Listování: tlačítka a šipky.
(function () {
    const links = Array.from(document.querySelectorAll('.figure-zoom'));
    if (!links.length || !window.HTMLDialogElement) return;

    const labels = document.documentElement.lang === 'cs'
        ? { dialog: 'Obrázek na celou obrazovku', prev: 'Předchozí', next: 'Další', close: 'Zavřít' }
        : { dialog: 'Full-screen image', prev: 'Previous', next: 'Next', close: 'Close' };

    const dialog = document.createElement('dialog');
    dialog.className = 'lightbox';
    dialog.setAttribute('aria-label', labels.dialog);
    dialog.innerHTML = `
        <div class="lightbox-bar">
            <span class="lightbox-count" aria-live="polite"></span>
            <button type="button" data-action="prev" aria-label="${labels.prev}">←</button>
            <button type="button" data-action="next" aria-label="${labels.next}">→</button>
            <button type="button" data-action="close" aria-label="${labels.close}">×</button>
        </div>
        <img alt="">
        <p class="lightbox-caption"></p>`;
    document.body.append(dialog);

    const image = dialog.querySelector('img');
    const caption = dialog.querySelector('.lightbox-caption');
    const count = dialog.querySelector('.lightbox-count');
    const prev = dialog.querySelector('[data-action="prev"]');
    const next = dialog.querySelector('[data-action="next"]');
    let current = 0;

    prev.hidden = next.hidden = count.hidden = links.length < 2;

    function show(index) {
        current = (index + links.length) % links.length;
        const link = links[current];
        const figcaption = link.parentElement.querySelector('figcaption');
        image.src = link.href;
        image.alt = link.querySelector('img').alt;
        caption.textContent = figcaption ? figcaption.textContent : '';
        count.textContent = `${current + 1} / ${links.length}`;
    }

    links.forEach((link, index) => {
        link.addEventListener('click', event => {
            // Otevření v nové kartě (Ctrl/Cmd + klik) necháváme prohlížeči
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            show(index);
            dialog.showModal();
        });
    });

    prev.addEventListener('click', () => show(current - 1));
    next.addEventListener('click', () => show(current + 1));
    dialog.querySelector('[data-action="close"]').addEventListener('click', () => dialog.close());
    image.addEventListener('click', () => dialog.close());

    dialog.addEventListener('keydown', event => {
        if (links.length < 2) return;
        if (event.key === 'ArrowLeft') show(current - 1);
        if (event.key === 'ArrowRight') show(current + 1);
    });
})();
