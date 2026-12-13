// MX Royale: vier Aufnahmen als Fensterstapel. Die oberste Karte fliegt nach vorn weg und
// reiht sich hinten ein. Bedienung ueber die zwei Knoepfe, Klick auf die oberste Karte oder
// die Pfeiltasten, solange der Fokus im Stapel liegt.
export function initMxStack() {
  document.querySelectorAll<HTMLElement>('[data-mx-stack]').forEach((col) => {
    const cards = [...col.querySelectorAll<HTMLElement>('.card')];
    const count = col.querySelector<HTMLElement>('[data-mx-count]');
    const cap = col.querySelector<HTMLElement>('[data-mx-cap]');
    const next = col.querySelector<HTMLButtonElement>('[data-mx-next]');
    const prev = col.querySelector<HTMLButtonElement>('[data-mx-prev]');
    if (!cards.length || !count || !cap || !next || !prev) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const order = cards.map((_, i) => i);
    let busy = false;

    const layout = () => {
      cards.forEach((c, i) => {
        const p = order.indexOf(i);
        c.dataset.pos = String(p);
        if (p) c.setAttribute('aria-hidden', 'true'); else c.removeAttribute('aria-hidden');
      });
      // nur bei echtem Wechsel schreiben: der Bereich ist aria-live und soll beim Laden nichts ansagen
      const now = `${order[0] + 1} / ${cards.length}`, label = cards[order[0]].dataset.cap ?? '';
      if (count.textContent !== now) count.textContent = now;
      if (cap.textContent !== label) cap.textContent = label;
    };
    const forward = () => {
      if (busy) return;
      const top = cards[order[0]];
      const done = () => { order.push(order.shift()!); top.classList.remove('leaving'); layout(); busy = false; };
      if (reduced.matches) { done(); return; }
      busy = true;
      top.classList.add('leaving');
      setTimeout(done, 190);
    };
    const back = () => { if (busy) return; order.unshift(order.pop()!); layout(); };

    next.addEventListener('click', forward);
    prev.addEventListener('click', back);
    col.querySelector('.stack')?.addEventListener('click', (e) => {
      const c = (e.target as Element).closest<HTMLElement>('.card');
      if (c?.dataset.pos === '0') forward();
    });
    col.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); forward(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); back(); }
    });
    layout();
  });
}
