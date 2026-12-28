(() => {
    const controls = document.getElementById('archive-controls');
    const list = document.getElementById('archive-list');
    const searchInput = document.getElementById('archive-filter');
    const sortBtn = document.getElementById('archive-sort');
    const countEl = document.getElementById('archive-count');
    const emptyEl = document.getElementById('archive-empty');

    if (!controls || !list || !searchInput || !sortBtn) return;

    controls.hidden = false;

    const yearBtns = Array.from(controls.querySelectorAll('.year-btn'));
    const items = Array.from(list.querySelectorAll('.archive-row'));
    let activeYear = 'all';
    let order = 'asc';

    const applySort = () => {
        const ordered = order === 'desc' ? [...items].reverse() : items;
        list.append(...ordered);
        sortBtn.dataset.order = order;
        sortBtn.textContent = order === 'desc' ? '↓ Sortieren' : '↑ Sortieren';
    };

    const applyFilter = () => {
        const query = searchInput.value.trim().toLowerCase();
        let visible = 0;

        for (const item of items) {
            const matchesYear = activeYear === 'all' || item.dataset.year === activeYear;
            const matchesQuery = !query || item.textContent.toLowerCase().includes(query);
            const show = matchesYear && matchesQuery;
            item.hidden = !show;
            if (show) visible += 1;
        }

        if (countEl) {
            if (visible === items.length) {
                countEl.textContent = `${items.length} Sitzungen`;
            } else if (visible === 1) {
                countEl.textContent = '1 Sitzung';
            } else {
                countEl.textContent = `${visible} von ${items.length} Sitzungen`;
            }
        }

        if (emptyEl) emptyEl.hidden = visible > 0;
    };

    yearBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            activeYear = btn.dataset.year || 'all';
            yearBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
            applyFilter();
        });
    });

    searchInput.addEventListener('input', applyFilter);

    sortBtn.addEventListener('click', () => {
        order = order === 'desc' ? 'asc' : 'desc';
        applySort();
    });
})();
