import TypewriterText from "./TypewriterText";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}: SectionHeadingProps) {
  return (
    <div className={`section-heading${centered ? " section-heading--center" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2><TypewriterText text={title} /></h2>
      {description && <p>{description}</p>}
    </div>
  );
}