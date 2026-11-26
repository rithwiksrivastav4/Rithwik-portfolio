import { useEffect, useLayoutEffect, useRef, useState } from "react";

const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const THEMES = {
  dark: {
    "--mb-surface": "linear-gradient(180deg, #16161c 0%, #111116 100%)",
    "--mb-edge": "rgba(255, 255, 255, 0.08)",
    "--mb-highlight": "rgba(255, 255, 255, 0.05)",
    "--mb-shadow": "0 18px 36px -24px rgba(0, 0, 0, 0.75), 0 6px 14px -10px rgba(0, 0, 0, 0.55)",
    "--mb-tile": "linear-gradient(180deg, #21212a 0%, #18181f 100%)",
    "--mb-tile-edge": "rgba(255, 255, 255, 0.08)",
    "--mb-tile-highlight": "rgba(255, 255, 255, 0.06)",
    "--mb-tile-shadow": "0 4px 10px -4px rgba(0, 0, 0, 0.55)",
    "--mb-well": "rgba(255, 255, 255, 0.03)",
    "--mb-well-edge": "rgba(255, 255, 255, 0.07)",
    "--mb-ink": "#f8fafc",
    "--mb-muted": "rgba(203, 213, 225, 0.78)",
    "--mb-faint": "rgba(203, 213, 225, 0.35)",
    "--mb-line": "rgba(255, 255, 255, 0.12)",
    "--mb-focus": "rgba(129, 140, 248, 0.75)",
    "--mb-glow-alpha": 0.42,
    "--mb-spot-alpha": 0.06,
  },
  light: {
    "--mb-surface": "linear-gradient(180deg, #ffffff 0%, #fafafa 100%)",
    "--mb-edge": "rgba(15, 23, 42, 0.08)",
    "--mb-highlight": "rgba(255, 255, 255, 1)",
    "--mb-shadow": "0 1px 3px rgba(15, 23, 42, 0.04), 0 14px 30px -20px rgba(15, 23, 42, 0.12)",
    "--mb-tile": "linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)",
    "--mb-tile-edge": "rgba(15, 23, 42, 0.08)",
    "--mb-tile-highlight": "rgba(255, 255, 255, 1)",
    "--mb-tile-shadow": "0 2px 8px -4px rgba(15, 23, 42, 0.1)",
    "--mb-well": "rgba(15, 23, 42, 0.025)",
    "--mb-well-edge": "rgba(15, 23, 42, 0.07)",
    "--mb-ink": "#0f172a",
    "--mb-muted": "#475569",
    "--mb-faint": "rgba(71, 85, 105, 0.35)",
    "--mb-line": "rgba(15, 23, 42, 0.09)",
    "--mb-focus": "rgba(79, 70, 229, 0.65)",
    "--mb-glow-alpha": 0.38,
    "--mb-spot-alpha": 0.045,
  },
};

const INK = { dark: [129, 140, 248], light: [79, 70, 229] };
const MIN_CELL = 240;
const MIN_PAIR = 260;
const STAGGER = 65;

const ROOT_CLASS =
  "magic-bento relative box-border grid w-full [grid-auto-flow:row_dense] text-[color:var(--mb-ink)] [-webkit-tap-highlight-color:transparent]";
const CELL_CLASS = "magic-bento__cell relative min-h-0 min-w-0 [--mb-delay:0ms]";
const CARD_CLASS =
  "magic-bento__card group relative box-border isolate flex h-full w-full flex-col overflow-hidden rounded-[var(--mb-radius)] text-[color:var(--mb-ink)] no-underline outline-none [background:var(--mb-surface)] [box-shadow:var(--mb-shadow)] transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 focus-visible:[box-shadow:var(--mb-shadow),0_0_0_2px_var(--mb-focus)]";
const LIGHT_CLASS = "pointer-events-none absolute inset-0 z-[1] rounded-[inherit]";
const RIM_CLASS =
  "pointer-events-none absolute inset-0 z-[3] rounded-[inherit] [box-shadow:inset_0_0_0_1px_var(--mb-edge),inset_0_1px_0_var(--mb-highlight)]";
const BORDER_CLASS = "pointer-events-none absolute inset-0 z-[4] box-border rounded-[inherit] p-px";
const CONTENT_CLASS = "relative z-[2] box-border flex min-h-0 flex-1 flex-col gap-3.5 p-[var(--mb-pad)]";
const HEADER_CLASS =
  "flex min-w-0 items-center justify-between gap-2 text-[11.5px] leading-4 font-mono font-semibold text-[color:var(--mb-muted)]";
