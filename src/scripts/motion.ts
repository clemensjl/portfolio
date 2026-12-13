// Scroll-Engine der Seite. Bewusst ohne Bibliothek und ohne scroll-Listener:
// alles haengt an IntersectionObserver, kontinuierliche Effekte laufen ueber
// CSS scroll-driven animations (siehe global.css, @supports animation-timeline).
//
// Drei Aufgaben:
//  1. [data-reveal]      -> bekommt .is-in, sobald es in den Viewport kommt (einmalig)
//  2. [data-preview]     -> bekommt .is-live, solange es sichtbar ist (Dauer-Animationen pausieren sonst)
//  3. [data-autoplay]    -> Vorschau schaltet ihre vier Schritte selbst durch, solange sie sichtbar ist
// Die Inszenierungen der Startseite haben eigene Module (hero-agent, cockpit, mx-stack, agentfenster).

function initReveal() {
  const els = document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)');
  if (!els.length) return;
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -12% 0px', threshold: 0.01 },
  );
  els.forEach((el) => io.observe(el));
}

function initLive() {
  const els = document.querySelectorAll<HTMLElement>('[data-preview]');
  if (!els.length) return;
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) e.target.classList.toggle('is-live', e.isIntersecting);
    },
    { threshold: 0.2 },
  );
  els.forEach((el) => io.observe(el));
}

// Schritte 1 bis 3 der Desktop-Vorschauen tragen data-src/data-srcset und werden erst geholt,
// wenn die Vorschau nahe kommt (grosszuegiger rootMargin, damit beim Schrittwechsel nichts fehlt).
function initLazyShots() {
  const els = document.querySelectorAll<HTMLElement>('[data-preview]');
  if (!els.length) return;
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        e.target.querySelectorAll<HTMLImageElement>('img[data-src]').forEach((img) => {
          if (img.dataset.srcset) img.srcset = img.dataset.srcset;
          img.src = img.dataset.src!;
          img.removeAttribute('data-src');
          img.removeAttribute('data-srcset');
        });
      }
    },
    { rootMargin: '900px 0px' },
  );
  els.forEach((el) => io.observe(el));
}

function initAutoplay() {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll<HTMLElement>('[data-autoplay]').forEach((host) => {
    const preview = host.querySelector<HTMLElement>('[data-preview]');
    if (!preview) return;
    let timer: number | undefined;
    let held = false; // Zeiger oder Fokus auf der Kachel: nichts unter der Hand umschalten

    const sync = () => {
      const run = preview.classList.contains('is-live') && !document.hidden && !held && !reduce.matches;
      if (run && timer === undefined) {
        timer = window.setInterval(() => {
          preview.dataset.step = String((Number(preview.dataset.step ?? 0) + 1) % 4);
        }, 3200);
      } else if (!run && timer !== undefined) {
        clearInterval(timer);
        timer = undefined;
      }
    };

    new MutationObserver(sync).observe(preview, { attributes: true, attributeFilter: ['class'] });
    document.addEventListener('visibilitychange', sync);
    reduce.addEventListener('change', sync);
    for (const [on, off] of [['pointerenter', 'pointerleave'], ['focusin', 'focusout']] as const) {
      host.addEventListener(on, () => { held = true; sync(); });
      host.addEventListener(off, () => { held = false; sync(); });
    }
    sync();
  });
}

export function initMotion() {
  // Base.astro nimmt html.js wieder weg, wenn dieses Flag nach dem Laden fehlt.
  (window as typeof window & { __motion?: boolean }).__motion = true;
  document.documentElement.classList.add('js');
  initReveal();
  initLive();
  initLazyShots();
  initAutoplay();
}
