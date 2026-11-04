import { useEffect, useRef } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { nav, profile } from "../data/portfolio";
import "./SiteMenu.css";

const items = [...nav, { id: "contact", label: "Contact" }];

const arrow = <HugeiconsIcon icon={ArrowUpRight01Icon} size={16} strokeWidth={1.5} aria-hidden="true" />;

// Phone / narrow-screen menu: a full-screen glass-2 panel with the numbered section list.
// The panel slides in, then the items rise one after another.
export default function SiteMenu({ open, onClose }) {
  const closeRef = useRef(null);
  const pickedSection = useRef(false);

  useEffect(() => {
    if (!open) return undefined;
    pickedSection.current = false;
    closeRef.current?.focus();
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      // Closed with Close / Escape / scrim: focus goes back to the Menu button.
      // Closed by picking a section: leave focus with the page that just jumped there.
      if (!pickedSection.current) document.querySelector(".site-nav-menu")?.focus();
    };
  }, [open, onClose]);

  const pick = () => {
    pickedSection.current = true;
    onClose();
  };

  let n = 0;
  const step = () => ({ "--i": n++ });

  return (
    <div className={`site-menu${open ? " is-open" : ""}`} aria-hidden={!open}>
      <div className="site-menu-scrim" onClick={onClose} />
      <nav
        className="site-menu-panel"
        aria-label="Menu"
        role="dialog"
        aria-modal="true"
        inert={!open ? "" : undefined}
      >
        <div className="site-menu-head">
          <span className="meta">Index</span>
          <button ref={closeRef} type="button" className="link-line" onClick={onClose}>
            Close
          </button>
        </div>

        <ol className="site-menu-list">
          {items.map((item, i) => (
            <li key={item.id} style={step()}>
              <a href={`#${item.id}`} onClick={pick}>
                <span className="meta site-menu-num">{String(i + 1).padStart(2, "0")}</span>
                {item.label}
              </a>
            </li>
          ))}
        </ol>

        <div className="site-menu-links" style={step()}>
          <a className="link-line" href={profile.resume} target="_blank" rel="noopener noreferrer">
            Resume {arrow}
          </a>
          <a className="link-line" href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub {arrow}
          </a>
          <a className="link-line" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn {arrow}
          </a>
          <a className="link-line" href={`mailto:${profile.email}`}>
            Email {arrow}
          </a>
        </div>
      </nav>
    </div>
  );
}
