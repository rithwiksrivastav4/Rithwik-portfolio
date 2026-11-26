import { memo, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const cx = (...parts) => parts.filter(Boolean).join(" ");

const SMOOTH_TAU = 0.25;
const GLIDE_TAU = 0.8;
const DRAG_THRESHOLD = 6;
const MAX_FLING = 3200;
const INTRO_TIME = 0.6;
const INTRO_STAGGER = 0.35;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const toCssLength = (value) => (typeof value === "number" ? `${value}px` : value ?? undefined);
const smootherstep = (t) => t * t * t * (t * (t * 6 - 15) + 10);

const fadeMask = (size, vertical) => {
  const span = clamp(size, 0, 0.5) * 100;
  if (span <= 0) return undefined;
  const stops = [];
  for (let i = 0; i <= 10; i++) {
    stops.push(`rgba(0,0,0,${smootherstep(i / 10).toFixed(4)}) ${((span * i) / 10).toFixed(3)}%`);
  }
  for (let i = 10; i >= 0; i--) {
    stops.push(`rgba(0,0,0,${smootherstep(i / 10).toFixed(4)}) ${(100 - (span * i) / 10).toFixed(3)}%`);
  }
  return `linear-gradient(${vertical ? "to bottom" : "to right"}, ${stops.join(", ")})`;
};

const createEngine = (root, track, config, setLayout) => {
  const query = typeof window.matchMedia === "function" ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  const st = {
    offset: 0,
    velocity: 0,
    period: 0,
    length: 0,
    items: [],
    crossMax: 0,
    sizeMax: 0,
    tipMax: 0,
    geo: null,
    layout: { copies: 2, primary: 0 },
    hovered: false,
    focused: false,
    drag: null,
    glide: false,
    suppressUntil: 0,
    pressedAt: -1e9,
    visible: typeof IntersectionObserver === "undefined",
    introStart: -1,
    introDone: !config.current.intro,
    raf: 0,
    last: 0,
    reduced: !!query?.matches,
    destroyed: false,
  };

  const collect = () => {
    const items = [];
    Array.from(track.children).forEach((list, copy) => {
      Array.from(list.children).forEach((el, index) => {
        items.push({
          el,
          copy,
          index,
          center: 0,
          size: 0,
          cross: 0,
        });
      });
    });
    st.items = items;
  };

  const geometry = () => {
    const cfg = config.current;
    const L = st.length;
    const P = st.period;
    const hc = st.crossMax;
    const pad = (cfg.scaleOnHover ? hc * 0.14 : 0) + (cfg.labels === "hover" ? 28 : 4);
    const copies = Math.max(2, Math.ceil((L + P) / Math.max(1, P)) + 2);
    const primary = Math.min(copies - 1, 1);
    st.geo = { lead: P };
    root.style.setProperty("--logoloop-pad", `${Math.ceil(pad)}px`);
    if (copies !== st.layout.copies || primary !== st.layout.primary) {
      st.layout = { copies, primary };
      setLayout(st.layout);
    }
  };

  const measure = () => {
    const cfg = config.current;
    const lists = track.children;
    if (!lists.length || !st.items.length) {
      st.period = 0;
      return;
    }
    track.style.transform = "none";
    const rootRect = root.getBoundingClientRect();
    const k = root.offsetWidth ? rootRect.width / root.offsetWidth || 1 : 1;
    const trackRect = track.getBoundingClientRect();
    const origin = cfg.vertical ? trackRect.top : trackRect.left;
    let crossMax = 0;
    let sizeMax = 0;
    for (const it of st.items) {
      const r = it.el.getBoundingClientRect();
      it.center = ((cfg.vertical ? r.top + r.height / 2 : r.left + r.width / 2) - origin) / k;
      it.size = (cfg.vertical ? r.height : r.width) / k;
      it.cross = (cfg.vertical ? r.width : r.height) / k;
      crossMax = Math.max(crossMax, it.cross);
      sizeMax = Math.max(sizeMax, it.size);
    }
    const a = lists[0].getBoundingClientRect();
    const b = lists[1] ? lists[1].getBoundingClientRect() : null;
    st.period = (b ? (cfg.vertical ? b.top - a.top : b.left - a.left) : cfg.vertical ? a.height : a.width) / k;
    const cs = getComputedStyle(root);
    st.length = cfg.vertical
      ? root.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom)
      : root.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    st.crossMax = crossMax;
    st.sizeMax = sizeMax;
    if (st.period <= 0) return;
    geometry();
  };

  const render = () => {
    if (!st.geo) return;
    const cfg = config.current;
    const T = -st.offset - st.geo.lead;
    track.style.transform = cfg.vertical
      ? `translate3d(0px, ${T.toFixed(2)}px, 0px)`
      : `translate3d(${T.toFixed(2)}px, 0px, 0px)`;
  };

  const frame = (now) => {
    st.raf = 0;
    if (st.destroyed || !st.geo || st.period <= 0 || document.hidden || !st.visible) return;
    const cfg = config.current;
    const dt = st.last ? clamp((now - st.last) / 1000, 0, 0.1) : 0;
    st.last = now;
    const P = st.period;
    let busy = false;

    if (st.introStart === -1 && !st.introDone && st.visible) {
      st.introStart = cfg.intro && !st.reduced ? now : -2;
      if (!cfg.intro || st.reduced) st.introDone = true;
      root.removeAttribute("data-intro");
    }
    if (st.introStart >= 0) {
      if ((now - st.introStart) / 1000 >= INTRO_TIME + INTRO_STAGGER) {
        st.introStart = -2;
        st.introDone = true;
      } else {
        busy = true;
      }
    }

    const travel = Math.sign(cfg.speed) || 1;
    const paused = cfg.paused || st.focused || (st.hovered && cfg.hoverValue !== undefined);
    const pausedSpeed = cfg.paused || st.focused ? 0 : cfg.hoverValue ?? 0;
    const target = st.reduced ? 0 : paused ? pausedSpeed * travel * cfg.dirSign : cfg.speed * cfg.dirSign;

    if (st.drag?.active) {
      busy = true;
    } else {
      const tau = st.glide ? GLIDE_TAU : SMOOTH_TAU;
      st.velocity += (target - st.velocity) * (1 - Math.exp(-dt / tau));
      if (st.glide && Math.abs(st.velocity - target) < 2) st.glide = false;
      if (Math.abs(st.velocity - target) < 0.05) st.velocity = target;
      st.offset += st.velocity * dt;
      if (Math.abs(st.velocity) > 0.05 || Math.abs(target) > 0.05) busy = true;
    }

    if (!st.focused && !st.drag?.active) {
      st.offset = ((st.offset % P) + P) % P;
    }

    render();
    if (busy && st.visible && !st.destroyed && !document.hidden) {
      st.raf = requestAnimationFrame(frame);
    } else {
      st.last = 0;
    }
  };

  const wake = () => {
    if (st.raf || st.destroyed || !st.visible || document.hidden) return;
    st.last = 0;
    st.raf = requestAnimationFrame(frame);
  };

  const local = (e) => {
    const r = root.getBoundingClientRect();
    const k = root.offsetWidth ? r.width / root.offsetWidth || 1 : 1;
    return [(e.clientX - r.left) / k, (e.clientY - r.top) / k];
  };

  const onEnter = () => {
    st.hovered = true;
    wake();
  };
  const onLeave = () => {
    st.hovered = false;
    wake();
  };
  const onDown = (e) => {
    st.pressedAt = performance.now();
    if (!config.current.draggable || (e.pointerType === "mouse" && e.button !== 0)) return;
    const [x, y] = local(e);
    st.drag = { id: e.pointerId, x, y, active: false, samples: [], anchor: 0, offset: 0 };
  };
  const onMove = (e) => {
    const cfg = config.current;
    const d = st.drag;
    if (!d || e.pointerId !== d.id) return;
    const [x, y] = local(e);
    const along = cfg.vertical ? y - d.y : x - d.x;
    const across = cfg.vertical ? x - d.x : y - d.y;
    if (!d.active) {
      if (Math.abs(along) < DRAG_THRESHOLD) return;
      if (Math.abs(across) > Math.abs(along)) {
        st.drag = null;
        return;
      }
      d.active = true;
      d.anchor = along;
      d.offset = st.offset;
      st.glide = false;
      st.velocity = 0;
      try {
        root.setPointerCapture(e.pointerId);
      } catch {}
      root.setAttribute("data-dragging", "");
    }
    const next = d.offset - (along - d.anchor);
    const P = st.period || 1;
    st.offset = ((next % P) + P) % P;
    d.offset += st.offset - next;
    const now = performance.now();
    d.samples.push([now, along]);
    while (d.samples.length > 2 && now - d.samples[0][0] > 100) d.samples.shift();
    render();
    wake();
  };
  const endDrag = (e, cancelled) => {
    const d = st.drag;
    if (!d || e.pointerId !== d.id) return;
    st.drag = null;
    if (!d.active) return;
    root.removeAttribute("data-dragging");
    try {
      root.releasePointerCapture(e.pointerId);
    } catch {}
    const now = performance.now();
    st.suppressUntil = now + 350;
    let v = 0;
    const s = d.samples;
    if (!cancelled && s.length > 1) {
      const [t0, a0] = s[0];
      const [t1, a1] = s[s.length - 1];
      if (t1 > t0 && now - t1 < 80) v = clamp((-(a1 - a0) / (t1 - t0)) * 1000, -MAX_FLING, MAX_FLING);
    }
    st.velocity = v;
    st.glide = Math.abs(v) > 30;
    wake();
  };
  const onUp = (e) => endDrag(e, false);
  const onCancel = (e) => endDrag(e, true);
  const onClick = (e) => {
    if (performance.now() < st.suppressUntil) {
      e.preventDefault();
      e.stopPropagation();
      st.suppressUntil = 0;
    }
  };
  const onFocusIn = () => {
    st.focused = true;
    wake();
  };
  const onFocusOut = (e) => {
    if (root.contains(e.relatedTarget)) return;
    st.focused = false;
    wake();
  };
  const onMotion = () => {
    st.reduced = !!query?.matches;
    wake();
  };

  root.addEventListener("pointerenter", onEnter);
  root.addEventListener("pointerleave", onLeave);
  root.addEventListener("pointerdown", onDown);
  root.addEventListener("pointermove", onMove);
  root.addEventListener("pointerup", onUp);
  root.addEventListener("pointercancel", onCancel);
  root.addEventListener("lostpointercapture", onCancel);
  root.addEventListener("click", onClick, true);
  root.addEventListener("focusin", onFocusIn);
  root.addEventListener("focusout", onFocusOut);
  query?.addEventListener?.("change", onMotion);

  let resizeObserver = null;
  const refresh = () => {
    collect();
    measure();
    st.last = 0;
    if (st.raf) cancelAnimationFrame(st.raf);
    st.raf = 0;
    if (st.geo && st.period > 0) {
      render();
      wake();
    }
  };

  if (typeof ResizeObserver !== "undefined") {
    resizeObserver = new ResizeObserver(() => {
      measure();
      render();
      wake();
    });
    resizeObserver.observe(root);
  } else {
    window.addEventListener("resize", refresh);
  }

  let intersection = null;
  if (typeof IntersectionObserver !== "undefined") {
    intersection = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        st.visible = entry.isIntersecting;
        if (st.visible) wake();
      },
      { threshold: 0.05 }
    );
    intersection.observe(root);
  }

  const onVisibility = () => {
    if (!document.hidden && st.visible) wake();
  };
  document.addEventListener("visibilitychange", onVisibility);

  const destroy = () => {
    st.destroyed = true;
    if (st.raf) cancelAnimationFrame(st.raf);
    root.removeEventListener("pointerenter", onEnter);
    root.removeEventListener("pointerleave", onLeave);
    root.removeEventListener("pointerdown", onDown);
    root.removeEventListener("pointermove", onMove);
    root.removeEventListener("pointerup", onUp);
    root.removeEventListener("pointercancel", onCancel);
    root.removeEventListener("lostpointercapture", onCancel);
    root.removeEventListener("click", onClick, true);
    root.removeEventListener("focusin", onFocusIn);
    root.removeEventListener("focusout", onFocusOut);
    window.removeEventListener("resize", refresh);
    document.removeEventListener("visibilitychange", onVisibility);
    query?.removeEventListener?.("change", onMotion);
    resizeObserver?.disconnect();
    intersection?.disconnect();
  };

  return { refresh, wake, destroy, state: st };
};

