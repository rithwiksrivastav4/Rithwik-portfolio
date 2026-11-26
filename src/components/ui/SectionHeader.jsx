import React from "react";
import AnimatedContent from "../animations/AnimatedContent";
import BlurText from "../animations/BlurText";
import ScrollFloat from "../animations/ScrollFloat";

export default function SectionHeader({
  eyebrow,
  index,
  title,
  accentTitle,
  description,
  align = "left",
  dark = false,
  animation = "blur",
}) {
  const isCentered = align === "center";
  const fullHeading = accentTitle ? `${title} ${accentTitle}` : title;

  return (
    <div
      className={`space-y-4 ${
        isCentered ? "mx-auto max-w-4xl text-center" : "text-left"
      }`}
    >
      {eyebrow && (
        <AnimatedContent distance={12} duration={0.45} delay={0.02} trigger="scroll">
          <div
            className={`inline-flex items-center gap-3 text-xs font-mono font-semibold uppercase tracking-[0.14em] ${
              dark
                ? "text-[#93C5FD]"
                : "text-[var(--accent-primary)]"
            } ${isCentered ? "mx-auto justify-center" : ""}`}
          >
            {index && (
              <span className={dark ? "text-[#9CA3AF]" : "text-[var(--text-muted)]"}>
                {index}
              </span>
            )}
            <span
              className={`h-px w-6 ${dark ? "bg-[#93C5FD]/50" : "bg-[var(--accent-primary)]"}`}
              aria-hidden="true"
            />
            <span>{eyebrow}</span>
          </div>
        </AnimatedContent>
      )}

      {animation === "float" ? (
        <ScrollFloat
          tag="h2"
          effect="float"
          splitBy="words"
          stagger={0.035}
          animationDuration={0.75}
          containerClassName={`text-fluid-h2 font-display font-extrabold ${
            dark ? "text-[#F8FAFC]" : "text-[var(--text-heading)]"
          }`}
        >
          {fullHeading}
        </ScrollFloat>
      ) : (
        <BlurText
          tag="h2"
          text={fullHeading}
          animateBy="words"
          direction="bottom"
          delay={40}
          stepDuration={0.3}
          blur={5}
          distance={14}
          trigger="view"
          className={`text-fluid-h2 font-display font-extrabold ${
            dark ? "text-[#F8FAFC]" : "text-[var(--text-heading)]"
          } ${isCentered ? "justify-center" : "justify-start"}`}
        />
      )}

      {description && (
        <AnimatedContent distance={14} duration={0.5} delay={0.1} trigger="scroll">
          <p
            className={`text-base sm:text-[1.0625rem] leading-[1.7] prose-measure ${
              isCentered ? "mx-auto" : ""
            } ${dark ? "text-[#D1D5DB]" : "text-[var(--text-secondary)]"}`}
          >
            {description}
          </p>
        </AnimatedContent>
      )}
    </div>
  );
}