const ICON_CLASS =
  "grid h-9 w-9 flex-none place-items-center rounded-lg bg-blue-50 text-blue-700 border border-blue-200/80 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800/70 transition-colors duration-250 group-hover:bg-blue-700 group-hover:text-white group-hover:border-blue-700";
const LABEL_CLASS = "overflow-hidden text-ellipsis whitespace-nowrap uppercase tracking-wider text-[10.5px]";
const VISUAL_CLASS = "relative flex min-h-[118px] flex-1 flex-col justify-center";
const TEXT_CLASS = "mt-auto flex flex-col gap-1.5 pt-1";
const TITLE_CLASS =
  "m-0 text-[16px] leading-6 font-bold tracking-[-0.015em] text-[color:var(--mb-ink)] group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors duration-200";
const DESCRIPTION_CLASS = "m-0 text-[13.5px] leading-[1.55] text-[color:var(--mb-muted)]";

const FALLOFF = [1, 0.92, 0.72, 0.45, 0.2, 0.06, 0];

const glowStops = (alpha, weight) =>
  `${FALLOFF.map(
    (fall, index) => `rgba(var(--mb-glow-rgb), calc(var(${alpha}) * var(${weight}, 0) * ${fall})) ${index * 16}%`
  ).join(", ")}, rgba(var(--mb-glow-rgb), 0) 100%`;

const LIGHT_STYLE = {
  background: `radial-gradient(var(--mb-spot-size) circle at var(--mb-x, -999px) var(--mb-y, -999px), ${glowStops(
    "--mb-spot-alpha",
    "--mb-hot"
  )})`,
};

const BORDER_STYLE = {
  background: `radial-gradient(var(--mb-border-size) circle at var(--mb-x, -999px) var(--mb-y, -999px), ${glowStops(
    "--mb-glow-alpha",
    "--mb-near"
  )})`,
  WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
  WebkitMaskComposite: "xor",
  mask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)",
};

const STYLE = `
.magic-bento[data-intro] .magic-bento__cell {
  opacity: 0;
  transform: translate3d(0, 18px, 0);
}
.magic-bento[data-intro] .magic-bento__cell[data-state='in'] {
  opacity: 1;
  transform: none;
  transition:
    opacity 500ms cubic-bezier(0.22, 1, 0.36, 1) var(--mb-delay),
    transform 560ms cubic-bezier(0.22, 1, 0.36, 1) var(--mb-delay);
}
`;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const parseRgb = (value) => {
  if (!value) return null;
  const text = String(value).trim();
  const hex = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(text);
  if (hex) {
    const full = hex[1].length === 3 ? hex[1].replace(/./g, (d) => d + d) : hex[1];
    return [0, 2, 4].map((index) => parseInt(full.slice(index, index + 2), 16));
  }
  return null;
};

