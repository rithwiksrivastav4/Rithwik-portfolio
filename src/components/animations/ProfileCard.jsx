import { memo, useEffect, useRef } from "react";
import { Mail } from "lucide-react";

const THEMES = {
  dark: {
    "--pc-frame": "rgba(24, 24, 27, 0.88)",
    "--pc-frame-edge": "rgba(255, 255, 255, 0.09)",
    "--pc-frame-highlight": "rgba(255, 255, 255, 0.06)",
    "--pc-frame-shadow":
      "0 22px 44px -22px rgba(0, 0, 0, 0.8), 0 8px 18px -10px rgba(0, 0, 0, 0.5)",
    "--pc-tile": "linear-gradient(180deg, #1f2029 0%, #16171d 100%)",
    "--pc-tile-edge": "rgba(255, 255, 255, 0.08)",
    "--pc-tile-highlight": "rgba(255, 255, 255, 0.08)",
    "--pc-tile-shadow": "0 6px 16px -6px rgba(0, 0, 0, 0.65)",
    "--pc-ink": "#f8fafc",
    "--pc-muted": "rgba(226, 232, 240, 0.7)",
    "--pc-hover": "brightness(1.08)",
    "--pc-press": "brightness(0.92)",
    "--pc-shade": "rgba(0, 0, 0, 0.28)",
  },
  light: {
    "--pc-frame": "rgba(255, 255, 255, 0.94)",
    "--pc-frame-edge": "rgba(15, 23, 42, 0.09)",
    "--pc-frame-highlight": "rgba(255, 255, 255, 1)",
    "--pc-frame-shadow":
      "0 24px 48px -24px rgba(15, 23, 42, 0.16), 0 8px 20px -12px rgba(15, 23, 42, 0.08)",
    "--pc-tile": "linear-gradient(180deg, #ffffff 0%, #f1f5f9 100%)",
    "--pc-tile-edge": "rgba(15, 23, 42, 0.08)",
    "--pc-tile-highlight": "rgba(255, 255, 255, 1)",
    "--pc-tile-shadow": "0 4px 12px -6px rgba(15, 23, 42, 0.12)",
    "--pc-ink": "#0f172a",
    "--pc-muted": "rgba(51, 65, 85, 0.78)",
    "--pc-hover": "brightness(0.98)",
    "--pc-press": "brightness(0.94)",
    "--pc-shade": "rgba(15, 23, 42, 0.09)",
  },
};

const ROOT_VARS = {
  "--pc-light-x": "50%",
  "--pc-light-y": "50%",
  "--pc-pointer-x": "50%",
  "--pc-pointer-y": "50%",
  "--pc-rotate-x": "0deg",
  "--pc-rotate-y": "0deg",
  "--pc-shift-x": "0px",
  "--pc-shift-y": "0px",
  "--pc-tilt": 0,
  "--pc-active": 0,
};

const PHOTO_STYLE = {
  inset: "calc(var(--pc-parallax) * -1)",
  width: "calc(100% + var(--pc-parallax) * 2)",
  height: "calc(100% + var(--pc-parallax) * 2)",
  transform: "translate3d(var(--pc-shift-x), var(--pc-shift-y), 0)",
};

const SCRIM_STYLE = {
  background:
    "linear-gradient(to top, rgba(15, 23, 42, 0.82) 0%, rgba(15, 23, 42, 0.56) 24%, rgba(15, 23, 42, 0.18) 48%, rgba(15, 23, 42, 0) 64%)",
};

const GLARE_STYLE = {
  background:
    "radial-gradient(farthest-corner circle at var(--pc-light-x) var(--pc-light-y), rgba(255, 255, 255, 0.55) 0%, rgba(255, 255, 255, 0.16) 24%, rgba(255, 255, 255, 0) 62%)",
  opacity: "calc(var(--pc-glare) * var(--pc-active))",
};

const SHADE_STYLE = {
  background:
    "radial-gradient(farthest-corner circle at var(--pc-light-x) var(--pc-light-y), transparent 36%, var(--pc-shade) 100%)",
  opacity: "calc(var(--pc-glare) * var(--pc-tilt))",
};

const ROOT = "relative w-[360px] max-w-full touch-pan-y [perspective:1100px] [-webkit-tap-highlight-color:transparent]";
const BODY =
  "relative flex flex-col gap-[10px] rounded-[calc(var(--pc-radius)+10px)] p-[10px] will-change-transform [background:var(--pc-frame)] [box-shadow:var(--pc-frame-shadow)] [transform:rotateX(var(--pc-rotate-x))_rotateY(var(--pc-rotate-y))]";
