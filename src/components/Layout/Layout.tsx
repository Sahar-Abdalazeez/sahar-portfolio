import React, { useState, useEffect } from 'react';
import styles from './Layout.module.css';

interface LayoutProps {
    children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    const [theme, setTheme] = useState<'dark' | 'light'>('dark');

    useEffect(() => {
        const savedTheme = localStorage.getItem('theme') as 'dark' | 'light' | null;
        const initialTheme = savedTheme || 'dark';
        setTheme(initialTheme);
        document.documentElement.setAttribute('data-theme', initialTheme);
    }, []);

    const toggleTheme = () => {
        const newTheme = theme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
        document.documentElement.setAttribute('data-theme', newTheme);
    };

    return (
        <div className={styles.layout}>
            <header className={styles.header}>
                <div className={styles.navContainer}>
                    <a href="#" className={styles.logo}>
                        SAHAR
                    </a>

                    <div className={styles.navActions}>
                        <nav className={styles.nav}>
                            <a href="#about" className={styles.navLink}>About</a>
                            <a href="#projects" className={styles.navLink}>Projects</a>
                            <a href="#testimonials" className={styles.navLink}>Testimonials</a>
                            <a href="#contact" className={styles.navLink}>Contact</a>
                        </nav>

                        <button
                            onClick={toggleTheme}
                            className={styles.themeToggle}
                            aria-label="Toggle theme"
                        >
                            {theme === 'dark' ? '☀️' : '🌙'}
                        </button>
                    </div>
                </div>
            </header>

            <main className={styles.main}>
                <div className={styles.container}>
                    {children}
                </div>
            </main>

            <footer className={styles.footer}>
                <p>&copy; {new Date().getFullYear()} Sahar Portfolio. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default Layout;
