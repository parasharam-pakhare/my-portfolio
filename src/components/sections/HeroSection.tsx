import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download, MapPin, Sparkles } from "lucide-react";
import { personalInfo } from "../../data/personalInfo";
import TypewriterText from "../common/TypewriterText";

export default function HeroSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="hero-section section-anchor" id="home">
      <div className="hero-grid-pattern" />
      <div className="container hero-layout">
        <motion.div
          className="hero-copy"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12 }}
        >
          <div className="availability"><span className="status-dot" /> Open to new opportunities</div>
          <p className="hero-intro">Hello, I'm</p>
          <h1 className="hero-name"><TypewriterText text={personalInfo.name} /><span></span></h1>
          <h2><TypewriterText text="Building useful digital solutions as a" delay={0.55} /> <span><TypewriterText text={personalInfo.headline} delay={1.45} /></span></h2>
          <p className="hero-description">{personalInfo.intro}</p>
          <div className="hero-location"><MapPin size={16} /> {personalInfo.location}</div>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
            <a className="button button-secondary" href={personalInfo.resumePath} download>Download resume <Download size={16} /></a>
          </div>
          <a className="scroll-cue" href="#about"><span>Scroll to explore</span><ArrowDown size={15} /></a>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.92, x: 18 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
        >
          <div className="portrait-glow" />
          <div className="portrait-frame"><img src="/images/profile.png" alt="Parasharam S. Pakhare" className="portrait-image" /></div>
          <div className="floating-note note-experience"><Sparkles size={17} /><span><strong>{personalInfo.experience}</strong><small>Years experience</small></span></div>
          <div className="floating-note note-stack"><span className="stack-dot" /><span><strong>.NET + MERN</strong><small>Full stack development</small></span></div>
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
        </motion.div>
      </div>
      <div className="hero-bottom-line" />
    </section>
  );
}