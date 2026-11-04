import { useEffect, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { nav, profile } from "../data/portfolio";
import "./SiteNav.css";

const initials = profile.name
  .split(" ")
  .map((word) => word[0])
  .join("");

// Highlights the nav item whose section is crossing the middle of the screen.
function useActiveSection(ids) {
  const [active, setActive] = useState(null);
  useEffect(() => {
    const nodes = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!nodes.length || !("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

const navIds = [...nav.map((item) => item.id), "contact"];

// Sticky glass-1 bar. Desktop: numbered section links + Resume + Contact (#contact).
// Below 900px the links fold into a Menu button.
export default function SiteNav({ onMenu, menuOpen }) {
  const active = useActiveSection(navIds);

  return (
    <header className="site-nav">
      <div className="site-nav-inner">
        <a className="site-nav-brand" href="#top" aria-label={`${profile.name}, back to top`}>
          {initials}
        </a>

        <nav className="site-nav-links" aria-label="Sections">
          <ol>
            {nav.map((item, i) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={active === item.id ? "is-active" : undefined}
                  aria-current={active === item.id ? "true" : undefined}
                >
                  <span className="site-nav-num">{String(i + 1).padStart(2, "0")}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="site-nav-actions">
          <a className="link-line" href={profile.resume} target="_blank" rel="noopener noreferrer">
            Resume
            <HugeiconsIcon icon={ArrowUpRight01Icon} size={16} strokeWidth={1.5} aria-hidden="true" />
          </a>
          <a
            href="#contact"
            className={`link-line site-nav-contact${active === "contact" ? " is-active" : ""}`}
            aria-current={active === "contact" ? "true" : undefined}
          >
            Contact
          </a>
          <button
            type="button"
            className="link-line site-nav-menu"
            onClick={onMenu}
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
          >
            Menu
          </button>
        </div>
      </div>
    </header>
  );
}
