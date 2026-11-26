import React, { useRef, useState } from "react";
import { useHasCoarsePointer } from "../../hooks/useHasCoarsePointer";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";

export default function MagneticButton({
  as = "a",
  children,
  className = "",
  strength = 4,
  disabled = false,
  ...props
}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const isCoarse = useHasCoarsePointer();
  const prefersReduced = usePrefersReducedMotion();

  const active = !isCoarse && !prefersReduced && !disabled;

  const handleMouseMove = (e) => {
    if (!active || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    const max = Math.min(5, Math.max(2, strength));
    setOffset({
      x: Number((nx * max).toFixed(2)),
      y: Number((ny * max).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    if (offset.x !== 0 || offset.y !== 0) {
      setOffset({ x: 0, y: 0 });
    }
  };

  const Component = as;

  return (
    <Component
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? "transform 280ms cubic-bezier(0.22, 1, 0.36, 1), background-color 200ms ease, border-color 200ms ease, box-shadow 220ms ease"
            : "transform 110ms ease-out, background-color 200ms ease, border-color 200ms ease, box-shadow 220ms ease",
      }}
      className={`active:scale-[0.985] ${className}`}
      disabled={as === "button" ? disabled : undefined}
      {...props}
    >
      {children}
    </Component>
  );
}
