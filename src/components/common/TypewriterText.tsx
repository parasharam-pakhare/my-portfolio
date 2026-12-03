
import { motion, useReducedMotion } from "framer-motion";

interface TypewriterTextProps {
  text: string;
  className?: string;
  once?: boolean;
  delay?: number;
}

export default function TypewriterText({
  text,
  className,
  once = true,
  delay = 0,
}: TypewriterTextProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <span className={className}>{text}</span>;
  }

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.035,
        delayChildren: delay,
      },
    },
  };

  const letterVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.01 },
    },
  };

  return (
    <motion.span
      className={className}
      aria-label={text}
      initial="hidden"
      whileInView="visible"
      viewport={{ once }}
      variants={containerVariants}
    >
      <span aria-hidden="true" className="typewriter-text">
        {Array.from(text).map((character, index) => (
          <motion.span key={`${character}-${index}`} variants={letterVariants}>
            {character}
          </motion.span>
        ))}
      </span>
    </motion.span>
  );
}
