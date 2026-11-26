import React, { Suspense, lazy } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About";
import Services from "./Services";
import Achievements from "./Achievements";
import Skills from "./Skills";
import Experience from "./Experience";
import Contact from "./Contact";
import Footer from "./Footer";
import { useTheme } from "../hooks/useTheme";

const Projects = lazy(() => import("./Projects"));
const Certificates = lazy(() => import("./Certificates"));
const Education = lazy(() => import("./Education"));

function SectionFallback({ minHeight = "420px" }) {
  return (
    <div
      style={{ minHeight }}
      className="w-full flex items-center justify-center py-20 text-xs font-mono text-[var(--text-muted)]"
      aria-hidden="true"
    >
      Loading section...
    </div>
  );
}

export default function Portfolio() {
  const { theme, toggleTheme } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-body)] font-sans selection:bg-[#1D4ED8] selection:text-white transition-colors duration-300 relative">
        <a
          href="#main-content"
          className="visually-hidden fixed left-4 top-4 z-[60] rounded-md bg-[#1D4ED8] px-4 py-2 text-xs font-bold text-white shadow-lg focus:outline-none"
        >
          Skip to main content
        </a>

        <Navbar theme={theme} onToggleTheme={toggleTheme} />

        <main id="main-content" tabIndex={-1} className="relative z-10 outline-none">
          <Hero theme={theme} />
          <About />
          <Services />
          <Achievements />
          <Skills />
          <Experience />
          <Suspense fallback={<SectionFallback minHeight="560px" />}>
            <Projects />
          </Suspense>
          <Suspense fallback={<SectionFallback minHeight="440px" />}>
            <Certificates theme={theme} />
          </Suspense>
          <Suspense fallback={<SectionFallback minHeight="360px" />}>
            <Education />
          </Suspense>
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
