// Hero der Startseite: ein Agenten-Zeiger baut den Inhalt sichtbar auf.
// Der Inhalt (h1, Satz, Knoepfe, Fenster) steht immer im HTML und im Layout; der Ablauf
// aendert nur opacity und transform. Ohne JS, mit prefers-reduced-motion und beim zweiten
// Besuch der Sitzung steht sofort der Endzustand.
//
// Ablauf (rund 3 s): Das Fenster mit der Aufnahme ist sofort gemalt und wird an seinen Platz
// gezogen, dann Name tippen, Satz einrasten, zwei Knoepfe setzen, "Fertig" klicken. Zum Schluss
// zieht sich der Zeiger in den Punkt des Logos zurueck.

type Rect = { x: number; y: number; w: number; h: number };
const CANCEL = Symbol('cancel');
const SEEN_KEY = 'hero-built';

export function initHero() {
  const root = document.documentElement;
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  // Base.astro-Ausfallsicherung: fehlt dieses Flag nach dem Laden, faellt js-build wieder weg.
  (window as typeof window & { __hero?: boolean }).__hero = true;
  if (!hero) { root.classList.remove('js-build'); return; }

  const q = <T extends HTMLElement>(sel: string) => hero.querySelector<T>(sel);
  const part = (name: string) => q<HTMLElement>(`[data-build="${name}"]`);
  const h1 = part('name'), text = part('text'), win = part('win'), btn1 = part('btn1'), btn2 = part('btn2');
  const bar = q<HTMLButtonElement>('.win-bar');
  const chip = q<HTMLElement>('[data-hero-chip]');
  const skip = q<HTMLButtonElement>('[data-hero-skip]');
  const replay = q<HTMLButtonElement>('[data-hero-replay]');
  const phs = q<HTMLElement>('[data-hero-phs]');
  const guide = q<HTMLElement>('.guide'), caret = q<HTMLElement>('.caret');
  const frame = q<HTMLElement>('.frame'), meas = q<HTMLElement>('.meas');
  const agent = q<HTMLElement>('.agent');
  if (!h1 || !text || !win || !btn1 || !btn2 || !bar || !chip || !skip || !replay || !phs || !guide || !caret || !frame || !meas || !agent) {
    root.classList.remove('js-build');
    return;
  }

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const lines = [...frame.querySelectorAll<HTMLElement>('i')];
  const knobs = [...frame.querySelectorAll<HTMLElement>('b')];
  const built = [h1, text, win, btn1, btn2];
  const h1Html = h1.innerHTML;
  const name = h1.textContent?.replace(/\s+/g, ' ').trim() ?? '';

  let runId = 0;
  let building = false;
  let bend = 1;
  let frameT = 0;
  let guideT = 0;
  let lastW = hero.clientWidth;
  const pos = { x: 0, y: 0 };
  let off = { x: 0, y: 0 };

  const rel = (el: Element): Rect => {
    const a = el.getBoundingClientRect(), h = hero.getBoundingClientRect();
    return { x: a.left - h.left, y: a.top - h.top, w: a.width, h: a.height };
  };
  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const setAgent = (x: number, y: number, scale = 1) => {
    pos.x = x; pos.y = y;
    agent.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${scale.toFixed(3)})`;
  };

  // rAF laeuft nur waehrend einer Bewegung; bei verstecktem Tab pausiert der Browser ihn von selbst.
  const tween = (dur: number, fn: (t: number) => void, id: number) =>
    new Promise<void>((res, rej) => {
      let t0 = 0;
      const f = (now: number) => {
        if (id !== runId) { rej(CANCEL); return; }
        if (!t0) t0 = now;
        const t = Math.min(1, Math.max(0, (now - t0) / dur));
        fn(t);
        if (t < 1) requestAnimationFrame(f); else res();
      };
      requestAnimationFrame(f);
    });
  const wait = (ms: number, id: number) =>
    new Promise<void>((res, rej) => { setTimeout(() => (id === runId ? res() : rej(CANCEL)), ms); });
  const moveTo = (x: number, y: number, dur: number, id: number) => {
    const x0 = pos.x, y0 = pos.y, dx = x - x0, dy = y - y0, d = Math.hypot(dx, dy) || 1;
    bend = -bend;
    // leichter Bogen statt gerader Linie, abwechselnd nach links und rechts
    const cx = (x0 + x) / 2 + (-dy / d) * d * 0.16 * bend, cy = (y0 + y) / 2 + (dx / d) * d * 0.16 * bend;
    return tween(dur, (t) => {
      const e = ease(t), u = 1 - e;
      setAgent(u * u * x0 + 2 * u * e * cx + e * e * x, u * u * y0 + 2 * u * e * cy + e * e * y);
    }, id);
  };
  const click = async (id: number) => {
    agent.classList.add('down');
    await wait(110, id);
    agent.classList.remove('down');
  };

  const drawFrame = (x: number, y: number, w: number, h: number, label?: string) => {
    lines[0].style.transform = `translate(${x}px,${y}px) scale(${w},1)`;
    lines[1].style.transform = `translate(${x}px,${y + h - 1}px) scale(${w},1)`;
    lines[2].style.transform = `translate(${x}px,${y}px) scale(1,${h})`;
    lines[3].style.transform = `translate(${x + w - 1}px,${y}px) scale(1,${h})`;
    knobs[0].style.transform = `translate(${x - 3.5}px,${y - 3.5}px)`;
    knobs[1].style.transform = `translate(${x + w - 3.5}px,${y - 3.5}px)`;
    knobs[2].style.transform = `translate(${x - 3.5}px,${y + h - 3.5}px)`;
    knobs[3].style.transform = `translate(${x + w - 3.5}px,${y + h - 3.5}px)`;
    meas.style.transform = `translate(${x}px,${y + h + 8}px)`;
    meas.textContent = label ?? `${Math.round(w)} x ${Math.round(h)}`;
  };
  const frameOn = () => { clearTimeout(frameT); frame.classList.add('on'); };
  const frameOff = (delay = 0) => {
    clearTimeout(frameT);
    if (delay) frameT = window.setTimeout(() => frame.classList.remove('on'), delay);
    else frame.classList.remove('on');
  };
  const flashGuide = (x: number, y: number, len: number, vertical: boolean) => {
    clearTimeout(guideT);
    guide.style.transform = `translate(${x}px,${y}px) scale(${vertical ? 1 : len},${vertical ? len : 1})`;
    guide.classList.add('on');
    guideT = window.setTimeout(() => guide.classList.remove('on'), 420);
  };
  const applyWin = () => { win.style.transform = off.x || off.y ? `translate(${off.x}px,${off.y}px)` : ''; };

  const remember = () => { try { sessionStorage.setItem(SEEN_KEY, '1'); } catch { /* Speicher gesperrt: dann eben jedes Mal */ } };

  // Endzustand herstellen. Aendert kein Layout: alle Teile standen schon an ihrem Platz.
  const finish = () => {
    building = false;
    root.classList.remove('js-build');
    h1.innerHTML = h1Html;
    h1.removeAttribute('aria-label');
    built.forEach((el) => el.classList.remove('is-in'));
    text.style.transform = '';
    off = { x: 0, y: 0 };
    applyWin();
    phs.textContent = '';
    frameOff();
    caret.classList.remove('on');
    guide.classList.remove('on');
    agent.classList.remove('down');
    chip.classList.remove('on', 'done');
    const hadFocus = document.activeElement === skip;
    skip.hidden = true;
    replay.hidden = reduced.matches;
    if (hadFocus && !replay.hidden) replay.focus();
    remember();
  };
  const hideAgent = () => agent.classList.remove('on');

  // Der Zeiger faehrt in den Punkt des Logos und verschwindet dort.
  const retreat = async (id: number) => {
    const dot = document.querySelector<SVGElement>('[data-agent-home]');
    const target = dot ? rel(dot) : { x: pos.x, y: -40, w: 0, h: 0 };
    const x0 = pos.x, y0 = pos.y, x1 = target.x + target.w / 2 - 2, y1 = target.y + target.h / 2 - 2;
    await tween(450, (t) => {
      const e = ease(t);
      setAgent(x0 + (x1 - x0) * e, y0 + (y1 - y0) * e, 1 - 0.55 * e);
    }, id);
    hideAgent();
    if (dot) {
      dot.classList.remove('is-home');
      void dot.getBoundingClientRect(); // Animation neu ansetzen
      dot.classList.add('is-home');
    }
  };

  const build = () => {
    const id = ++runId;
    building = true;
    root.classList.add('js-build');
    built.forEach((el) => el.classList.remove('is-in'));
    off = { x: 0, y: 0 };
    win.style.transform = '';
    text.style.transform = '';
    chip.classList.remove('done');
    chip.classList.add('on');
    frameOff();
    caret.classList.remove('on');
    skip.hidden = false;
    if (document.activeElement === replay) skip.focus();
    replay.hidden = true;

    // Das Fenster ist von Anfang an gemalt (groesster Inhalt, LCP) und steht nur versetzt daneben.
    // Den Versatz gibt das CSS vor (.js-build .win), hier wird er nur ausgelesen.
    const m = new DOMMatrixReadOnly(getComputedStyle(win).transform);
    const wx = m.m41, wy = m.m42;
    win.style.transform = `translate(${wx}px,${wy}px)`;

    // Name in Buchstaben zerlegen; fuer Screenreader bleibt er als Ganzes lesbar
    h1.setAttribute('aria-label', name);
    const chars: HTMLElement[] = [];
    h1.querySelectorAll<HTMLElement>('.l').forEach((line) => {
      const word = line.textContent ?? '';
      line.textContent = '';
      line.setAttribute('aria-hidden', 'true');
      for (const c of word) {
        const s = document.createElement('span');
        s.className = 'ch';
        s.textContent = c;
        line.appendChild(s);
        chars.push(s);
      }
    });

    // Gestrichelte Platzhalter zeigen, wohin die Teile kommen. Gemessen wird vor jedem Schritt neu:
    // kommt eine Schrift erst waehrend des Ablaufs an, stimmen die Rahmen trotzdem.
    const keys = ['name', 'text', 'win', 'btn1', 'btn2'] as const;
    const els = { name: h1, text, win, btn1, btn2 };
    const ph = {} as Record<(typeof keys)[number], HTMLElement>;
    phs.textContent = '';
    keys.forEach((k) => {
      const d = document.createElement('div');
      d.className = 'ph off';
      const label = els[k].dataset.label;
      if (label) d.appendChild(document.createElement('span')).textContent = label;
      phs.appendChild(d);
      ph[k] = d;
    });
    const measure = () => {
      const R = { name: rel(h1), text: rel(text), win: rel(win), btn1: rel(btn1), btn2: rel(btn2), chip: rel(chip) };
      // rel() misst samt transform: das Fenster zaehlt an seinem Zielplatz
      const t = new DOMMatrixReadOnly(getComputedStyle(win).transform);
      R.win.x -= t.m41; R.win.y -= t.m42;
      keys.forEach((k) => {
        const r = R[k];
        ph[k].style.cssText = `left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px`;
        const s = ph[k].firstElementChild as HTMLElement | null;
        if (s) s.hidden = r.h <= 40;
      });
      return R;
    };

    const H = rel(hero), pad = 6;
    let R = measure();
    setAgent(H.w + 30, R.win.y + wy + R.win.h * 0.3);
    agent.classList.add('on');

    (async () => {
      // 1. Zum Fenster fliegen. Die Schriften bekommen dafuer hoechstens 300 ms (siehe fontsReady).
      const gx = R.win.w * 0.5, gy = 22;
      await Promise.all([moveTo(R.win.x + wx + gx, R.win.y + wy + gy, 320, id), fontsReady]);
      if (id !== runId) throw CANCEL;
      R = measure();
      keys.forEach((k) => ph[k].classList.remove('off'));
      // 2. Fenster an der Titelleiste an seinen Platz ziehen, rastet ein
      let w = R.win;
      drawFrame(w.x + wx, w.y + wy, w.w, w.h);
      frameOn();
      agent.classList.add('down');
      await wait(40, id);
      let fit = false;
      await tween(340, (t) => {
        let k = 1 - ease(t);
        if (k * Math.hypot(wx, wy) < 7) k = 0;
        if (k === 0 && !fit) {
          fit = true;
          ph.win.classList.add('off');
          win.classList.add('is-in'); // Titel und Fensterknoepfe erscheinen
          flashGuide(w.x, w.y + w.h, w.w, false);
        }
        win.style.transform = `translate(${wx * k}px,${wy * k}px)`;
        drawFrame(w.x + wx * k, w.y + wy * k, w.w, w.h);
        setAgent(w.x + wx * k + gx, w.y + wy * k + gy);
      }, id);
      win.style.transform = '';
      agent.classList.remove('down');
      await wait(40, id);
      frameOff();
      // 3. Auswahlrahmen fuer den Namen aufziehen
      R = measure();
      const n = R.name;
      await moveTo(n.x - pad, n.y - pad, 220, id);
      frameOn();
      agent.classList.add('down');
      await tween(200, (t) => {
        const e = ease(t), fw = (n.w + pad * 2) * e, fh = (n.h + pad * 2) * e;
        drawFrame(n.x - pad, n.y - pad, fw, fh);
        setAgent(n.x - pad + fw, n.y - pad + fh);
      }, id);
      agent.classList.remove('down');
      // 4. Name tippen
      ph.name.classList.add('off');
      h1.classList.add('is-in');
      caret.classList.add('on');
      for (const ch of chars) {
        ch.classList.add('on');
        const c = rel(ch);
        caret.style.transform = `translate(${c.x + c.w + 2}px,${c.y + c.h * 0.1}px) scale(1,${c.h * 0.8})`;
        await wait(18 + Math.random() * 12, id);
      }
      await wait(40, id);
      caret.classList.remove('on');
      frameOff();
      // 5. Satz an seinen Platz ziehen, rastet ein
      R = measure();
      const s = R.text, ox = Math.min(64, H.w * 0.08), oy = 40;
      text.style.transform = `translate(${ox}px,${oy}px)`;
      text.classList.add('is-in');
      drawFrame(s.x + ox - pad, s.y + oy - pad, s.w + pad * 2, s.h + pad * 2);
      const tx = s.w * 0.34, ty = s.h * 0.5;
      await moveTo(s.x + ox + tx, s.y + oy + ty, 160, id);
      await wait(30, id);
      frameOn();
      agent.classList.add('down');
      let snapped = false;
      await tween(280, (t) => {
        let k = 1 - ease(t);
        if (k * Math.hypot(ox, oy) < 9) k = 0;
        if (k === 0 && !snapped) {
          snapped = true;
          ph.text.classList.add('off');
          flashGuide(R.name.x, R.name.y, s.y + s.h - R.name.y, true);
        }
        text.style.transform = `translate(${ox * k}px,${oy * k}px)`;
        drawFrame(s.x + ox * k - pad, s.y + oy * k - pad, s.w + pad * 2, s.h + pad * 2);
        setAgent(s.x + ox * k + tx, s.y + oy * k + ty);
      }, id);
      text.style.transform = '';
      agent.classList.remove('down');
      await wait(40, id);
      frameOff();
      // 6. Zwei Knoepfe setzen
      R = measure();
      let b = R.btn1;
      await moveTo(b.x + b.w * 0.5, b.y + b.h * 0.55, 150, id);
      await wait(40, id);
      btn1.classList.add('is-in');
      ph.btn1.classList.add('off');
      await click(id);
      b = R.btn2;
      await moveTo(b.x + b.w * 0.5, b.y + b.h * 0.55, 120, id);
      await wait(30, id);
      btn2.classList.add('is-in');
      ph.btn2.classList.add('off');
      await click(id);
      // 7. "Fertig" klicken, dann zurueck ins Logo
      const c2 = R.chip;
      await moveTo(c2.x + c2.w * 0.6, c2.y + c2.h * 0.55, 200, id);
      await wait(60, id);
      chip.classList.add('done');
      await click(id);
      await wait(120, id);
      finish();
      await retreat(++runId);
    })().catch((e) => {
      if (e !== CANCEL) { finish(); hideAgent(); }
    });
  };

  const abort = () => { runId++; finish(); hideAgent(); };
  skip.addEventListener('click', abort);
  // Waehrend des Aufbaus sind Teile noch unsichtbar: landet der Fokus im Hero, steht sofort alles da.
  hero.addEventListener('focusin', (e) => { if (building && e.target !== skip) abort(); });
  replay.addEventListener('click', () => { if (!building && !reduced.matches) build(); });

  // Fenster verschieben: Zeiger (Titelleiste, mit Maus auch das Bild) oder Pfeiltasten auf der Titelleiste
  let drag: { id: number; sx: number; sy: number } | null = null;
  const limits = () => {
    const h = hero.getBoundingClientRect(), w = win.getBoundingClientRect();
    const hx = w.left - h.left - off.x, hy = w.top - h.top - off.y, m = 6;
    return {
      hx, hy, w: w.width, h: w.height, H: h.height,
      minX: Math.min(0, m - hx), maxX: Math.max(0, h.width - w.width - hx - m),
      minY: Math.min(0, m - hy), maxY: Math.max(0, h.height - w.height - hy - m),
    };
  };
  const moveWin = (nx: number, ny: number, snap: boolean) => {
    const L = limits(), was = off.x || off.y;
    nx = Math.max(L.minX, Math.min(L.maxX, nx));
    ny = Math.max(L.minY, Math.min(L.maxY, ny));
    if (snap && Math.abs(nx) < 10 && Math.abs(ny) < 10) { nx = 0; ny = 0; }
    off = { x: Math.round(nx), y: Math.round(ny) };
    applyWin();
    drawFrame(L.hx + off.x, L.hy + off.y, L.w, L.h, `x ${Math.round(L.hx + off.x)}  y ${Math.round(L.hy + off.y)}`);
    frameOn();
    // zurueck am Ausgangsplatz: kurze Hilfslinie als Bestaetigung
    if (was && !off.x && !off.y) flashGuide(L.hx, 0, L.H, true);
  };
  win.addEventListener('pointerdown', (e) => {
    if (building || e.button > 0) return;
    if (e.pointerType !== 'mouse' && !(e.target as Element).closest('.win-bar')) return;
    drag = { id: e.pointerId, sx: e.clientX - off.x, sy: e.clientY - off.y };
    try { win.setPointerCapture(e.pointerId); } catch { /* aelterer Browser: Ziehen endet am Fensterrand */ }
    win.classList.add('dragging');
    moveWin(off.x, off.y, false);
  });
  const endDrag = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    drag = null;
    win.classList.remove('dragging');
    frameOff(700);
  };
  win.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    // Taste ausserhalb losgelassen, ohne dass pointerup ankam
    if (e.buttons === 0) { endDrag(e); return; }
    moveWin(e.clientX - drag.sx, e.clientY - drag.sy, true);
  });
  win.addEventListener('pointerup', endDrag);
  win.addEventListener('pointercancel', endDrag);
  win.addEventListener('lostpointercapture', endDrag);
  win.addEventListener('dragstart', (e) => e.preventDefault());
  const home = () => { if (building) return; moveWin(0, 0, false); frameOff(700); };
  // detail 0 = Tastatur (Eingabe/Leertaste), ein Mausklick soll das Fenster nicht zuruecksetzen
  bar.addEventListener('click', (e) => { if (e.detail === 0) home(); });
  win.addEventListener('dblclick', home);
  bar.addEventListener('keydown', (e) => {
    if (building) return;
    const st = e.shiftKey ? 48 : 24;
    let dx = 0, dy = 0;
    if (e.key === 'ArrowLeft') dx = -st;
    else if (e.key === 'ArrowRight') dx = st;
    else if (e.key === 'ArrowUp') dy = -st;
    else if (e.key === 'ArrowDown') dy = st;
    else return;
    e.preventDefault();
    moveWin(off.x + dx, off.y + dy, true);
    frameOff(900);
  });
  bar.addEventListener('blur', () => { if (!drag && !building) frameOff(); });

  // Groessenaenderung: sauber in den Endzustand, das Fenster zurueck an seinen Platz
  if ('ResizeObserver' in window) {
    new ResizeObserver(() => {
      const w = hero.clientWidth;
      if (w === lastW) return;
      lastW = w;
      if (building) { runId++; finish(); }
      hideAgent();
      off = { x: 0, y: 0 };
      applyWin();
      frameOff();
    }).observe(hero);
  }

  // Die Schriften von Name und Fliesstext bekommen hoechstens 300 ms; der Ablauf beginnt sofort
  // mit dem Fenster und misst die Textrahmen erst danach.
  const font = (el: Element, weight: number) => `${weight} 1em ${getComputedStyle(el).fontFamily.split(',')[0]}`;
  const fontsReady: Promise<unknown> = document.fonts?.load
    ? Promise.race([
        Promise.all([document.fonts.load(font(h1, 700)), document.fonts.load(font(text, 400))]).catch(() => {}),
        new Promise((r) => setTimeout(r, 300)),
      ])
    : Promise.resolve();

  // Nur bauen, wenn der Hero auch zu sehen ist: kein Sprungziel in der Adresse, nicht weggescrollt.
  const visible = () => {
    const r = hero.getBoundingClientRect();
    return r.top < innerHeight * 0.5 && r.bottom > Math.min(r.height, innerHeight) * 0.5;
  };
  if (!root.classList.contains('js-build') || reduced.matches || location.hash || !visible()) finish();
  else { try { build(); } catch { abort(); } }
}
