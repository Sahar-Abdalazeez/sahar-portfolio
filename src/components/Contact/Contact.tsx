import React from 'react';
import styles from './Contact.module.css';
import { AiFillGithub, AiFillLinkedin } from 'react-icons/ai';
import { FaFacebookF } from 'react-icons/fa';

const Contact: React.FC = () => {
    return (
        <section id="contact" className={styles.section}>
            <div className={styles.container}>
                <h2 className={styles.title}>Let's Work Together</h2>
                <p className={styles.text}>
                    Have a project in mind or just want to say hi? I'm always open to discussing new opportunities and ideas.
                </p>

                <a
                    href="mailto:saharsamer1997@gmail.com"
                    className={styles.ctaButton}
                >
                    Say Hello
                </a>

                <div className={styles.socialLinks}>
                    <a href="https://github.com/Sahar-Abdalazeez" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                        <AiFillGithub size={24} />
                    </a>
                    <a href="https://www.linkedin.com/in/sahar-abdalaziz" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                        <AiFillLinkedin size={24} />
                    </a>
                    <a href="https://www.facebook.com/profile.php?id=100007349014111&mibextid=ZbWKwL" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                        <FaFacebookF size={20} />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Contact;
