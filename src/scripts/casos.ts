/**
 * Los casos a fondo (src/components/Casos.astro): cada «Ver caso» abre la
 * ventana de su proyecto sobre la página, sin ir a otra.
 *
 * - Abrir: la ventana crece desde la tarjeta hasta ocupar la pantalla y la
 *   captura vuela de la tarjeta a su sitio; el título sube palabra a palabra.
 * - Dentro: scroll suave propio (Lenis), una línea azul con el avance, un
 *   índice con marcador y cada apartado que se enciende al llegar.
 * - «Siguiente caso»: el nuevo sube desde abajo, sin pasar por la página.
 * - Cerrar (Esc, la cruz o al volver atrás en el móvil): vuelve a la tarjeta.
 *
 * El enlace a cada caso es la página con #caso-<proyecto>, o /caso/<proyecto>
 * para compartirlo donde se quita el # (LinkedIn): las dos lo abren al llegar.
 * Con «reducir movimiento» se abre y se cierra sin animación.
 */
import gsap from 'gsap';
import Lenis from 'lenis';

const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile = matchMedia('(max-width: 760px)');
const dialogs = [...document.querySelectorAll<HTMLDialogElement>('dialog[data-case]')];

type State = { lenis: Lenis | null; io: IntersectionObserver[]; tl: gsap.core.Timeline | null; off: (() => void)[] };
const state = new Map<HTMLDialogElement, State>();
let busy = false;

// En /caso/<proyecto> la dirección sigue al caso abierto (/caso/inbox…) y al
// cerrar vuelve a la portada; en la portada, el caso va tras el # (#caso-inbox)
const home = location.pathname.replace(/caso\/[^/]+\/?$/, '');
const casePage = home !== location.pathname;
const caseUrl = (id: string) => (casePage ? `${home}caso/${id.replace(/^caso-/, '')}/` : `#${id}`);
// ES/EN llevan al mismo caso en el otro idioma, o a la portada si no hay ninguno abierto
const syncLang = (path: string) => {
    if (!casePage) return;
    document.querySelectorAll<HTMLAnchorElement>('.nav-lang a').forEach((a) => {
        a.href = (a.hreflang === 'en' ? '/en/' : '/') + path;
    });
};

const cardOf = (id: string) => document.querySelector<HTMLElement>(`[data-pcard] [data-case-open="${id}"]`)?.closest<HTMLElement>('[data-pcard]') ?? null;
const inView = (r: DOMRect) => r.bottom > 0 && r.top < innerHeight && r.width > 0;
const insetOf = (r: DOMRect, radius: number) =>
    `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px round ${radius}px)`;
const FULL = 'inset(0px 0px 0px 0px round 0px)';
const BELOW = 'inset(100% 0px 0px 0px round 0px)';

// ---------- Cifras que cuentan hasta su valor (solo números puros) ----------
function countUp(dialog: HTMLDialogElement, tl: gsap.core.Timeline, at: number) {
    dialog.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
        const raw = el.dataset.count ?? '';
        if (!/^\d[\d.,]*$/.test(raw)) return;
        const sep = raw.includes('.') ? '.' : raw.includes(',') ? ',' : '';
        const target = Number(raw.replace(/[.,]/g, ''));
        if (!target) return;
        const fmt = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, sep);
        const o = { n: 0 };
        tl.fromTo(o, { n: 0 }, { n: target, duration: 1.4, ease: 'expo.out', onUpdate: () => { el.textContent = fmt(o.n); } }, at);
    });
}