const TILE =
  "relative isolate aspect-[4/4.6] overflow-hidden rounded-[var(--pc-radius)] bg-slate-100 dark:bg-zinc-900 [box-shadow:var(--pc-tile-shadow)]";
const LAYER = "pointer-events-none absolute inset-0 rounded-[inherit]";
const PHOTO = "pointer-events-none absolute select-none object-cover object-top";
const INFO = "absolute bottom-4 left-4 right-4 text-white";
const NAME = "m-0 text-[18px] font-bold leading-[1.25] tracking-[-0.015em] text-white";
const TITLE = "mx-0 mb-0 mt-0.5 text-[12.5px] font-mono font-medium leading-[1.4] text-blue-200";
const TILE_RIM = `${LAYER} [box-shadow:inset_0_0_0_1px_var(--pc-tile-edge),inset_0_1px_0_var(--pc-tile-highlight)]`;
const FOOTER = "flex min-w-0 items-center gap-3 px-2.5 pb-1.5 pt-1";
const AVATAR =
  "relative h-9 w-9 flex-none overflow-hidden rounded-full [background:var(--pc-tile)] after:absolute after:inset-0 after:rounded-[inherit] after:content-[''] after:[box-shadow:inset_0_0_0_1px_var(--pc-tile-edge)]";
const AVATAR_IMAGE = "block h-full w-full object-cover object-top";
const META = "flex min-w-0 flex-1 flex-col gap-[2px]";
const HANDLE = "overflow-hidden text-ellipsis whitespace-nowrap text-[13.5px] font-bold leading-[1.25] text-[var(--pc-ink)]";
const STATUS =
  "flex items-center gap-1.5 whitespace-nowrap text-[12px] font-mono leading-[1.25] text-[var(--pc-muted)] before:h-1.5 before:w-1.5 before:flex-none before:rounded-full before:bg-[var(--pc-status)] before:content-['']";
const CONTACT_BTN =
  "flex h-9 flex-none cursor-pointer items-center gap-1.5 rounded-[calc(var(--pc-radius)*0.65)] border-none px-3.5 font-[inherit] text-[12.5px] font-bold text-[var(--pc-ink)] [background:var(--pc-tile)] [box-shadow:inset_0_0_0_1px_var(--pc-tile-edge),inset_0_1px_0_var(--pc-tile-highlight),var(--pc-tile-shadow)] transition-[filter,transform] duration-200 hover:[filter:var(--pc-hover)] active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";
