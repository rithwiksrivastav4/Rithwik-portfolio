import { Children, Fragment, isValidElement, useLayoutEffect, useRef } from "react";

const resolveOffset = (value, size) => {
  if (typeof value === "number") return value;
  const text = String(value).trim();
  if (text.endsWith("%")) return (parseFloat(text) / 100) * size;
  return parseFloat(text) || 0;
};

const toLength = (value) => (typeof value === "number" ? `${value}px` : value);

export const ScrollStackItem = ({ children, itemClassName = "", style }) => (
  <div
    className={`relative box-border w-full origin-top rounded-3xl border border-slate-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-7 text-slate-900 dark:text-slate-100 shadow-[0_12px_36px_-18px_rgba(15,23,42,0.18)] dark:shadow-[0_18px_40px_-18px_rgba(0,0,0,0.65)] will-change-transform ${itemClassName}`.trim()}
    style={style}
  >
    {children}
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-[inherit] bg-slate-950 dark:bg-black opacity-[var(--scroll-stack-dim,0)] transition-opacity duration-150"
    />
  </div>
);

const ScrollStack = ({
  children,
  className = "",
  itemDistance = 80,
  itemStackDistance = 22,
  stackPosition = "14%",
  itemScale = 0.04,
  baseScale = 0.9,
  dimAmount = 0.08,
  blurAmount = 0,
  holdDistance = 110,
  useWindowScroll = true,
  onStackComplete,
  onProgressChange,
}) => {
  const rootRef = useRef(null);
  const innerRef = useRef(null);
  const endRef = useRef(null);
  const settingsRef = useRef(null);
  const scheduleRef = useRef(null);
  const items = Children.toArray(children);

  useLayoutEffect(() => {
    settingsRef.current = {
      itemDistance,
      itemStackDistance,
      stackPosition,
      itemScale,
      baseScale,
      dimAmount,
      blurAmount,
      holdDistance,
      onStackComplete,
      onProgressChange,
    };
    scheduleRef.current?.();
  });

  useLayoutEffect(() => {
    const root = rootRef.current;
    const inner = innerRef.current;
    const end = endRef.current;
    if (!root || !inner || !end) return undefined;

    const windowed = useWindowScroll;
    const target = windowed ? window : root;
    const motion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const cache = new Map();
    let frame = 0;
    let complete = false;
    let lastActive = -1;

    const write = (key, value, apply) => {
      if (cache.get(key) === value) return false;
      cache.set(key, value);
      apply(value);
      return true;
    };

    const update = () => {
      frame = 0;
      const settings = settingsRef.current;
      const slots = Array.from(inner.children).filter((child) => child.hasAttribute("data-stack-slot"));
      if (!settings || !slots.length) return;

      const viewHeight = windowed ? window.innerHeight : root.clientHeight;
      const viewTop = windowed ? 0 : root.getBoundingClientRect().top + root.clientTop;
      const stackTop = resolveOffset(settings.stackPosition, viewHeight);
      const offset = settings.itemStackDistance;
      const heights = slots.map((slot) => slot.offsetHeight);
      const tops = slots.map((slot) => slot.getBoundingClientRect().top);
      const lastPin = stackTop + (slots.length - 1) * offset;
      const padTop = windowed ? 0 : stackTop;
      const endHeight =
        settings.holdDistance + (windowed ? 0 : Math.max(0, viewHeight - lastPin - heights[heights.length - 1]));

      const movedTop = write("padTop", padTop, (value) => {
        inner.style.paddingTop = `${value}px`;
      });
      const movedEnd = write("endHeight", endHeight, (value) => {
        end.style.height = `${value}px`;
      });

      const depths = slots.map(() => 0);
      let lastCover = 0;
      let activeIndex = 0;

      for (let j = 1; j < slots.length; j++) {
        const pinBefore = viewTop + stackTop + (j - 1) * offset;
        const start = pinBefore + heights[j - 1];
        const span = Math.max(1, start - pinBefore - offset);
        const cover = Math.min(1, Math.max(0, (start - tops[j]) / span));
        if (cover > 0.35) activeIndex = j;
        for (let i = 0; i < j; i++) depths[i] += cover;
        lastCover = cover;
      }

      if (activeIndex !== lastActive) {
        lastActive = activeIndex;
        settings.onProgressChange?.(activeIndex, lastCover);
      }

      const dimStep = Math.min(Math.max(settings.dimAmount, 0), 1);
      const reduceMotion = motion?.matches ?? false;

      slots.forEach((slot, i) => {
        const card = slot.firstElementChild;
        if (!card) return;
        const depth = reduceMotion ? 0 : depths[i];
        const scale = Math.max(Math.min(settings.baseScale, 1), 1 - depth * settings.itemScale);
        const blur = depth * settings.blurAmount;
        const dim = 1 - Math.pow(1 - dimStep, depth);
        const transform = depth < 0.0005 ? "" : `scale(${scale.toFixed(4)})`;

        write(`transform${i}`, transform, (value) => {
          card.style.transform = value;
        });
        write(`filter${i}`, blur > 0.01 ? `blur(${blur.toFixed(2)}px)` : "", (value) => {
          card.style.filter = value;
        });
        write(`dim${i}`, dim.toFixed(3), (value) => {
          card.style.setProperty("--scroll-stack-dim", value);
        });
      });

      const done = slots.length > 1 && lastCover >= 0.999;
      if (done !== complete) {
        complete = done;
        if (done) settings.onStackComplete?.();
      }

      if (movedTop || movedEnd) schedule();
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const observer = new ResizeObserver(schedule);
    observer.observe(root);
    observer.observe(inner);
    target.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    scheduleRef.current = schedule;
    update();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      target.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      scheduleRef.current = null;
    };
  }, [useWindowScroll]);

  return (
    <div
      ref={rootRef}
      className={`relative w-full ${useWindowScroll ? "" : "h-full overflow-x-hidden overflow-y-auto"} ${className}`.trim()}
    >
      <div ref={innerRef} className="relative">
        {items.map((child, index) => {
          const gap = itemDistance - (items.length - index) * itemStackDistance;
          return (
            <Fragment key={isValidElement(child) ? child.key ?? index : index}>
              {index > 0 && (
                <div aria-hidden="true" style={{ height: Math.max(0, gap), marginTop: Math.min(0, gap) }} />
              )}
              <div
                data-stack-slot=""
                className="sticky"
                style={{
                  top: `calc(${toLength(stackPosition)} + ${index * itemStackDistance}px)`,
                  marginBottom: (items.length - 1 - index) * itemStackDistance,
                  zIndex: index + 1,
                }}
              >
                {child}
              </div>
            </Fragment>
          );
        })}
        <div ref={endRef} aria-hidden="true" />
      </div>
    </div>
  );
};

export default ScrollStack;
