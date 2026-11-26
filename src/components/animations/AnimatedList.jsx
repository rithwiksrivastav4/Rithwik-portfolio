import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { Award } from "lucide-react";

const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const THEMES = {
  dark: {
    "--al-frame": "rgba(17, 24, 39, 0.92)",
    "--al-frame-edge": "rgba(255, 255, 255, 0.12)",
    "--al-frame-highlight": "rgba(255, 255, 255, 0.04)",
    "--al-frame-shadow": "none",
    "--al-tile": "transparent",
    "--al-tile-edge": "rgba(255, 255, 255, 0.1)",
    "--al-tile-highlight": "transparent",
    "--al-tile-shadow": "none",
    "--al-well": "rgba(147, 197, 253, 0.12)",
    "--al-ink": "#f8fafc",
    "--al-muted": "#9ca3af",
    "--al-thumb": "rgba(255, 255, 255, 0.18)",
    "--al-ring": "rgba(147, 197, 253, 0.6)",
    "--al-ring-fill": "rgba(147, 197, 253, 0.08)",
    "--al-hover": "brightness(1.06)",
    "--al-press": "brightness(0.94)",
    "--al-active": "none",
  },
  light: {
    "--al-frame": "rgba(255, 255, 255, 0.94)",
    "--al-frame-edge": "#d0d5dd",
    "--al-frame-highlight": "transparent",
    "--al-frame-shadow": "none",
    "--al-tile": "transparent",
    "--al-tile-edge": "#e4e7ec",
    "--al-tile-highlight": "transparent",
    "--al-tile-shadow": "none",
    "--al-well": "rgba(29, 78, 216, 0.08)",
    "--al-ink": "#101828",
    "--al-muted": "#475467",
    "--al-thumb": "rgba(16, 24, 40, 0.2)",
    "--al-ring": "rgba(29, 78, 216, 0.45)",
    "--al-ring-fill": "rgba(29, 78, 216, 0.06)",
    "--al-hover": "brightness(0.985)",
    "--al-press": "brightness(0.96)",
    "--al-active": "none",
  },
};

const HIDDEN = {
  pop: { above: "translate3d(0, -10px, 0) scale(0.96)", below: "translate3d(0, 10px, 0) scale(0.96)" },
  slide: { above: "translate3d(0, -20px, 0) scale(0.985)", below: "translate3d(0, 20px, 0) scale(0.985)" },
  fade: { above: "translate3d(0, -4px, 0)", below: "translate3d(0, 4px, 0)" },
};

const SPRING = "cubic-bezier(0.22, 1, 0.36, 1)";

const smootherstep = (t) => t * t * t * (t * (t * 6 - 15) + 10);

const FADE_MASK = (() => {
  const steps = [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1];
  const top = steps.map((t) => `rgba(0, 0, 0, ${smootherstep(t).toFixed(3)}) calc(var(--al-fade-top) * ${t})`);
  const bottom = [...steps]
    .reverse()
    .map((t) => `rgba(0, 0, 0, ${smootherstep(t).toFixed(3)}) calc(100% - var(--al-fade-bottom) * ${t})`);
  return `linear-gradient(to bottom, ${[...top, ...bottom].join(", ")})`;
})();

const size = (value) => (typeof value === "number" ? `${value}px` : value);

const ROOT_CLASS =
  "relative box-border w-[min(100%,var(--al-width))] min-w-0 max-w-full rounded-[calc(var(--al-radius)+12px)] text-[color:var(--al-ink)] [-webkit-tap-highlight-color:transparent]";
const FRAMED_CLASS =
  "p-[6px] [background:var(--al-frame)] [box-shadow:var(--al-frame-shadow)] backdrop-blur-md";
const FRAME_RIM_CLASS =
  "pointer-events-none absolute inset-0 z-[3] rounded-[inherit] [box-shadow:inset_0_0_0_1px_var(--al-frame-edge),inset_0_1px_0_var(--al-frame-highlight)]";
const VIEWPORT_CLASS =
  "relative box-border overflow-x-hidden overflow-y-auto overscroll-contain outline-none focus-visible:ring-2 focus-visible:ring-blue-600 [--al-fade-bottom:0px] [--al-fade-top:0px]";
