import { useLayoutEffect, useRef } from "react";
import "./Section.css";

// Hides a section's .reveal children until the section scrolls up into view, then lets them
// fade + rise in. Sections already on screen, reduced motion, or no JS: shown straight away.
// Uses the scroll position (not IntersectionObserver) so a fast jump past a section still
// reveals it.
function useReveal() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const inView = () => el.getBoundingClientRect().top < window.innerHeight * 0.88;
    if (inView()) return undefined;

    // Hide instantly (no fade-out on load), then re-enable transitions for the reveal.
    el.classList.add("is-pending", "is-instant");
    const unfreeze = requestAnimationFrame(() =>
      requestAnimationFrame(() => el.classList.remove("is-instant"))
    );
    let raf = 0;
    const check = () => {
      raf = 0;
      if (!inView()) return;
      el.classList.remove("is-pending");
      stop();
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    const stop = () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(raf);
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      stop();
      cancelAnimationFrame(unfreeze);
      el.classList.remove("is-pending", "is-instant");
    };
  }, []);
  return ref;
}

// Stagger helper: <div className="reveal" style={stagger(2)}>
export const stagger = (i) => ({ "--d": `${Math.min(i, 8) * 60}ms` });

// Swiss index layout: a sticky mono label on the left 3 columns ("■ 01 — Selected work"),
// content on the right 9 columns. On phones the label sits on top of the content.
export default function Section({ id, num, label, className = "", children }) {
  const ref = useReveal();
  return (
    <section id={id} ref={ref} className={`section grid ${className}`} aria-labelledby={`${id}-label`}>
      <h2 id={`${id}-label`} className="section-label meta reveal">
        <span className="section-marker" aria-hidden="true" />
        {num} — {label}
      </h2>
      <div className="section-body">{children}</div>
    </section>
  );
}
