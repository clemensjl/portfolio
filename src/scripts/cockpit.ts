// Mini-Cockpit im Agent-Deck-Bereich: drei Sessions, deren Terminals getaktet nachlaufen.
// Eine stellt eine Rueckfrage als Dialog; die Antwort landet im Terminal und die Session
// arbeitet weiter. Laeuft nur, solange der Bereich sichtbar, der Tab im Vordergrund und nicht
// pausiert ist (Knopf in der Kopfleiste; mit prefers-reduced-motion beginnt es pausiert).
// Texte kommen als JSON aus der Komponente (src/i18n), hier steht nur das Verhalten.
import type { Cockpit, CockpitLine } from '../i18n/de';

type State = 'a' | 'b' | 'f';
interface Session {
  queue: CockpitLine[];
  i: number;
  state: State;
  asks: boolean;
  asked: boolean;
  activity: number[];
  timer: number;
  typing: number;
  parked: boolean;
}

const COLS = 14;
const ROWS = 6;

export function initCockpit() {
  const deck = document.querySelector<HTMLElement>('[data-cockpit]');
  const data = deck?.querySelector<HTMLScriptElement>('script[type="application/json"]');
  if (!deck || !data) return;
  const text = JSON.parse(data.textContent ?? '{}') as Cockpit;

  const main = deck.querySelector<HTMLElement>('.deck-main')!;
  const status = deck.querySelector<HTMLElement>('[data-deck-status]')!;
  const ask = deck.querySelector<HTMLElement>('[data-deck-ask]')!;
  const live = deck.querySelector<HTMLElement>('[data-deck-live]')!;
  const tablist = deck.querySelector<HTMLElement>('[role="tablist"]')!;
  const tabs = [...deck.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const panels = [...deck.querySelectorAll<HTMLElement>('[role="tabpanel"]')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const css = getComputedStyle(deck);
  const color = { off: css.getPropertyValue('--dot').trim(), on: css.getPropertyValue('--text').trim(), now: css.getPropertyValue('--agent').trim() };

  let sessions: Session[] = [];
  const pause = deck.querySelector<HTMLButtonElement>('[data-deck-pause]');
  let inView = false;
  let paused = false;
  const running = () => inView && !document.hidden && !paused;

  const fresh = (k: number): Session => ({
    queue: [...text.sessions[k].lines], i: 0, state: 'a', asks: !!text.sessions[k].ask, asked: false,
    activity: new Array(COLS).fill(0), timer: 0, typing: 0, parked: true,
  });

  // Aktivitaetsspalten: je Schritt eine neue Spalte rechts, die juengste in Agent-Blau
  function drawActivity(k: number) {
    const c = tabs[k].querySelector<HTMLCanvasElement>('canvas');
    const x = c?.getContext('2d');
    if (!c || !x) return;
    const s = sessions[k], d = Math.min(window.devicePixelRatio || 1, 2);
    if (c.width !== COLS * 6 * d) { c.width = COLS * 6 * d; c.height = ROWS * 6 * d; }
    x.setTransform(d, 0, 0, d, 0, 0);
    x.clearRect(0, 0, COLS * 6, ROWS * 6);
    for (let col = 0; col < COLS; col++) {
      for (let row = 0; row < ROWS; row++) {
        const on = row < s.activity[col];
        x.beginPath();
        x.arc(col * 6 + 3, ROWS * 6 - 3 - row * 6, on ? 2.1 : 0.9, 0, Math.PI * 2);
        x.fillStyle = !on ? color.off : col === COLS - 1 && s.state === 'a' ? color.now : color.on;
        x.fill();
      }
    }
  }
  const pushActivity = (k: number, v: number) => {
    const s = sessions[k];
    s.activity.push(v);
    s.activity.shift();
    drawActivity(k);
  };

  function setState(k: number, state: State) {
    sessions[k].state = state;
    tabs[k].dataset.state = state;
    tabs[k].querySelector('.tab-state-text')!.textContent = text.states[state];
    drawActivity(k);
    const n = { a: 0, b: 0, f: 0 };
    sessions.forEach((s) => n[s.state]++);
    const parts: string[] = [];
    if (n.a) parts.push(`${n.a} ${n.a === 1 ? text.sum.a1 : text.sum.aN}`);
    if (n.b) parts.push(`${n.b} ${text.sum.b}`);
    if (n.f) parts.push(`${n.f} ${text.sum.f}`);
    status.textContent = parts.join(', ');
  }

  function addLine(k: number, kind: CockpitLine[0] | 'a', value: string) {
    const s = sessions[k], p = panels[k];
    const el = document.createElement('div');
    el.className = `ln ${kind}`;
    const lead = document.createElement('span');
    if (kind === 'c') { lead.className = 'pr'; lead.textContent = '$'; }
    else if (kind === 'a') { lead.className = 'pr'; lead.textContent = '>'; }
    else lead.className = 'pk';
    const body = document.createElement('span');
    el.append(lead, body);
    p.appendChild(el);
    if (kind === 'c' && !reduced.matches) {
      let i = 0;
      clearInterval(s.typing);
      s.typing = window.setInterval(() => {
        if (paused) return;
        i += 1;
        body.textContent = value.slice(0, i);
        if (i >= value.length) { clearInterval(s.typing); s.typing = 0; }
      }, 24);
    } else {
      body.textContent = value;
    }
    p.scrollTop = p.scrollHeight;
  }

  const later = (k: number, ms: number) => {
    const s = sessions[k];
    clearTimeout(s.timer);
    s.timer = window.setTimeout(() => step(k), ms);
  };

  function showAsk(k: number) {
    sessions[k].asked = true;
    setState(k, 'b');
    pushActivity(k, 0);
    ask.hidden = false;
    main.style.setProperty('--ask-h', `${ask.offsetHeight}px`);
    main.classList.add('asking');
    panels.forEach((p) => { p.scrollTop = p.scrollHeight; });
    live.textContent = text.ask.live;
  }

  function step(k: number) {
    const s = sessions[k];
    s.timer = 0;
    if (!running()) { s.parked = true; return; }
    const line = s.queue[s.i];
    if (!line) {
      if (s.asks && !s.asked) showAsk(k);
      else { setState(k, 'f'); pushActivity(k, 0); }
      return;
    }
    s.i += 1;
    const [kind, value] = line;
    addLine(k, kind, value);
    pushActivity(k, kind === 'c' ? 6 : kind === 'o' ? 2 + ((s.i * 3) % 4) : 4);
    later(k, (kind === 'c' && !reduced.matches ? value.length * 24 : 0) + 850 + ((s.i * 37 + k * 11) % 6) * 130);
  }

  // Sessions, die wegen Unsichtbarkeit geparkt wurden, wieder anschieben
  function resume() {
    if (!running()) return;
    sessions.forEach((s, k) => {
      if (s.parked && s.state === 'a') { s.parked = false; later(k, s.i === 0 ? 400 + k * 900 : 500); }
    });
  }

  function restart() {
    sessions.forEach((s) => { clearTimeout(s.timer); clearInterval(s.typing); });
    sessions = text.sessions.map((_, k) => fresh(k));
    ask.hidden = true;
    main.classList.remove('asking');
    live.textContent = '';
    panels.forEach((p, k) => {
      p.textContent = '';
      const head = document.createElement('div');
      head.className = 'term-head';
      head.textContent = `${text.sessions[k].agent}, ${text.sessions[k].project}`;
      p.appendChild(head);
    });
    sessions.forEach((_, k) => setState(k, 'a'));
    resume();
  }

  function select(k: number, focus: boolean) {
    tabs.forEach((t, i) => {
      const on = i === k;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      panels[i].hidden = !on;
    });
    panels[k].scrollTop = panels[k].scrollHeight;
    if (focus) tabs[k].focus();
  }

  tabs.forEach((t, k) => {
    t.addEventListener('click', () => select(k, false));
    t.addEventListener('keydown', (e) => {
      const n = tabs.length;
      let to = -1;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') to = (k + 1) % n;
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') to = (k + n - 1) % n;
      else if (e.key === 'Home') to = 0;
      else if (e.key === 'End') to = n - 1;
      if (to >= 0) { e.preventDefault(); select(to, true); }
    });
  });

  ask.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLButtonElement>('button[data-answer]');
    const k = sessions.findIndex((s) => s.state === 'b');
    if (!b || k < 0) return;
    const a = Number(b.dataset.answer) as 0 | 1;
    ask.hidden = true;
    main.classList.remove('asking');
    live.textContent = '';
    sessions[k].queue.push(...text.ask.branches[a]);
    // Der Knopf verschwindet: Fokus geht auf die Session, die jetzt weiterarbeitet
    select(k, true);
    addLine(k, 'a', text.ask.answers[a]);
    setState(k, 'a');
    sessions[k].parked = false;
    later(k, 700);
  });
  deck.querySelector('[data-deck-restart]')?.addEventListener('click', restart);
  const setPaused = (on: boolean) => {
    paused = on;
    deck.classList.toggle('is-paused', on);
    if (pause) {
      pause.setAttribute('aria-pressed', String(on));
      pause.textContent = (on ? pause.dataset.resume : pause.dataset.pause) ?? '';
    }
    resume();
  };
  pause?.addEventListener('click', () => setPaused(!paused));

  // Unter 900px liegen die Tabs nebeneinander
  const narrow = matchMedia('(max-width: 900px)');
  const orient = () => tablist.setAttribute('aria-orientation', narrow.matches ? 'horizontal' : 'vertical');
  narrow.addEventListener('change', orient);
  orient();

  restart();
  if (reduced.matches) setPaused(true);
  new IntersectionObserver((entries) => {
    inView = entries[entries.length - 1].isIntersecting;
    resume();
  }, { threshold: 0.2 }).observe(deck);
  document.addEventListener('visibilitychange', resume);
}
