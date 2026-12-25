import { useEffect, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { hero, profile } from "../data/portfolio";
import RequestFlow from "./RequestFlow";
import "./Hero.css";

// Current time in a given time zone, as HH:MM, refreshed every 15 seconds.
function useClock(timeZone) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    if (!timeZone) return undefined;
    const t = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(t);
  }, [timeZone]);
  if (!timeZone) return null;
  return new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(now);
}

function MetaValue({ item }) {
  const time = useClock(item.clock);
  if (item.clock) {
    return (
      <>
        <time>{time}</time> {item.suffix}
      </>
    );
  }
  return (
    <>
      {item.signal ? <span className="hero-dot" aria-hidden="true" /> : null}
      {item.value}
    </>
  );
}

const [firstName, ...rest] = profile.name.split(" ");
const nameLines = [firstName, rest.join(" ")];

const arrow = <HugeiconsIcon icon={ArrowUpRight01Icon} size={16} strokeWidth={1.5} aria-hidden="true" />;

// 00 Hero: name (mega, line-mask reveal), positioning line, actions, and the Swiss meta row.
export default function Hero() {
  // Delays (ms) after the name lines have started rising.
  const after = (i) => ({ "--d": `${360 + i * 60}ms` });

  return (
    <section id="top" className="hero" aria-label="Introduction">
      <div className="grid hero-grid">
        <h1 className="hero-name">
          {nameLines.map((line, i) => (
            <span className="hero-line" key={line}>
              <span className="hero-line-inner" style={{ "--d": `${i * 90}ms` }}>
                {line}{" "}
              </span>
            </span>
          ))}
        </h1>

        <p className="hero-positioning enter" style={after(0)}>
          {/* keep each "·" on the line with the word after it, never dangling at a line end */}
          {hero.positioning.replaceAll(" · ", " · ")}
        </p>

        <div className="hero-actions enter" style={after(1)}>
          <a className="btn-primary" href={profile.resume} target="_blank" rel="noopener noreferrer">
            Resume {arrow}
          </a>
          <a className="link-line" href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub {arrow}
          </a>
          <a className="link-line" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn {arrow}
          </a>
        </div>

        <RequestFlow />

        <dl className="hero-meta">
          {hero.meta.map((item, i) => (
            <div className="hero-meta-item enter" key={item.label} style={after(2 + i)}>
              <dt className="meta">{item.label}</dt>
              <dd>
                <MetaValue item={item} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
