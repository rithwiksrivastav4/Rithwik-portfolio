import { useEffect, useState } from "react";

export function useActiveSection(sectionIds, initial = "hero") {
  const [activeSection, setActiveSection] = useState(initial);

  useEffect(() => {
    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return undefined;

    const visibleRatios = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleRatios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });

        let bestId = null;
        let bestScore = 0;

        for (const id of sectionIds) {
          const score = visibleRatios.get(id) || 0;
          if (score > bestScore) {
            bestScore = score;
            bestId = id;
          }
        }

        if (bestId) {
          setActiveSection(bestId);
        }
      },
      {
        rootMargin: "-18% 0px -55% 0px",
        threshold: [0, 0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleScrollBounds = () => {
      if (window.scrollY < 80) {
        setActiveSection(initial);
      } else if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24
      ) {
        setActiveSection(sectionIds[sectionIds.length - 1]);
      }
    };

    window.addEventListener("scroll", handleScrollBounds, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScrollBounds);
    };
  }, [sectionIds, initial]);

  return [activeSection, setActiveSection];
}