export const LogoLoop = memo(
  ({
    logos = [],
    speed = 42,
    direction = "left",
    width = "100%",
    logoHeight = 28,
    gap = 36,
    pauseOnHover = true,
    hoverSpeed,
    paused = false,
    fadeOut = true,
    fadeOutWidth = 0.1,
    scaleOnHover = true,
    labels = "hover",
    draggable = true,
    intro = false,
    renderItem,
    ariaLabel = "Technology logos",
    className,
    style,
  }) => {
    const rootRef = useRef(null);
    const trackRef = useRef(null);
    const engineRef = useRef(null);
    const [{ copies, primary }, setLayout] = useState({ copies: 3, primary: 1 });

    const vertical = direction === "up" || direction === "down";
    const config = useRef(null);
    config.current = {
      speed,
      dirSign: (vertical ? direction === "up" : direction !== "right") ? 1 : -1,
      hoverValue: hoverSpeed !== undefined ? hoverSpeed : pauseOnHover === false ? undefined : 0,
      paused,
      vertical,
      draggable,
      intro,
      scaleOnHover,
      labels,
    };

    useIsomorphicLayoutEffect(() => {
      const engine = createEngine(rootRef.current, trackRef.current, config, setLayout);
      engineRef.current = engine;
      return () => {
        engine.destroy();
        engineRef.current = null;
      };
    }, []);

    useIsomorphicLayoutEffect(() => {
      engineRef.current?.refresh();
    }, [copies, primary, logos, vertical, logoHeight, gap, labels, scaleOnHover]);

    useEffect(() => {
      engineRef.current?.wake();
    }, [paused, speed, direction]);

    const lists = useMemo(() => {
      const itemClass = cx(
        "group/item relative flex-none leading-none",
        vertical ? "mb-[var(--logoloop-gap)]" : "mr-[var(--logoloop-gap)]"
      );

      return Array.from({ length: copies }, (_, copyIndex) => {
        const isPrimary = copyIndex === primary;
        return (
          <ul
            className={cx("m-0 flex list-none items-center p-0", vertical && "flex-col")}
            key={copyIndex}
            aria-hidden={isPrimary ? undefined : true}
          >
            {logos.map((item, itemIndex) => {
              const key = `${copyIndex}-${item.title || itemIndex}`;
              const labelText = item.title || item.alt || "";
              const inner = renderItem ? (
                renderItem(item, key, isPrimary)
              ) : (
                <div
                  tabIndex={isPrimary ? 0 : -1}
                  aria-label={isPrimary ? labelText : undefined}
                  className={cx(
                    "relative inline-flex items-center gap-2.5 px-2 py-1 transition-all duration-250 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600",
                    scaleOnHover && "group-hover/item:-translate-y-0.5"
                  )}
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white p-1 border border-slate-100 dark:border-zinc-700/60 shrink-0">
                    <img
                      className="pointer-events-none block h-full w-full object-contain select-none"
                      src={item.src}
                      alt={isPrimary ? labelText : ""}
                      width={28}
                      height={28}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                    />
                  </span>
                  <span className="whitespace-nowrap text-xs font-semibold tracking-tight text-slate-800 dark:text-slate-100">
                    {labelText}
                  </span>
                </div>
              );

              return (
                <li className={itemClass} key={key}>
                  {inner}
                  {labels === "hover" && labelText && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1/2 -top-7 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-md bg-slate-900 dark:bg-slate-100 px-2 py-0.5 text-[10.5px] font-mono font-semibold text-white dark:text-slate-900 opacity-0 shadow-sm transition-all duration-200 group-hover/item:opacity-100 group-hover/item:translate-y-0 group-focus-within/item:opacity-100 group-focus-within/item:translate-y-0"
                    >
                      {labelText}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        );
      });
    }, [copies, primary, logos, renderItem, labels, vertical, scaleOnHover]);

    const mask = fadeOut ? fadeMask(fadeOutWidth, vertical) : undefined;

    return (
      <div
        ref={rootRef}
        className={cx(
          "group/loop relative overflow-hidden py-7 [-webkit-tap-highlight-color:transparent]",
          draggable && "cursor-grab data-[dragging]:cursor-grabbing",
          draggable && "[touch-action:pan-y_pinch-zoom]",
          className
        )}
        style={{
          width: toCssLength(width) ?? "100%",
          "--logoloop-gap": `${gap}px`,
          "--logoloop-logoHeight": `${logoHeight}px`,
          ...(mask && { WebkitMaskImage: mask, maskImage: mask }),
          ...style,
        }}
        role="region"
        aria-label={ariaLabel}
      >
        <div
          ref={trackRef}
          className="relative z-0 flex w-max select-none will-change-transform"
        >
          {lists}
        </div>
      </div>
    );
  }
);

LogoLoop.displayName = "LogoLoop";

export default LogoLoop;
