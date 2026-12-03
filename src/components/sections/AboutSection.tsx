import { motion } from "framer-motion";
import { ArrowUpRight, Code2, Layers3, UsersRound } from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import { personalInfo } from "../../data/personalInfo";

const strengths = [
  { icon: Code2, title: "Full-stack development", text: "From application screens and business logic to data and deployment." },
  { icon: Layers3, title: "Business workflows", text: "Turning real operational requirements into connected software modules." },
  { icon: UsersRound, title: "Team collaboration", text: "Guiding developers, reviewing work and supporting delivery." },
];

export default function AboutSection() {
  return (
    <section className="section section-anchor" id="about">
      <div className="container">
        <SectionHeading eyebrow="A LITTLE ABOUT ME" title="Developer mindset. Business understanding." description="I enjoy building software that makes everyday business operations simpler, clearer and more efficient." />
        <div className="about-layout">
          <motion.div className="about-main" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="about-lead">{personalInfo.about}</p>
            <p>{personalInfo.careerGoal}</p>
            <div className="about-facts">
              <div><strong>{personalInfo.experience}</strong><span>Years of experience</span></div>
              <div><strong> .NET </strong><span>Primary technology</span></div>
              <div><strong>MERN</strong><span>Additional stack experience</span></div>
            </div>
            <a className="text-link" href="#contact">Let's connect <ArrowUpRight size={16} /></a>
          </motion.div>
          <div className="strength-list">
            {strengths.map(({ icon: Icon, title, text }, index) => (
              <motion.article className="strength-card" key={title} initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                <span className="strength-icon"><Icon size={21} /></span>
                <div><h3>{title}</h3><p>{text}</p></div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}