const GLARE = `${LAYER} mix-blend-soft-light`;
const RIM = `${LAYER} [box-shadow:inset_0_0_0_1px_var(--pc-frame-edge),inset_0_1px_0_var(--pc-frame-highlight)]`;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const ProfileCard = ({
  avatarUrl = "",
  miniAvatarUrl,
  name = "",
  title = "",
  handle = "",
  status = "",
  statusColor = "#10b981",
  contactText = "Contact",
  showUserInfo = true,
  onContactClick,
  theme = "light",
  radius = 18,
  glare = 0.25,
  enableTilt = true,
  tiltStrength = 6,
  parallax = 6,
  intro = false,
  fetchPriority,
  className = "",
}) => {
  const rootRef = useRef(null);
  const engineRef = useRef(null);
  const cappedTilt = clamp(tiltStrength, 0, 7);
  const settings = { enableTilt, tiltStrength: cappedTilt, parallax, intro };
  const settingsRef = useRef(settings);
  settingsRef.current = settings;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const coarse = window.matchMedia?.("(pointer: coarse)").matches ?? false;
    const size = { width: root.offsetWidth, height: root.offsetHeight };
    const x = { p: 0, v: 0, target: 0 };
    const y = { p: 0, v: 0, target: 0 };
    const light = { p: 0, target: 0 };
    let raf = 0;
    let last = 0;

    const write = () => {
      const { enableTilt: tiltOn, tiltStrength: strength, parallax: depth } = settingsRef.current;
      const angle = tiltOn && !reduced && !coarse ? strength : 0;
      const tilt = Math.min(1, Math.hypot(x.p, y.p));
      const style = root.style;
      style.setProperty("--pc-light-x", `${((x.p + 1) * 0.5 * size.width).toFixed(1)}px`);
      style.setProperty("--pc-light-y", `${((y.p + 1) * 0.5 * size.height).toFixed(1)}px`);
      style.setProperty("--pc-pointer-x", `${((x.p + 1) * 50).toFixed(2)}%`);
      style.setProperty("--pc-pointer-y", `${((y.p + 1) * 50).toFixed(2)}%`);
      style.setProperty("--pc-rotate-x", `${(y.p * angle).toFixed(3)}deg`);
      style.setProperty("--pc-rotate-y", `${(-x.p * angle).toFixed(3)}deg`);
      style.setProperty("--pc-shift-x", `${(x.p * (reduced || coarse ? 0 : depth)).toFixed(2)}px`);
      style.setProperty("--pc-shift-y", `${(y.p * (reduced || coarse ? 0 : depth)).toFixed(2)}px`);
      style.setProperty("--pc-tilt", (tilt * light.p).toFixed(4));
      style.setProperty("--pc-active", light.p.toFixed(4));
    };

    const frame = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      const stiffness = 130;
      const damping = 18;
      const steps = Math.max(1, Math.ceil(dt / (1 / 120)));
      const h = dt / steps;
      for (let i = 0; i < steps; i++) {
        for (const axis of [x, y]) {
          axis.v += (stiffness * (axis.target - axis.p) - damping * axis.v) * h;
          axis.p += axis.v * h;
        }
      }
      const tau = light.target > light.p ? 0.16 : 0.38;
      light.p += (light.target - light.p) * (1 - Math.exp(-dt / tau));
      write();
      const moving =
        Math.abs(x.target - x.p) > 0.0005 ||
        Math.abs(y.target - y.p) > 0.0005 ||
        Math.abs(x.v) > 0.0005 ||
        Math.abs(y.v) > 0.0005 ||
        Math.abs(light.target - light.p) > 0.002;
      if (moving) {
        raf = requestAnimationFrame(frame);
      } else {
        x.p = x.target;
        y.p = y.target;
        light.p = light.target;
        write();
        raf = 0;
      }
    };

    const wake = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const aim = (nx, ny, on = true) => {
      x.target = clamp(nx, -1, 1);
      y.target = clamp(ny, -1, 1);
      light.target = on ? 1 : 0;
      wake();
    };

    const aimAt = (event) => {
      const rect = root.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      aim(((event.clientX - rect.left) / rect.width) * 2 - 1, ((event.clientY - rect.top) / rect.height) * 2 - 1);
    };

    const release = () => aim(0, 0, false);

    const onEnter = (event) => {
      if (event.pointerType === "mouse") aimAt(event);
    };
    const onMove = (event) => {
      if (event.pointerType === "mouse") aimAt(event);
    };
    const onLeave = (event) => {
      if (event.pointerType === "mouse") release();
    };

    root.addEventListener("pointerenter", onEnter);
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);

    const observer = new ResizeObserver(() => {
      size.width = root.offsetWidth;
      size.height = root.offsetHeight;
      write();
    });
    observer.observe(root);

    engineRef.current = { aim, release, write };
    write();

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      root.removeEventListener("pointerenter", onEnter);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    engineRef.current?.write();
  }, [enableTilt, cappedTilt, parallax]);

  const palette = theme === "dark" ? "dark" : "light";

  return (
    <div
      ref={rootRef}
      className={`${ROOT} ${className}`.trim()}
      style={{
        ...ROOT_VARS,
        ...THEMES[palette],
        "--pc-radius": `${Math.max(0, radius)}px`,
        "--pc-glare": clamp(glare, 0, 1),
        "--pc-parallax": `${Math.max(0, parallax)}px`,
        "--pc-status": statusColor,
      }}
    >
      <div className={BODY}>
        <div className={TILE}>
          {avatarUrl && (
            <img
              className={PHOTO}
              style={PHOTO_STYLE}
              src={avatarUrl}
              alt={`${name} — ${title}`}
              width={400}
              height={460}
              fetchPriority={fetchPriority}
              loading="eager"
              draggable={false}
            />
          )}
          {(name || title) && (
            <>
              <span className={LAYER} style={SCRIM_STYLE} />
              <div className={INFO}>
                {name && <div className={NAME}>{name}</div>}
                {title && <p className={TITLE}>{title}</p>}
              </div>
            </>
          )}
          <span className={TILE_RIM} />
        </div>

        {showUserInfo && (
          <div className={FOOTER}>
            {miniAvatarUrl && (
              <span className={AVATAR}>
                <img className={AVATAR_IMAGE} src={miniAvatarUrl} alt="" loading="eager" draggable={false} />
              </span>
            )}
            <div className={META}>
              {handle && <span className={HANDLE}>{handle}</span>}
              {status && <span className={STATUS}>{status}</span>}
            </div>
            {contactText && (
              <button
                type="button"
                className={CONTACT_BTN}
                onClick={onContactClick}
                aria-label={name ? `${contactText} ${name}` : contactText}
              >
                <Mail size={15} strokeWidth={2} />
                <span>{contactText}</span>
              </button>
            )}
          </div>
        )}

        <span className={GLARE} style={GLARE_STYLE} />
        <span className={LAYER} style={SHADE_STYLE} />
        <span className={RIM} />
      </div>
    </div>
  );
};

export default memo(ProfileCard);
