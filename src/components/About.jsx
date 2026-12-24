import Section, { stagger } from "./Section";
import { about } from "../data/portfolio";
import "./About.css";

// 02 About: a one-line statement, a supporting detail line and a four-column facts table.
export default function About() {
  return (
    <Section id="about" num="02" label="About">
      <p className="about-statement reveal" style={stagger(1)}>
        {about.statement}
      </p>
      <p className="about-detail reveal" style={stagger(2)}>
        {about.detail}
      </p>
      <dl className="about-facts reveal" style={stagger(3)}>
        {about.facts.map((f) => (
          <div className="about-fact" key={f.label}>
            <dt className="meta">{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
