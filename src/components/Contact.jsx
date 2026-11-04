import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import Section, { stagger } from "./Section";
import { contact, profile } from "../data/portfolio";
import "./Contact.css";

const arrow = (size = 16) => (
  <HugeiconsIcon icon={ArrowUpRight01Icon} size={size} strokeWidth={1.5} aria-hidden="true" />
);

// 06 Contact: headline, the email as a large link, other links, and the ticket (message form).
// The phone number is never shown here (D15).
export default function Contact({ onOpenTicket }) {
  return (
    <Section id="contact" num="06" label="Contact" className="contact">
      <p className="contact-headline reveal" style={stagger(1)}>
        {contact.headline}
      </p>

      <a className="link-line contact-email reveal" style={stagger(2)} href={`mailto:${profile.email}`}>
        {profile.email}
        {arrow(28)}
      </a>

      <div className="contact-links reveal" style={stagger(3)}>
        <a className="link-line" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn {arrow()}
        </a>
        <a className="link-line" href={profile.github} target="_blank" rel="noopener noreferrer">
          GitHub {arrow()}
        </a>
        <a className="link-line" href={profile.resume} target="_blank" rel="noopener noreferrer">
          Resume {arrow()}
        </a>
      </div>

      <div className="contact-ticket reveal" style={stagger(4)}>
        <p className="contact-ticket-note">The ticket has my contact details and a short message form.</p>
        <button type="button" className="btn-primary" onClick={onOpenTicket} aria-haspopup="dialog">
          Leave a message
        </button>
      </div>
    </Section>
  );
}
