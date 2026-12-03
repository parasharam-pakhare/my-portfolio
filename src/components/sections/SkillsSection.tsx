import { motion } from "framer-motion";
import { Braces } from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import { skillGroups } from "../../data/skills";

export default function SkillsSection() {
  return (
    <section className="section section-muted section-anchor" id="skills">
      <div className="container">
        <SectionHeading eyebrow="MY TOOLKIT" title="Technologies I work with" description="A practical toolkit across application development, data, APIs and deployment." />
        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <motion.article className="skill-card" key={group.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.07 }}>
              <div className="skill-card-heading"><span><Braces size={19} /></span><h3>{group.title}</h3></div>
              <div className="tag-list">{group.skills.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}</div>
            </motion.article>
          ))}
        </div>
        <p className="skills-note">My strongest professional background is in .NET development, with approximately one year of hands-on MERN stack experience.</p>
      </div>
    </section>
  );
}