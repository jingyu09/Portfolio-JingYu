import Section, { stagger } from "./Section";
import { skills } from "../data/portfolio";
import "./Skills.css";

// 03 Skills: a table of category (mono) | skills in display type (no pills).
export default function Skills() {
  return (
    <Section id="skills" num="04" label="Skills">
      <dl className="rows skills reveal" style={stagger(1)}>
        {skills.map((group) => (
          <div className="row" key={group.title}>
            <dt className="meta skills-cat">{group.title}</dt>
            <dd className="skills-items">
              {group.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
