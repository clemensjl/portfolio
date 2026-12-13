// agentfenster: vier Ansichten als Tabs. Der gewaehlte Tab blendet seine Aufnahme ein und zeigt
// den Text dazu. Der Zeiger auf dem Desktop des Agenten laeuft nur, solange der Bereich sichtbar ist.
export function initAgentfenster() {
  document.querySelectorAll<HTMLElement>('[data-af]').forEach((root) => {
    const tabs = [...root.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
    const panels = [...root.querySelectorAll<HTMLElement>('[role="tabpanel"]')];
    const shots = [...root.querySelectorAll<HTMLImageElement>('[data-af-shot]')];

    const select = (k: number, focus: boolean) => {
      tabs.forEach((t, i) => {
        const on = i === k;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        if (panels[i]) panels[i].hidden = !on;
        if (shots[i]) {
          shots[i].classList.toggle('on', on);
          if (on) shots[i].removeAttribute('aria-hidden'); else shots[i].setAttribute('aria-hidden', 'true');
        }
      });
      if (focus) tabs[k].focus();
    };
    tabs.forEach((t, k) => {
      t.addEventListener('click', () => select(k, false));
      t.addEventListener('keydown', (e) => {
        const n = tabs.length;
        let to = -1;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') to = (k + 1) % n;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') to = (k + n - 1) % n;
        else if (e.key === 'Home') to = 0;
        else if (e.key === 'End') to = n - 1;
        if (to >= 0) { e.preventDefault(); select(to, true); }
      });
    });

    const sync = (inView: boolean) => root.classList.toggle('is-live', inView && !document.hidden);
    let seen = false;
    new IntersectionObserver((entries) => {
      seen = entries[entries.length - 1].isIntersecting;
      sync(seen);
    }, { threshold: 0.2 }).observe(root);
    document.addEventListener('visibilitychange', () => sync(seen));
  });
}