// ---------- Lo que pasa dentro: scroll, avance, índice y entradas ----------
function mount(dialog: HTMLDialogElement) {
    const scroll = dialog.querySelector<HTMLElement>('[data-case-scroll]')!;
    const content = dialog.querySelector<HTMLElement>('[data-case-content]')!;
    const progress = dialog.querySelector<HTMLElement>('[data-case-progress]');
    const bar = dialog.querySelector<HTMLElement>('.case-bar');
    const s: State = { lenis: null, io: [], tl: null, off: [] };
    state.set(dialog, s);
    scroll.scrollTop = 0;

    // Scroll suave dentro de la ventana, como en la página
    if (!reduce) {
        s.lenis = new Lenis({ wrapper: scroll, content, lerp: 0.11, wheelMultiplier: 0.95 });
        const raf = (time: number) => s.lenis?.raf(time * 1000);
        gsap.ticker.add(raf);
        s.off.push(() => gsap.ticker.remove(raf));
    }

    const onScroll = () => {
        const max = scroll.scrollHeight - scroll.clientHeight;
        progress?.style.setProperty('--p', String(max > 0 ? scroll.scrollTop / max : 0));
    };
    scroll.addEventListener('scroll', onScroll, { passive: true });
    s.off.push(() => scroll.removeEventListener('scroll', onScroll));
    onScroll();

    // Índice: el marcador baja hasta el apartado que se está leyendo
    const list = dialog.querySelector<HTMLElement>('.case-index ol');
    const links = [...dialog.querySelectorAll<HTMLAnchorElement>('[data-case-link]')];
    list?.style.setProperty('--rows', String(links.length));
    const setActive = (i: number) => {
        list?.style.setProperty('--at', String(i));
        links.forEach((a, k) => a.classList.toggle('is-on', k === i));
    };
    setActive(0);
    const secs = [...dialog.querySelectorAll<HTMLElement>('[data-case-sec]')];
    const spy = new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(secs.indexOf(e.target as HTMLElement)); });
    }, { root: scroll, rootMargin: '-35% 0px -60% 0px' });
    secs.forEach((sec) => spy.observe(sec));
    s.io.push(spy);

    links.forEach((a) => {
        const go = (e: MouseEvent) => {
            const target = dialog.querySelector<HTMLElement>(`#${a.dataset.caseLink}`);
            if (!target) return;
            e.preventDefault();
            e.stopImmediatePropagation();
            const offset = -(bar?.offsetHeight ?? 0);
            if (s.lenis) s.lenis.scrollTo(target, { offset, duration: 1.3 });
            else scroll.scrollTo({ top: target.offsetTop + offset, behavior: reduce ? 'auto' : 'smooth' });
        };
        a.addEventListener('click', go, true);
        s.off.push(() => a.removeEventListener('click', go, true));
    });

    // Cada apartado, cada decisión y la cadena se encienden al entrar
    if (!reduce) {
        const reveal = new IntersectionObserver((entries, obs) => {
            entries.forEach((e) => {
                if (!e.isIntersecting) return;
                e.target.classList.add('is-in');
                obs.unobserve(e.target);
            });
        }, { root: scroll, rootMargin: '0px 0px -14% 0px', threshold: 0.15 });
        dialog.querySelectorAll('[data-case-sec], [data-case-dec], [data-case-flow]').forEach((el) => reveal.observe(el));
        s.io.push(reveal);
    } else {
        dialog.querySelectorAll('[data-case-sec], [data-case-dec], [data-case-flow]').forEach((el) => el.classList.add('is-in'));
    }

    // En el móvil la cadena va en vertical: su línea acaba en el último nodo
    const fitFlow = () => {
        dialog.querySelectorAll<HTMLElement>('[data-case-flow]').forEach((flow) => {
            const line = flow.querySelector<HTMLElement>('.case-flow-line');
            const last = flow.querySelector<HTMLElement>('li:last-child');
            if (!line || !last) return;
            line.style.setProperty('--flow-h', mobile.matches ? `${last.offsetTop}px` : '');
        });
    };
    fitFlow();
    addEventListener('resize', fitFlow);
    s.off.push(() => removeEventListener('resize', fitFlow));
}

function unmount(dialog: HTMLDialogElement) {
    const s = state.get(dialog);
    if (!s) return;
    s.tl?.kill();
    s.io.forEach((o) => o.disconnect());
    s.off.forEach((fn) => fn());
    s.lenis?.destroy();
    state.delete(dialog);
    // La próxima vez, todo vuelve a entrar
    dialog.querySelectorAll('.is-in').forEach((el) => el.classList.remove('is-in'));
    const panel = dialog.querySelector<HTMLElement>('[data-case-panel]');
    const els = dialog.querySelectorAll<HTMLElement>('[data-case-panel], [data-case-content], [data-case-shot], .case-title .w > span, [data-case-in], .case-bar');
    gsap.set(els, { clearProps: 'all' });
    if (panel) panel.style.clipPath = '';
}

