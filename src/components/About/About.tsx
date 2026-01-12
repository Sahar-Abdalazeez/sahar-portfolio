import React from 'react';
import styles from './About.module.css';

const About: React.FC = () => {
    const skills = [
        "React", "TypeScript", "Node.js", "Design Systems", "UI/UX", "Performance"
    ];

    return (
        <section id="about" className={styles.section}>
            <div className={styles.grid}>
                <div className={styles.content}>
                    <h2 className={styles.title}>About Me</h2>
                    <p className={styles.text}>
                        I'm a dedicated frontend developer with a keen eye for detail. I specialize in building scalable web applications that not only function perfectly but also look amazing.
                    </p>
                    <p className={styles.text}>
                        With a background in design and engineering, I bridge the gap between aesthetics and functionality.
                    </p>

                    <div className={styles.skillsContainer}>
                        {skills.map((skill) => (
                            <span key={skill} className={styles.skillTag}>
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>

                <div className={styles.imageContainer}>
                    <div className={styles.glow}></div>
                    <div className={styles.codeWindow}>
                        <div className={styles.windowHeader}>
                            <div className={styles.windowDot} style={{ background: '#ff5f56' }}></div>
                            <div className={styles.windowDot} style={{ background: '#ffbd2e' }}></div>
                            <div className={styles.windowDot} style={{ background: '#27c93f' }}></div>
                        </div>
                        <div className={styles.codeContent}>
                            <div className={styles.codeLine}>
                                <span className={styles.k}>const</span> <span className={styles.f}>developer</span> <span className={styles.o}>=</span> <span className={styles.b}>{'{'}</span>
                            </div>
                            <div className={styles.codeLine} style={{ paddingLeft: '1.5rem' }}>
                                <span className={styles.p}>name</span><span className={styles.o}>:</span> <span className={styles.s}>'Sahar'</span><span className={styles.o}>,</span>
                            </div>
                            <div className={styles.codeLine} style={{ paddingLeft: '1.5rem' }}>
                                <span className={styles.p}>role</span><span className={styles.o}>:</span> <span className={styles.s}>'Frontend Engineer'</span><span className={styles.o}>,</span>
                            </div>
                            <div className={styles.codeLine} style={{ paddingLeft: '1.5rem' }}>
                                <span className={styles.p}>passion</span><span className={styles.o}>:</span> <span className={styles.b}>['Build', 'Create']</span>
                            </div>
                            <div className={styles.codeLine}>
                                <span className={styles.b}>{'}'}</span><span className={styles.o}>;</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
