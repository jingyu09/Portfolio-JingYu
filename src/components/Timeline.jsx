import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import Section, { stagger } from "./Section";
import { certifications, education, experience } from "../data/portfolio";
import "./Timeline.css";

// "**178** people" in the data file: the marked part is shown in full bone.
const emphasise = (text) => text.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));

// Rows of PERIOD (mono) | title / org / bullets.
function Rows({ items, delay }) {
  return (
    <ol className="rows reveal" style={stagger(delay)}>
      {items.map((item) => (
        <li className="row" key={`${item.title}-${item.period}`}>
          <p className="meta row-when">{item.period}</p>
          <div className="row-main">
            <h3 className="row-title">{item.title}</h3>
            <p className="row-org">{item.org}</p>
            {item.bullets?.length ? (
              <ul className="row-bullets">
                {item.bullets.map((b) => (
                  <li key={b}>{emphasise(b)}</li>
                ))}
              </ul>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}

// 05 Education & Certifications
export function Education() {
  return (
    <Section id="education" num="05" label="Education & Certifications">
      <Rows items={education} delay={1} />

      <h3 className="section-sub meta reveal" style={stagger(2)}>
        Certifications
      </h3>
      <ol className="certs reveal" style={stagger(3)}>
        {certifications.map((c) => (
          <li className="cert" key={c.title}>
            <p className="meta cert-when">{c.period}</p>
            <div className="cert-main">
              <h4 className="row-title">{c.title}</h4>
              <p className="row-org">{c.org}</p>
            </div>
            {c.url ? (
              <a
                className="link-line cert-verify"
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Verify ${c.title} on Credly`}
              >
                Verify
                <HugeiconsIcon icon={ArrowUpRight01Icon} size={16} strokeWidth={1.5} aria-hidden="true" />
              </a>
            ) : (
              <p className="meta cert-verify cert-id">ID {c.credentialId}</p>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}

// 03 Experience
export function Experience() {
  return (
    <Section id="experience" num="03" label="Experience">
      <Rows items={experience} delay={1} />
    </Section>
  );
}