// ---------- Entrada del contenido (común a abrir y a «Siguiente caso») ----------
function intro(dialog: HTMLDialogElement, tl: gsap.core.Timeline, at: number, shotFrom?: DOMRect | null) {
    const shot = dialog.querySelector<HTMLElement>('[data-case-shot]');
    const words = dialog.querySelectorAll('.case-title .w > span');
    const items = dialog.querySelectorAll('.case-hero [data-case-in]');
    const bar = dialog.querySelector('.case-bar');

    if (shot && shotFrom && inView(shotFrom)) {
        // La captura sale de donde estaba en la tarjeta y se coloca en su sitio
        const to = shot.getBoundingClientRect();
        tl.fromTo(shot, {
            x: shotFrom.left - to.left, y: shotFrom.top - to.top,
            scaleX: shotFrom.width / to.width, scaleY: shotFrom.height / to.height,
        }, { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: 1.15, ease: 'expo.inOut' }, 0);
    } else if (shot) {
        tl.fromTo(shot, { y: 60, opacity: 0, rotationX: 12, transformPerspective: 1200 }, { y: 0, opacity: 1, rotationX: 0, duration: 1.2, ease: 'expo.out' }, at);
    }
    tl.fromTo(bar, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: 'power2.out' }, at);
    tl.fromTo(words, { yPercent: 110 }, { yPercent: 0, duration: 1.15, ease: 'expo.out', stagger: 0.06 }, at + 0.05);
    tl.fromTo(items, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'expo.out', stagger: 0.06 }, at + 0.2);
    countUp(dialog, tl, at + 0.45);
}

// ---------- Abrir ----------
function open(dialog: HTMLDialogElement, opts: { from?: HTMLElement | null; replace?: HTMLDialogElement } = {}) {
    if (dialog.open) return;
    const card = opts.from?.closest<HTMLElement>('[data-pcard]') ?? null;
    const cardRect = card?.querySelector('.pcard-inner')?.getBoundingClientRect() ?? null;
    const shotRect = card?.querySelector('.pcard-shot')?.getBoundingClientRect() ?? null;
    const radius = card ? parseFloat(getComputedStyle(card.querySelector('.pcard-inner')!).borderTopLeftRadius) || 24 : 0;

    root.classList.add('case-open');
    if (!opts.replace) document.dispatchEvent(new CustomEvent('case:open'));
    dialog.showModal();
    mount(dialog);
    history.replaceState(history.state, '', caseUrl(dialog.id) + (casePage ? location.search : ''));
    syncLang(`caso/${dialog.id.replace(/^caso-/, '')}/`);

    if (reduce) {
        opts.replace?.close();
        root.classList.add('case-covered');
        return;
    }
    const panel = dialog.querySelector<HTMLElement>('[data-case-panel]')!;
    const s = state.get(dialog)!;
    // Se puede cerrar en cuanto la ventana ocupa la pantalla, aunque el
    // contenido siga entrando
    busy = true;
    const tl = gsap.timeline();
    s.tl = tl;
    const ready = () => { busy = false; panel.style.clipPath = ''; root.classList.add('case-covered'); };

    if (opts.replace) {
        // «Siguiente caso»: el nuevo sube desde abajo sobre el anterior
        tl.fromTo(panel, { clipPath: BELOW }, { clipPath: FULL, duration: 1, ease: 'expo.inOut' }, 0);
        tl.add(() => { opts.replace?.close(); ready(); }, 1);
        intro(dialog, tl, 0.45);
    } else {
        const from = cardRect && inView(cardRect) ? insetOf(cardRect, radius) : BELOW;
        tl.fromTo(panel, { clipPath: from }, { clipPath: FULL, duration: 0.95, ease: 'expo.inOut', onComplete: ready }, 0);
        intro(dialog, tl, 0.42, cardRect && inView(cardRect) ? shotRect : null);
    }
}

