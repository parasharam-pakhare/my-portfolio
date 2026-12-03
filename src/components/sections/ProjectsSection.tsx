import { motion } from "framer-motion";
import { ArrowUpRight, Boxes, Database, Factory, Globe2, Warehouse } from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import { projects } from "../../data/projects";

const projectIcons = [Boxes, Factory, Warehouse, Database, Globe2];

export default function ProjectsSection() {
  return (
    <section className="section section-muted section-anchor" id="projects">
      <div className="container">
        <SectionHeading eyebrow="SELECTED WORK" title="Projects & applications" description="Business-focused applications built collaboratively from the ground up. Project details are generalized to respect company confidentiality." />
        <div className="projects-grid">
          {projects.map((project, index) => {
            const Icon = projectIcons[index] ?? Boxes;
            return (
              <motion.article className="project-card" key={project.number} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (index % 2) * 0.08 }}>
                <div className="project-card-top"><span className="project-number">{project.number}</span><span className="project-icon"><Icon size={22} /></span></div>
                <span className="project-category">{project.category}</span>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <ul className="project-highlights">{project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
                <div className="tag-list project-tags">{project.technologies.map((technology) => <span className="skill-tag" key={technology}>{technology}</span>)}</div>
                <div className="project-contribution"><strong>My contribution</strong><p>{project.contribution}</p></div>
                <a className="project-more" href="#contact">Discuss my experience <ArrowUpRight size={15} /></a>
              </motion.article>
            );
          })}
        </div>
        <p className="confidential-note">Note: These are professional company projects. Screenshots, customer names and internal information are intentionally not displayed.</p>
      </div>
    </section>
  );
}