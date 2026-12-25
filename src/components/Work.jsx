import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import Section, { stagger } from "./Section";
import { work } from "../data/portfolio";
import "./Work.css";

const arrow = (size = 16) => (
  <HugeiconsIcon icon={ArrowUpRight01Icon} size={size} strokeWidth={1.5} aria-hidden="true" />
);

// D13: the request path through the four layers, drawn in code instead of a screenshot.
function Architecture({ layers }) {
  return (
    <figure className="arch">
      <figcaption className="meta">Request path</figcaption>
      <ol className="arch-steps">
        {layers.map((layer, i) => (
          <li className="arch-step" key={layer.name}>
            <span className="meta">L{i + 1}</span>
            <strong className="arch-name">{layer.name}</strong>
            {layer.note ? <span className="arch-note">{layer.note}</span> : null}
          </li>
        ))}
      </ol>
    </figure>
  );
}

// One tick per entry in the competition; the winning place is the tall red one.
function Rank({ place, of }) {
  return (
    <div className="rank" role="img" aria-label={`Placed ${place} out of ${of} entries`}>
      {Array.from({ length: of }, (_, i) => (
        <span key={i} className={i + 1 === place ? "is-me" : undefined} />
      ))}
    </div>
  );
}

// Award-winning team project: a flat block (hairlines, no glass) under the featured panel,
// so the glass panel stays the single floating object in the page body.
function Award({ a }) {
  return (
    <article className="work-award reveal" style={stagger(2)}>
      <div className="work-award-head">
        <p className="meta">{a.kind}</p>
        <p className="meta">{a.period}</p>
      </div>
      <h3 className="work-name">{a.name}</h3>
      <p className="work-summary">{a.summary}</p>
      <Rank {...a.rank} />

      <dl className="work-stats">
        {a.stats.map((s) => (
          <div className="work-stat" key={s.label}>
            <dt className="meta">{s.label}</dt>
            <dd>{s.value}</dd>
          </div>
        ))}
      </dl>

      <p className="meta work-award-role">{a.role}</p>
      <ul className="row-bullets work-award-bullets">
        {a.bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
      <p className="meta work-stack work-award-stack">{a.stack.join(" · ")}</p>
    </article>
  );
}

// 01 Selected Work: the featured project as a glass-2 panel, the award as a flat block,
// other projects as rows.
export default function Work() {
  const p = work.featured;
  return (
    <Section id="work" num="01" label="Selected work">
      <article className="work-feature reveal" style={stagger(1)}>
        <p className="meta">{p.kind}</p>
        <h3 className="work-name">{p.name}</h3>
        <p className="work-summary">{p.summary}</p>

        <dl className="work-stats">
          {p.stats.map((s) => (
            <div className="work-stat" key={s.label}>
              <dt className="meta">{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>

        <Architecture layers={p.architecture} />

        <ul className="row-bullets work-bullets">
          {p.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>

        <div className="work-foot">
          <p className="meta work-stack">{p.stack.join(" · ")}</p>
          <a className="link-line" href={p.url} target="_blank" rel="noopener noreferrer">
            View on GitHub {arrow()}
          </a>
        </div>
      </article>

      <Award a={work.award} />

      <h3 className="section-sub meta reveal" style={stagger(3)}>
        More projects
      </h3>
      <ul className="rows reveal" style={stagger(4)}>
        {work.others.map((o) => (
          <li key={o.name}>
            <a className="row work-row" href={o.url} target="_blank" rel="noopener noreferrer">
              <span className="work-row-name">{o.name}</span>
              <span className="work-row-desc">
                {o.desc}
                <span className="meta work-row-stack">{o.stack.join(" · ")}</span>
              </span>
              <span className="work-row-go">{arrow(20)}</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
