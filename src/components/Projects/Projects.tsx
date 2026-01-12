import React from 'react';
import styles from './Projects.module.css';

const projects = [
    {
        title: "Project Alpha",
        description: "A comprehensive dashboard for analytics visualization using D3.js and React. Features real-time data updates and custom charting libraries.",
        tags: ["React", "D3.js", "TypeScript"],
        link: "#"
    },
    {
        title: "E-Commerce Suite",
        description: "Full-stack e-commerce platform with real-time inventory management. Built with scale in mind using Next.js and serverless functions.",
        tags: ["Next.js", "Supabase", "Stripe"],
        link: "#"
    },
    {
        title: "Design System",
        description: "A reusable component library built for scale and consistency. Includes over 50 accessible components with comprehensive documentation.",
        tags: ["Storybook", "React", "CSS Modules"],
        link: "#"
    }
];

const Projects: React.FC = () => {
    return (
        <section id="projects" className={styles.section}>
            <h2 className={styles.heading}>Featured Work</h2>

            <div className={styles.grid}>
                {projects.map((project, index) => (
                    <a
                        key={index}
                        href={project.link}
                        className={styles.card}
                    >
                        <div className={styles.imagePlaceholder}>
                            <span className="text-[var(--text-secondary)] opacity-50">Image Preview</span>
                            <div className={styles.overlay}>
                                View Project
                            </div>
                        </div>

                        <h3 className={styles.cardTitle}>
                            {project.title}
                        </h3>

                        <p className={styles.cardDescription}>
                            {project.description}
                        </p>

                        <div className={styles.tags}>
                            {project.tags.map((tag) => (
                                <span key={tag} className={styles.tag}>
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </a>
                ))}
            </div>
        </section>
    );
};

export default Projects;