const SCROLLBAR_CLASS =
  "[scrollbar-width:thin] [scrollbar-color:var(--al-thumb)_transparent] [&::-webkit-scrollbar]:w-[6px] [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-[3px] [&::-webkit-scrollbar-thumb]:bg-[color:var(--al-thumb)]";
const BARE_CLASS = "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden";
const ITEM_CLASS =
  "relative box-border flex min-w-0 cursor-pointer items-center gap-3.5 py-3.5 px-3 text-[color:var(--al-ink)] select-none [background:var(--al-tile)] hover:[filter:var(--al-hover)] active:[filter:var(--al-press)]";
const LEAD_CLASS =
  "grid h-10 w-10 flex-none place-items-center overflow-hidden rounded-md bg-[color:var(--al-well)] text-[color:var(--al-ink)]";
const RIM_CLASS =
  "pointer-events-none absolute inset-0 rounded-[inherit] [box-shadow:inset_0_0_0_1px_var(--al-tile-edge)]";
const INDICATOR_CLASS =
  "pointer-events-none absolute top-0 right-0 left-0 z-[2] h-0 opacity-0 transition-opacity duration-200 ease-out";
const RING_CLASS =
  "absolute inset-0 rounded-md [background:var(--al-ring-fill)] [box-shadow:inset_2px_0_0_0_var(--accent-primary)]";

