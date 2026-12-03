import { motion } from "framer-motion";
import { Fingerprint, Server, Award, TrendingDown } from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import { achievements, awards } from "../../data/achievements";

const icons = [Fingerprint, Server];

export default function AchievementsSection() {
  return (
    <section className="section section-anchor" id="achievements">
      <div className="container">
        <SectionHeading eyebrow="INITIATIVE & IMPACT" title="R&D and achievements" description="Practical improvements that connect software with real business needs." />
        <div className="achievement-grid">
          {achievements.map((achievement, index) => {
            const Icon = icons[index] ?? Server;
            return (
              <motion.article className="achievement-card" key={achievement.number} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <div className="achievement-icon"><Icon size={23} /></div>
                <span className="achievement-number">R&D / {achievement.number}</span>
                <h3>{achievement.title}</h3>
                <p>{achievement.description}</p>
                <div className="impact-line"><TrendingDown size={16} /><span>{achievement.impact}</span></div>
              </motion.article>
            );
          })}
        </div>
        <div className="awards-panel">
          <div className="awards-heading"><Award size={21} /><div><span className="eyebrow">RECOGNITION</span><h3>Company awards</h3></div></div>
          <div className="award-list">{awards.map((award) => <span key={award}>{award}</span>)}</div>
        </div>
       <div className="education-row">
        <div><span className="eyebrow">EDUCATION</span><h3>Bachelor of Computer Applications (BCA)</h3><p>D. M. S. M. College of Computer Applications, Belagavi · Rani Channamma University</p></div>
        <span className="education-year">September 2021</span>
      </div>
      </div>
    </section>
  );
}