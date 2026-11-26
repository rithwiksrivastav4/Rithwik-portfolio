import { useEffect, useMemo, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Official React Bits ScrollFloat component adapted for custom heading tags
 * and accessible reduced-motion fallbacks.
 */
const ScrollFloat = ({
  children,
  tag = "h2",
  scrollContainerRef,
  containerClassName = "",
  textClassName = "",
  effect = "float",
  splitBy = "words",
  direction = "up",
  animationDuration = 0.85,
  ease = "power3.out",
  scrollStart = "top 88%",
  scrollEnd = "bottom 55%",
  stagger = 0.04,
  distance = 40,
}) => {
  const containerRef = useRef(null);

  const splitElements = useMemo(() => {
    const text = typeof children === "string" ? children : "";
    if (!text) return null;

    if (splitBy === "words") {
      const words = text.split(" ");
      return words.map((word, index) => (
        <span key={index} className="inline-block whitespace-nowrap">
          <span className="inline-block scrollfloat-unit">{word}</span>
          {index < words.length - 1 ? <span>&nbsp;</span> : null}
        </span>
      ));
    }

    return text.split("").map((char, index) => (
      <span key={index} className="inline-block scrollfloat-unit">
        {char === " " ? "\u00A0" : char}
      </span>
    ));
  }, [children, splitBy]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const targets = el.querySelectorAll(".scrollfloat-unit");
    if (!targets.length) return undefined;

    const scroller =
      scrollContainerRef && scrollContainerRef.current ? scrollContainerRef.current : window;
    const sign = direction === "down" ? -1 : 1;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      let fromVars = {
        opacity: 0,
        y: distance * sign,
        willChange: "opacity, transform",
      };
      let toVars = {
        opacity: 1,
        y: 0,
      };

      if (effect === "flip") {
        fromVars = {
          opacity: 0,
          rotationX: -60 * sign,
          yPercent: 40 * sign,
          transformOrigin: "50% 50%",
        };
        toVars = {
          opacity: 1,
          rotationX: 0,
          yPercent: 0,
        };
      } else if (effect === "blur") {
        fromVars = {
          opacity: 0,
          filter: "blur(8px)",
          y: 16 * sign,
        };
        toVars = {
          opacity: 1,
          filter: "blur(0px)",
          y: 0,
        };
      }

      gsap.fromTo(targets, fromVars, {
        ...toVars,
        duration: animationDuration,
        ease,
        stagger,
        clearProps: "willChange,filter",
        scrollTrigger: {
          trigger: el,
          scroller,
          start: scrollStart,
          end: scrollEnd,
          once: true,
        },
      });
    });

    return () => mm.revert();
  }, [
    scrollContainerRef,
    effect,
    direction,
    animationDuration,
    ease,
    scrollStart,
    scrollEnd,
    stagger,
    distance,
  ]);

  const Tag = tag;

  return (
    <Tag ref={containerRef} className={containerClassName}>
      <span className={`inline-block ${textClassName}`}>{splitElements ?? children}</span>
    </Tag>
  );
};

export default ScrollFloat;