const MagicBento = ({
  items = [],
  columns = 3,
  rowHeight = 235,
  gap = 16,
  radius = 20,
  theme = "light",
  glowColor = "#4f46e5",
  enableBorderGlow = true,
  enableSpotlight = true,
  spotlightRadius = 320,
  intro = true,
  disableAnimations = false,
  onItemClick,
  className = "",
  style,
}) => {
  const rootRef = useRef(null);
  const cellRefs = useRef([]);
  const cardRefs = useRef([]);
  const engineRef = useRef(null);
  const [cols, setCols] = useState(Math.max(1, Math.round(columns)));

  const palette = theme === "dark" ? "dark" : "light";
  const glow = parseRgb(glowColor) ?? INK[palette];
  const settings = {
    items,
    columns: Math.max(1, Math.round(columns)),
    gap: Math.max(0, gap),
    enableBorderGlow,
    enableSpotlight,
    spotlightRadius: Math.max(40, spotlightRadius),
    intro,
    disableAnimations,
    onItemClick,
    glow,
  };
  const settingsRef = useRef(settings);
  settingsRef.current = settings;

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const coarse = window.matchMedia?.("(pointer: coarse)").matches ?? false;
    const motion = !settingsRef.current.disableAnimations && !reduced;
    const playIntro = motion && settingsRef.current.intro;

    if (motion) root.dataset.motion = "";
    else delete root.dataset.motion;
    if (playIntro) root.dataset.intro = "";
    else delete root.dataset.intro;

    const pointer = { x: -1e5, y: -1e5, inside: false };
    const light = { x: -1e5, y: -1e5, near: 0, ready: false };
    const states = [];
    let rects = [];
    let bounds = null;
    let dirty = true;
    let raf = 0;
    let last = 0;
    let visible = true;
    let entered = !playIntro;
    let settleTimer = 0;

    const stateFor = (index) => {
      if (!states[index]) {
        states[index] = { hot: 0, active: false, written: {} };
      }
      return states[index];
    };

    const write = (element, state, name, value) => {
      if (state.written[name] === value) return;
      state.written[name] = value;
      element.style.setProperty(name, value);
    };

    const measure = () => {
      dirty = false;
      bounds = root.getBoundingClientRect();
      rects = cellRefs.current.map((cell) => (cell ? cell.getBoundingClientRect() : null));
    };

    const frame = (now) => {
      raf = 0;
      if (coarse || !visible || document.hidden) return;
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      if (dirty) measure();
      const s = settingsRef.current;
      const cards = cardRefs.current;
      let busy = false;

      const margin = s.spotlightRadius * 0.5;
      const near =
        pointer.inside &&
        bounds &&
        pointer.x > bounds.left - margin &&
        pointer.x < bounds.right + margin &&
        pointer.y > bounds.top - margin &&
        pointer.y < bounds.bottom + margin
          ? 1
          : 0;

      if (!light.ready && near) {
        light.x = pointer.x;
        light.y = pointer.y;
        light.ready = true;
      }

      const follow = 1 - Math.exp(-dt / 0.06);
      light.x += (pointer.x - light.x) * follow;
      light.y += (pointer.y - light.y) * follow;
      const fade = 1 - Math.exp(-dt / (near > light.near ? 0.14 : 0.38));
      light.near += (near - light.near) * fade;
      if (Math.abs(near - light.near) < 0.002) light.near = near;
      else busy = true;
      if (Math.abs(pointer.x - light.x) + Math.abs(pointer.y - light.y) > 0.4) busy = true;

      cards.forEach((card, index) => {
        const rect = rects[index];
        if (!card || !rect) return;
        const state = stateFor(index);
        const lx = light.x - rect.left;
        const ly = light.y - rect.top;
        const px = pointer.x - rect.left;
        const py = pointer.y - rect.top;
        const inside = pointer.inside && entered && px >= 0 && py >= 0 && px <= rect.width && py <= rect.height;

        if (inside !== state.active) {
          state.active = inside;
          if (inside) card.dataset.active = "";
          else delete card.dataset.active;
        }

        const hotTarget = inside && s.enableSpotlight ? 1 : 0;
        state.hot += (hotTarget - state.hot) * (1 - Math.exp(-dt / (hotTarget > state.hot ? 0.14 : 0.32)));
        if (Math.abs(hotTarget - state.hot) < 0.002) state.hot = hotTarget;
        else busy = true;

        write(card, state, "--mb-x", `${lx.toFixed(1)}px`);
        write(card, state, "--mb-y", `${ly.toFixed(1)}px`);
        write(card, state, "--mb-near", (s.enableBorderGlow ? light.near : 0).toFixed(3));
        write(card, state, "--mb-hot", state.hot.toFixed(3));
      });

      if (busy && visible && !document.hidden) raf = requestAnimationFrame(frame);
    };

    const wake = () => {
      if (raf || !visible || coarse || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const onPointerMove = (event) => {
      if (event.pointerType !== "mouse") return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.inside = true;
      wake();
    };

    const onPointerOut = (event) => {
      if (event.relatedTarget) return;
      pointer.inside = false;
      wake();
    };

    const onScroll = () => {
      dirty = true;
      if (pointer.inside) wake();
    };

    const resizeObserver = new ResizeObserver(() => {
      const s = settingsRef.current;
      const width = root.clientWidth;
      const cell = (count) => (width - s.gap * (count - 1)) / count;
      const next = cell(s.columns) >= MIN_CELL ? s.columns : s.columns >= 2 && cell(2) >= MIN_PAIR ? 2 : 1;
      setCols(next);
      dirty = true;
      wake();
    });
    resizeObserver.observe(root);

    const enter = () => {
      entered = true;
      let order = 0;
      cellRefs.current.forEach((cell) => {
        if (!cell) return;
        cell.style.setProperty("--mb-delay", `${order++ * STAGGER}ms`);
        cell.dataset.state = "in";
      });
      if (dirty) measure();
      settleTimer = window.setTimeout(() => {
        cellRefs.current.forEach((cell) => cell?.style.setProperty("--mb-delay", "0ms"));
      }, order * STAGGER + 650);
      wake();
    };

    let gate = null;
    if (playIntro && typeof IntersectionObserver !== "undefined") {
      gate = new IntersectionObserver(
        (entries, observer) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          observer.disconnect();
          enter();
        },
        { threshold: 0.1 }
      );
      gate.observe(root);
    } else {
      cellRefs.current.forEach((cell) => {
        if (!cell) return;
        cell.style.setProperty("--mb-delay", "0ms");
        cell.dataset.state = "in";
      });
    }

    const visibility =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver((entries) => {
            visible = entries.some((entry) => entry.isIntersecting);
            if (visible) {
              dirty = true;
              wake();
            }
          });
    visibility?.observe(root);

    const onVisibilityChange = () => {
      if (!document.hidden && visible) wake();
    };

    if (!coarse) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true, capture: true });
      window.addEventListener("resize", onScroll, { passive: true });
      document.addEventListener("pointerout", onPointerOut);
      document.addEventListener("visibilitychange", onVisibilityChange);
    }

    engineRef.current = {
      sync: () => {
        cellRefs.current.forEach((cell) => {
          if (!cell || (!entered && playIntro)) return;
          if (cell.dataset.state !== "in") {
            cell.style.setProperty("--mb-delay", "0ms");
            cell.dataset.state = "in";
          }
        });
        dirty = true;
        wake();
      },
    };

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(settleTimer);
      gate?.disconnect();
      visibility?.disconnect();
      resizeObserver.disconnect();
      if (!coarse) {
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("scroll", onScroll, { capture: true });
        window.removeEventListener("resize", onScroll);
        document.removeEventListener("pointerout", onPointerOut);
        document.removeEventListener("visibilitychange", onVisibilityChange);
      }
      engineRef.current = null;
    };
  }, []);

  useIsomorphicLayoutEffect(() => {
    engineRef.current?.sync();
  }, [items, cols, rowHeight, gap, radius, enableSpotlight, enableBorderGlow]);

  const corner = Math.max(0, radius);
  const span = Math.max(1, cols);

  cellRefs.current.length = items.length;
  cardRefs.current.length = items.length;

  return (
    <div
      ref={rootRef}
      className={`${ROOT_CLASS} ${className}`.trim()}
      data-motion={disableAnimations ? undefined : ""}
      data-intro={intro && !disableAnimations ? "" : undefined}
      style={{
        ...THEMES[palette],
        "--mb-glow-rgb": glow.join(", "),
        "--mb-radius": `${corner}px`,
        "--mb-pad": `${Math.round(clamp(corner * 1.1, 18, 24))}px`,
        "--mb-spot-size": `${Math.max(40, spotlightRadius)}px`,
        "--mb-border-size": `${Math.round(Math.max(40, spotlightRadius) * 0.8)}px`,
        gridTemplateColumns: `repeat(${span}, minmax(0, 1fr))`,
        gridAutoRows: `minmax(${rowHeight}px, auto)`,
        gap: `${Math.max(0, gap)}px`,
        ...style,
      }}
    >
      <style>{STYLE}</style>
      {items.map((item, index) => {
        const entry = item ?? {};
        const colSpan = Math.min(span, Math.max(1, Math.round(entry.colSpan ?? 1)));
        const rowSpan = Math.max(1, Math.round(entry.rowSpan ?? 1));
        return (
          <div
            key={entry.id ?? entry.title ?? index}
            ref={(element) => {
              cellRefs.current[index] = element;
            }}
            className={CELL_CLASS}
            style={{
              gridColumn: `span ${colSpan}`,
              gridRow: `span ${rowSpan}`,
            }}
          >
            <article
              ref={(element) => {
                cardRefs.current[index] = element;
              }}
              className={CARD_CLASS}
              onClick={onItemClick ? () => onItemClick(entry, index) : undefined}
            >
              {enableSpotlight && <span className={LIGHT_CLASS} style={LIGHT_STYLE} />}
              <div className={CONTENT_CLASS}>
                {(entry.icon || entry.label) && (
                  <div className={HEADER_CLASS}>
                    <div className="flex items-center gap-2.5 min-w-0">
                      {entry.icon && <span className={ICON_CLASS}>{entry.icon}</span>}
                      {entry.label && <span className={LABEL_CLASS}>{entry.label}</span>}
                    </div>
                    {entry.badge && (
                      <span className="shrink-0 rounded-md border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900 px-2 py-0.5 text-[10.5px] font-mono font-semibold text-slate-600 dark:text-slate-300">
                        {entry.badge}
                      </span>
                    )}
                  </div>
                )}

                {entry.visual && (
                  <div className={VISUAL_CLASS} aria-hidden="true">
                    {entry.visual}
                  </div>
                )}

                {(entry.title || entry.description) && (
                  <div className={TEXT_CLASS}>
                    {entry.title && <h3 className={TITLE_CLASS}>{entry.title}</h3>}
                    {entry.description && <p className={DESCRIPTION_CLASS}>{entry.description}</p>}
                  </div>
                )}
              </div>
              <span className={RIM_CLASS} />
              <span className={BORDER_CLASS} style={BORDER_STYLE} />
            </article>
          </div>
        );
      })}
    </div>
  );
};

export default MagicBento;
