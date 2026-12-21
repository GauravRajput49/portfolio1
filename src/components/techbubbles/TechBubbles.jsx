import React, { useEffect, useRef } from 'react';
import './TechBubbles.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const techs = [
    { name: 'TypeScript',    color: '#3178c6', size: 'lg' },
    { name: 'Node.js',       color: '#68a063', size: 'lg' },
    { name: 'React',         color: '#61dafb', size: 'md' },
    { name: 'Express.js',    color: '#a0a0a0', size: 'md' },
    { name: 'PostgreSQL',    color: '#336791', size: 'lg' },
    { name: 'Sequelize ORM', color: '#52b0e7', size: 'md' },
    { name: 'Prisma ORM',    color: '#4fa3c7', size: 'md' },
    { name: 'REST APIs',     color: '#6c6ce5', size: 'md' },
    { name: 'SendGrid',      color: '#1a82e2', size: 'sm' },
    { name: 'Git',           color: '#f05032', size: 'sm' },
    { name: 'JavaScript',    color: '#d4b800', size: 'md' },
    { name: 'Python',        color: '#3776ab', size: 'md' },
    { name: 'Redux',         color: '#764abc', size: 'sm' },
    { name: 'MySQL',         color: '#2fa4c2', size: 'sm' },
    { name: 'Zod',           color: '#5b8fe0', size: 'sm' },
    { name: 'Handlebars',    color: '#f0772b', size: 'sm' },
    { name: 'JWT / JWE Auth', color: '#d63aff', size: 'sm' },
    { name: 'Cron Jobs',     color: '#9b59b6', size: 'sm' },
    { name: 'Redis',         color: '#dc382d', size: 'md' },
    { name: 'AWS (S3 · SQS · EC2)', color: '#ff9900', size: 'md' },
    { name: 'Docker',        color: '#2496ed', size: 'sm' },
    { name: 'GitHub Actions', color: '#2088ff', size: 'sm' },
    { name: 'Microservices', color: '#00b894', size: 'md' },
    { name: 'App Security',  color: '#e17055', size: 'md' },
    { name: 'Jest / Vitest', color: '#e0577a', size: 'sm' },
    { name: 'React Query',   color: '#ff4154', size: 'sm' },
    { name: 'Joi',           color: '#0080ff', size: 'sm' },
    { name: 'HTML / CSS',    color: '#e34f26', size: 'sm' },
];

const TechBubbles = () => {
    const sectionRef = useRef();
    const bubblesRef = useRef([]);

    useEffect(() => {
        bubblesRef.current.forEach((bubble, i) => {
            if (!bubble) return;
            gsap.fromTo(bubble,
                { opacity: 0, scale: 0, y: 40 },
                {
                    opacity: 1, scale: 1, y: 0,
                    duration: 0.5,
                    delay: i * 0.05,
                    ease: 'back.out(2)',
                    scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
                }
            );
            gsap.to(bubble, {
                y: `${-3 - Math.random() * 3}px`,
                duration: 2 + Math.random() * 1.5,
                ease: 'sine.inOut',
                repeat: -1,
                yoyo: true,
                delay: Math.random() * 2
            });
        });
    }, []);

    return (
        <div ref={sectionRef} className="techbubbles">
            <h3 className="techbubbles__title">Tech Stack</h3>
            <div className="techbubbles__grid">
                {techs.map((tech, i) => (
                    <div
                        key={tech.name}
                        ref={el => bubblesRef.current[i] = el}
                        className={`techbubble techbubble--${tech.size}`}
                        style={{ '--bubble-color': tech.color, opacity: 0 }}
                    >
                        <span className="techbubble__dot" />
                        {tech.name}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TechBubbles;
