import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { personalInfo } from "../../data/personalInfo";
import TypewriterText from "../common/TypewriterText";

export default function IntroOverlay() {
  const [visible, setVisible] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const timeout = window.setTimeout(() => setVisible(false), reduceMotion ? 450 : 1900);
    return () => window.clearTimeout(timeout);
  }, [reduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="intro-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
          aria-label="Portfolio introduction"
        >
          <motion.div
            className="intro-content"
            initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
          >
            <img src="/images/profile.png" alt="Parasharam S. Pakhare" className="intro-avatar-image" />
            <p className="intro-kicker">WELCOME TO MY PORTFOLIO</p>
            <h1><TypewriterText text={personalInfo.name} once={false} delay={0.25} /></h1>
            <p className="intro-role">{personalInfo.headline}</p>
          </motion.div>
          <div className="intro-progress"><span /></div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}