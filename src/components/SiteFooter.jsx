import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import LogoLoop from "./LogoLoop";
import { logos } from "../data/logos";
import { profile } from "../data/portfolio";
import "./SiteFooter.css";

const arrow = <HugeiconsIcon icon={ArrowUpRight01Icon} size={16} strokeWidth={1.5} aria-hidden="true" />;

// Footer: monochrome tech-logo loop, then a meta row with links and back-to-top.
export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <LogoLoop logos={logos} />
      <div className="grid site-footer-row">
        <p className="meta site-footer-copy">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <div className="site-footer-links">
          <a className="link-line" href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub {arrow}
          </a>
          <a className="link-line" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn {arrow}
          </a>
          <a className="link-line" href="#top">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
