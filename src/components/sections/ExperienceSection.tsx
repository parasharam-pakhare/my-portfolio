import { motion } from "framer-motion";
import { BriefcaseBusiness, CheckCircle2, MapPin } from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import { experience } from "../../data/experience";

export default function ExperienceSection() {
  return (
    <section className="section section-anchor" id="experience">
      <div className="container">
        <SectionHeading eyebrow="MY JOURNEY" title="Professional experience" description="Growing through hands-on development, customer collaboration and team coordination." />
        <div className="timeline">
          {experience.map((item) => (
            <motion.article className="experience-card" key={item.company} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div className="timeline-marker"><BriefcaseBusiness size={19} /></div>
              <div className="experience-topline"><span className="experience-period">{item.period}</span><span className="current-pill">Current role</span></div>
              <h3>{item.role}</h3>
              <h4>{item.company}</h4>
              <p className="experience-location"><MapPin size={14} /> {item.location}</p>
              <p className="experience-summary">{item.summary}</p>
              <ul className="check-list">
                {item.responsibilities.map((responsibility) => <li key={responsibility}><CheckCircle2 size={16} />{responsibility}</li>)}
              </ul>
            </motion.article>
          ))}
        </div>
        <div className="leadership-callout">
          <div><span className="eyebrow">BEYOND CODING</span><h3>Technical guidance & team coordination</h3><p>Currently coordinate the day-to-day work of four junior developers through task allocation, code review, technical guidance and progress tracking.</p></div>
          <div className="leadership-number"><strong>04</strong><span>Junior developers<br />currently coordinated</span></div>
        </div>
      </div>
    </section>
  );
}