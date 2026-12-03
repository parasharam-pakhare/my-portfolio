import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone} from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import { personalInfo } from "../../data/personalInfo";
import { FaWhatsapp } from "react-icons/fa";

export default function ContactSection() {
  const emailIsPlaceholder = personalInfo.email === "your.email@example.com";

  return (
    <section className="section contact-section section-anchor" id="contact">
      <div className="container">
        <SectionHeading eyebrow="GET IN TOUCH" title="Let's build something meaningful" description="I am open to discussing .NET Full Stack Developer opportunities and interesting software projects." centered />
        <div className="contact-card">
          <div className="contact-card-copy">
            <span className="contact-label">HAVE AN OPPORTUNITY?</span>
            <h3>Let's start a conversation.</h3>
            <p>Whether you are hiring, collaborating or simply want to connect, feel free to reach out.</p>
            <a className="button button-light" href={`mailto:${personalInfo.email}`}>Send an email <ArrowUpRight size={17} /></a>
            {emailIsPlaceholder && <small className="placeholder-hint">Update your email in src/data/personalInfo.ts before publishing.</small>}
          </div>
          <div className="contact-details">
            <div><Mail size={18} /><span><small>Email</small>{personalInfo.email}</span></div>
            <a href={`tel:${personalInfo.phone}`}><Phone size={18} /><span><small>Phone</small>{personalInfo.phone}</span></a>
            <a href={`https://wa.me/91${personalInfo.phone.replace(/\D/g, "").replace(/^91/, "")}`} target="_blank" rel="noreferrer"><FaWhatsapp size={18} /><span><small>WhatsApp</small>Chat on WhatsApp</span><ArrowUpRight size={15} /></a>
            <div><MapPin size={18} /><span><small>Location</small>{personalInfo.location}</span></div>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /><span><small>LinkedIn</small>https://www.linkedin.com/in/parasharam-pakhare/</span><ArrowUpRight size={15} /></a>
            <a href={personalInfo.github} target="_blank" rel="noreferrer"><Github size={18} /><span><small>GitHub</small>https://github.com/parasharam-pakhare</span><ArrowUpRight size={15} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}