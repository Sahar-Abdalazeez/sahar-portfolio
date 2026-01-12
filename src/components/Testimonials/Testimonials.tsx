import React from 'react';
import styles from './Testimonials.module.css';

interface Testimonial {
    name: string;
    company: string;
    imageurl?: string;
    feedback: string;
}

const Testimonials: React.FC = () => {
    // Mock data matching the user's schema
    const testimonials: Testimonial[] = [
        {
            name: "Thana Labadi",
            company: "Infinite Tiers",
            feedback: "She was very committed, she was not careless about her tasks. She did what she was asked to do for reading topics and tasks. She had good social and communication skills. She used best practice to find solutions and always delivered her tasks on time.",
            imageurl: "https://api.dicebear.com/7.x/initials/svg?seed=Thana"
        },
        {
            name: "Yazan Khateeb",
            company: "Staff Frontend Lead",
            feedback: "I have worked with Sahar more than two years as part of our mobile team, she is important team player, has a commitment towards the team and the work, with multiple skills as creating pixel perfect UI using react native for both mobile(IOS/android) and the web, handling complex UI logic, with the attention to the small details. she is fast learner for any new skill, and has the desire to learn more to increase her experience.",
            imageurl: "https://api.dicebear.com/7.x/initials/svg?seed=Yazan"
        }
    ];

    return (
        <section id="testimonials" className={styles.section}>
            <div className={styles.container}>
                <h2 className={styles.title}>Testimonials</h2>
                <div className={styles.grid}>
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.header}>
                                {testimonial.imageurl ? (
                                    <img
                                        src={testimonial.imageurl}
                                        alt={testimonial.name}
                                        className={styles.avatar}
                                    />
                                ) : (
                                    <div className={styles.avatarPlaceholder}>
                                        {testimonial.name.charAt(0)}
                                    </div>
                                )}
                                <div>
                                    <h3 className={styles.name}>{testimonial.name}</h3>
                                    <p className={styles.company}>{testimonial.company}</p>
                                </div>
                            </div>
                            <p className={styles.feedback}>"{testimonial.feedback}"</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