// ---------- Cerrar ----------
function close(dialog: HTMLDialogElement) {
    if (!dialog.open || busy) return;
    if (reduce) { dialog.close(); return; }
    // La página vuelve a pintarse antes de que la ventana se encoja hacia ella
    root.classList.remove('case-covered');
    const panel = dialog.querySelector<HTMLElement>('[data-case-panel]')!;
    const content = dialog.querySelector<HTMLElement>('[data-case-content]')!;
    const scroll = dialog.querySelector<HTMLElement>('[data-case-scroll]')!;
    const inner = cardOf(dialog.id)?.querySelector<HTMLElement>('.pcard-inner');
    const r = inner?.getBoundingClientRect();
    const toCard = r && inView(r);
    const radius = inner ? parseFloat(getComputedStyle(inner).borderTopLeftRadius) || 24 : 0;

    state.get(dialog)?.lenis?.stop();
    busy = true;
    const tl = gsap.timeline({ onComplete: () => { busy = false; dialog.close(); } });
    state.get(dialog)!.tl = tl;
    tl.to(content, { opacity: 0, y: scroll.scrollTop < 40 ? 0 : -30, duration: 0.35, ease: 'power2.in' }, 0);
    tl.fromTo(panel, { clipPath: FULL }, { clipPath: toCard ? insetOf(r!, radius) : BELOW, duration: 0.8, ease: 'expo.inOut' }, 0.05);
}

// ---------- Eventos ----------
dialogs.forEach((dialog) => {
    // Esc: con la misma animación que la cruz
    dialog.addEventListener('cancel', (e) => { e.preventDefault(); close(dialog); });
    dialog.addEventListener('close', () => {
        unmount(dialog);
        if (!dialogs.some((d) => d.open)) {
            root.classList.remove('case-open', 'case-covered');
            document.dispatchEvent(new CustomEvent('case:close'));
            if (casePage) { history.replaceState(history.state, '', home + location.search); syncLang(''); }
            else if (location.hash === `#${dialog.id}`) history.replaceState(history.state, '', location.pathname + location.search);
        }
    });
    dialog.querySelector('[data-case-close]')?.addEventListener('click', (e) => { e.preventDefault(); close(dialog); });

    const next = dialog.querySelector<HTMLElement>('[data-case-next]');
    next?.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.getElementById(next.dataset.caseNext!) as HTMLDialogElement | null;
        if (!target || busy) return;
        state.get(dialog)?.lenis?.stop();
        if (reduce) { open(target, { replace: dialog }); return; }
        // El caso actual se aparta hacia arriba mientras sube el siguiente
        const content = dialog.querySelector<HTMLElement>('[data-case-content]');
        gsap.to(content, { y: -80, opacity: 0.25, duration: 0.9, ease: 'expo.inOut' });
        open(target, { replace: dialog });
    });

    // El vídeo de la demo se abre por encima del caso: el scroll del caso se para
    dialog.querySelectorAll('a[data-video]').forEach((a) => a.addEventListener('click', () => {
        const s = state.get(dialog);
        s?.lenis?.stop();
        document.querySelector('.vdialog')?.addEventListener('close', () => s?.lenis?.start(), { once: true });
    }));
});

// «Ver caso» en las tarjetas
document.querySelectorAll<HTMLElement>('[data-case-open]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
        const dialog = document.getElementById(btn.dataset.caseOpen!) as HTMLDialogElement | null;
        if (!dialog) return;
        e.preventDefault();
        if (busy) return;
        open(dialog, { from: btn });
    });
});

// Llegando con #caso-… o a /caso/<proyecto>: se abre ese caso
const fromHash = () => {
    const d = dialogs.find((x) => `#${x.id}` === location.hash || x.id === root.dataset.caso);
    if (d && !d.open) open(d);
};
if (document.readyState === 'complete') fromHash();
else addEventListener('load', fromHash, { once: true });