const AnimatedList = ({
  items = [],
  onItemSelect,
  onActiveChange,
  renderItem,
  initialSelectedIndex = -1,
  selectOnHover = true,
  enableArrowNavigation = true,
  loop = false,
  animation = "slide",
  animateOnce = true,
  stagger = 0.055,
  showGradients = true,
  fadeSize = 44,
  displayScrollbar = true,
  frame = true,
  theme = "light",
  accentColor,
  radius = 14,
  gap = 8,
  width = "100%",
  maxHeight = 480,
  className = "",
  itemClassName = "",
  ariaLabel = "List items",
  style,
}) => {
  const rootRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const indicatorRef = useRef(null);
  const ringRef = useRef(null);
  const itemRefs = useRef([]);
  const engineRef = useRef(null);
  const keyboardRef = useRef(false);
  const navigatingRef = useRef(false);
  const [selected, setSelected] = useState(initialSelectedIndex);
  const baseId = useId();
  const settings = {
    items,
    onItemSelect,
    onActiveChange,
    selected,
    selectOnHover,
    enableArrowNavigation,
    loop,
    animation,
    animateOnce,
    stagger,
    showGradients,
    fadeSize,
  };
  const settingsRef = useRef(settings);
  settingsRef.current = settings;

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const indicator = indicatorRef.current;
    const ring = ringRef.current;
    if (!root || !viewport || !track || !indicator || !ring) return undefined;

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const transition = `transform 460ms ${SPRING}, opacity 320ms ${SPRING}, filter 200ms ease`;
    const motion = { y: 0, h: 0, vy: 0, vh: 0, ty: 0, th: 0, ready: false };
    const fades = { top: "", bottom: "" };
    let boxes = [];
    let current = null;
    let entered = false;
    let engaged = false;
    let pointer = [0, 0];
    let raf = 0;
    let last = 0;

    const mode = () => {
      const chosen = settingsRef.current.animation;
      if (chosen === "none" || !HIDDEN[chosen]) return "none";
      return reduced ? "none" : chosen;
    };

    const apply = (element, state) => {
      element.dataset.state = state;
      const pose = current && current !== "none" && state !== "in" ? HIDDEN[current][state] : "";
      element.style.transform = pose;
      element.style.opacity = pose ? "0" : "";
    };

    const syncRing = () => {
      const item = itemRefs.current[settingsRef.current.selected];
      if (!item) return;
      const state = item.dataset.state || "in";
      if (state === ring.dataset.state) return;
      ring.style.transitionDelay = item.style.transitionDelay;
      apply(ring, state);
    };

    const write = () => {
      indicator.style.transform = `translate3d(0, ${motion.y.toFixed(2)}px, 0)`;
      indicator.style.height = `${motion.h.toFixed(2)}px`;
    };

    const frame = (now) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      const omega = 32;
      const zeta = 0.84;
      const steps = Math.max(1, Math.ceil(dt / (1 / 240)));
      const h = dt / steps;
      for (let i = 0; i < steps; i++) {
        motion.vy += (omega * omega * (motion.ty - motion.y) - 2 * zeta * omega * motion.vy) * h;
        motion.vh += (omega * omega * (motion.th - motion.h) - 2 * zeta * omega * motion.vh) * h;
        motion.y += motion.vy * h;
        motion.h += motion.vh * h;
      }
      const moving =
        Math.abs(motion.ty - motion.y) > 0.05 ||
        Math.abs(motion.th - motion.h) > 0.05 ||
        Math.abs(motion.vy) + Math.abs(motion.vh) > 0.5;
      if (!moving) {
        motion.y = motion.ty;
        motion.h = motion.th;
        motion.vy = motion.vh = 0;
      }
      write();
      if (moving) raf = requestAnimationFrame(frame);
    };

    const place = (snap) => {
      const item = itemRefs.current[settingsRef.current.selected];
      if (!item) {
        indicator.style.opacity = "0";
        motion.ready = false;
        return;
      }
      indicator.style.opacity = "1";
      motion.ty = item.offsetTop;
      motion.th = item.offsetHeight;
      if (snap || reduced || !motion.ready) {
        motion.y = motion.ty;
        motion.h = motion.th;
        motion.vy = motion.vh = 0;
        motion.ready = true;
        write();
        return;
      }
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    const updateFades = () => {
      const s = settingsRef.current;
      const span = Math.max(1, s.fadeSize);
      const { scrollTop, scrollHeight, clientHeight } = viewport;
      const top = s.showGradients ? Math.min(span, Math.max(0, scrollTop)) : 0;
      const bottom = s.showGradients ? Math.min(span, Math.max(0, scrollHeight - clientHeight - scrollTop)) : 0;
      const nextTop = `${top.toFixed(1)}px`;
      const nextBottom = `${bottom.toFixed(1)}px`;
      if (nextTop !== fades.top) {
        fades.top = nextTop;
        viewport.style.setProperty("--al-fade-top", nextTop);
      }
      if (nextBottom !== fades.bottom) {
        fades.bottom = nextBottom;
        viewport.style.setProperty("--al-fade-bottom", nextBottom);
      }
    };

    const measure = () => {
      const offset = track.offsetTop;
      boxes = itemRefs.current.map((item) => (item ? [offset + item.offsetTop, item.offsetHeight] : null));
    };

    const reveal = (entrance) => {
      if (!entered) return;
      const s = settingsRef.current;
      const top = viewport.scrollTop;
      const view = viewport.clientHeight;
      let order = 0;
      itemRefs.current.forEach((item, index) => {
        const box = boxes[index];
        if (!item || !box) return;
        const start = box[0] - top;
        const overlap = Math.min(view, start + box[1]) - Math.max(0, start);
        const hidden =
          current !== "none" && overlap < Math.min(box[1], view) * 0.45 && !(s.animateOnce && item.dataset.seen);
        const state = hidden ? (start + box[1] / 2 < view / 2 ? "above" : "below") : "in";
        if (state === item.dataset.state) return;
        const delay = entrance && !hidden ? (order++ * Math.max(0, s.stagger)).toFixed(3) : 0;
        item.style.transitionDelay = delay ? `${delay}s, ${delay}s, 0s` : "";
        if (!hidden) item.dataset.seen = "true";
        apply(item, state);
      });
      syncRing();
    };

    const sync = () => {
      const s = settingsRef.current;
      itemRefs.current.length = s.items.length;
      const items = itemRefs.current.filter(Boolean);
      const next = mode();
      const changed = next !== current;
      const restyle = changed ? items : items.filter((item) => !item.dataset.state);
      current = next;
      if (current === "none") entered = true;
      if (restyle.length) {
        const elements = changed ? [...restyle, ring] : restyle;
        for (const element of elements) element.style.transition = "none";
        for (const item of restyle) apply(item, current === "none" ? "in" : item.dataset.state || "below");
        if (changed) apply(ring, itemRefs.current[s.selected]?.dataset.state || "in");
        void root.offsetHeight;
        for (const element of elements) element.style.transition = transition;
      }
      measure();
      reveal(restyle.length > 0);
    };

    sync();

    const gate =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(
            (entries, observer) => {
              if (!entries.some((entry) => entry.isIntersecting)) return;
              observer.disconnect();
              if (entered) return;
              entered = true;
              measure();
              reveal(true);
            },
            { rootMargin: "0px 0px -8% 0px" }
          );
    if (!entered) {
      if (gate) gate.observe(root);
      else {
        entered = true;
        reveal(true);
      }
    }

    const resizeObserver = new ResizeObserver(() => {
      place(true);
      updateFades();
      measure();
      reveal(false);
    });
    resizeObserver.observe(viewport);
    resizeObserver.observe(track);

    const onScroll = () => {
      updateFades();
      reveal(false);
    };

    const onKey = (event) => {
      const s = settingsRef.current;
      if (!s.enableArrowNavigation || event.defaultPrevented) return;
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const active = document.activeElement;
      const focused = active === viewport;
      if (!focused && !engaged) return;
      const count = s.items.length;
      if (!count) return;
      const index = s.selected;
      let next = null;
      if (event.key === "ArrowDown") next = index < 0 ? 0 : index + 1;
      else if (event.key === "ArrowUp") next = index < 0 ? count - 1 : index - 1;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = count - 1;
      else if ((event.key === "Enter" || (focused && event.key === " ")) && index >= 0 && index < count) {
        event.preventDefault();
        s.onItemSelect?.(s.items[index], index);
        return;
      }
      if (next === null) return;
      event.preventDefault();
      next = s.loop ? (next + count) % count : Math.min(count - 1, Math.max(0, next));
      keyboardRef.current = true;
      navigatingRef.current = true;
      setSelected(next);
      s.onActiveChange?.(s.items[next], next);
    };

    const onPointerMove = (event) => {
      const moved = event.clientX !== pointer[0] || event.clientY !== pointer[1];
      pointer = [event.clientX, event.clientY];
      if (!navigatingRef.current || !moved) return;
      navigatingRef.current = false;
      const item = event.target instanceof Element ? event.target.closest("[data-index]") : null;
      if (item && root.contains(item) && settingsRef.current.selectOnHover) {
        const idx = Number(item.dataset.index);
        setSelected(idx);
        settingsRef.current.onActiveChange?.(settingsRef.current.items[idx], idx);
      }
    };

    const onEnter = () => {
      engaged = true;
    };
    const onLeave = () => {
      engaged = false;
    };

    viewport.addEventListener("scroll", onScroll, { passive: true });
    viewport.addEventListener("keydown", onKey);
    root.addEventListener("pointerenter", onEnter);
    root.addEventListener("pointerleave", onLeave);
    root.addEventListener("pointermove", onPointerMove);

    updateFades();
    place(true);
    syncRing();

    engineRef.current = { place, syncRing, updateFades, sync };

    return () => {
      cancelAnimationFrame(raf);
      gate?.disconnect();
      resizeObserver.disconnect();
      viewport.removeEventListener("scroll", onScroll);
      viewport.removeEventListener("keydown", onKey);
      root.removeEventListener("pointerenter", onEnter);
      root.removeEventListener("pointerleave", onLeave);
      root.removeEventListener("pointermove", onPointerMove);
      engineRef.current = null;
    };
  }, []);

  useIsomorphicLayoutEffect(() => {
    engineRef.current?.sync();
  }, [items, animation]);

  useEffect(() => {
    const engine = engineRef.current;
    if (!engine) return;
    engine.place(false);
    engine.syncRing();
    if (!keyboardRef.current) return;
    keyboardRef.current = false;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const item = itemRefs.current[selected];
    if (!viewport || !track || !item) return;
    const top = track.offsetTop + item.offsetTop;
    const bottom = top + item.offsetHeight;
    const room = Math.max(0, (viewport.clientHeight - item.offsetHeight) / 2);
    const margin = Math.min(showGradients ? Math.max(12, fadeSize) : 12, room);
    if (top < viewport.scrollTop + margin) {
      viewport.scrollTo({ top: Math.max(0, top - margin), behavior: "smooth" });
    } else if (bottom > viewport.scrollTop + viewport.clientHeight - margin) {
      viewport.scrollTo({ top: bottom - viewport.clientHeight + margin, behavior: "smooth" });
    }
  }, [selected, fadeSize, showGradients]);

  useEffect(() => {
    engineRef.current?.updateFades();
  }, [showGradients, fadeSize, maxHeight, gap]);

  const hover = (index) => {
    if (!navigatingRef.current) {
      setSelected(index);
      onActiveChange?.(items[index], index);
    }
  };

  const choose = (item, index) => {
    setSelected(index);
    onActiveChange?.(item, index);
    onItemSelect?.(item, index);
  };

  return (
    <div
      ref={rootRef}
      className={`${ROOT_CLASS} ${frame ? FRAMED_CLASS : ""} ${className}`.replace(/\s+/g, " ").trim()}
      data-animated={animation !== "none" ? "" : undefined}
      style={{
        ...(THEMES[theme] ?? THEMES.light),
        "--al-radius": `${Math.max(0, radius)}px`,
        "--al-gap": `${Math.max(0, gap)}px`,
        "--al-width": size(width),
        "--al-accent": accentColor || "var(--al-ink)",
        ...(accentColor
          ? { "--al-ring": accentColor, "--al-ring-fill": `color-mix(in srgb, ${accentColor} 7%, transparent)` }
          : {}),
        ...style,
      }}
    >
      <div
        ref={viewportRef}
        className={`${VIEWPORT_CLASS} ${displayScrollbar ? SCROLLBAR_CLASS : BARE_CLASS}`}
        role="listbox"
        aria-label={ariaLabel}
        tabIndex={0}
        aria-activedescendant={selected >= 0 && selected < items.length ? `${baseId}-${selected}` : undefined}
        style={{
          maxHeight: size(maxHeight),
          maskImage: showGradients ? FADE_MASK : undefined,
          WebkitMaskImage: showGradients ? FADE_MASK : undefined,
        }}
      >
        <div ref={trackRef} className="relative flex flex-col gap-[var(--al-gap)]">
          {items.map((item, index) => {
            const entry = item !== null && typeof item === "object" ? item : { title: item };
            const isSelected = index === selected;
            return (
              <div
                key={entry.id ?? entry.name ?? index}
                ref={(element) => {
                  itemRefs.current[index] = element;
                }}
                id={`${baseId}-${index}`}
                className={`${ITEM_CLASS} ${itemClassName}`.trim()}
                role="option"
                aria-selected={isSelected}
                data-index={index}
                data-selected={isSelected ? "" : undefined}
                onPointerEnter={selectOnHover ? () => hover(index) : undefined}
                onClick={() => choose(item, index)}
              >
                {renderItem ? (
                  renderItem(item, index, isSelected)
                ) : (
                  <>
                    <span className={LEAD_CLASS}>
                      {entry.image ? (
                        <img
                          className="block h-full w-full object-cover"
                          src={entry.image}
                          alt=""
                          loading="lazy"
                          draggable={false}
                        />
                      ) : (
                        entry.icon || <Award size={18} className="text-blue-700 dark:text-blue-300" />
                      )}
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col gap-[2px]">
                      <span className="overflow-hidden text-[14.5px] leading-[1.3] font-semibold tracking-[-0.01em] text-ellipsis whitespace-nowrap">
                        {entry.title || entry.name}
                      </span>
                      {(entry.description || entry.category) && (
                        <span className="overflow-hidden text-[13px] leading-[1.35] text-ellipsis whitespace-nowrap text-[color:var(--al-muted)]">
                          {entry.description || entry.category}
                        </span>
                      )}
                    </span>
                    {entry.meta && (
                      <span className="flex-none text-[12px] font-mono tabular-nums text-[color:var(--al-muted)]">
                        {entry.meta}
                      </span>
                    )}
                  </>
                )}
                {frame && <span className={RIM_CLASS} aria-hidden="true" />}
              </div>
            );
          })}
          <span ref={indicatorRef} className={INDICATOR_CLASS} aria-hidden="true">
            <span ref={ringRef} className={RING_CLASS} />
          </span>
        </div>
      </div>
      {frame && <span className={FRAME_RIM_CLASS} aria-hidden="true" />}
    </div>
  );
};

export default AnimatedList;
