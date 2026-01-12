import React from 'react';
import styles from './Hero.module.css';

const Hero: React.FC = () => {
    return (
        <section id="hero" className={styles.hero}>
            <div className={styles.content}>
                <span className={styles.eyebrow}>
                    Portfolio
                </span>
                <h1 className={styles.heading}>
                    Hello, I'm <span className={styles.name}>Sahar</span>.
                    <span className={styles.subheading}>I build digital experiences.</span>
                </h1>
                <p className={styles.description}>
                    A passionate developer crafting beautiful, high-performance web applications with a focus on user experience and modern design.
                </p>

                <div className={styles.actions}>
                    <a href="#projects" className={styles.primaryButton}>
                        View Work
                    </a>
                    <a href="#contact" className={styles.secondaryButton}>
                        Contact Me
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
