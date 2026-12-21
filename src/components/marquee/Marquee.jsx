import React from 'react';
import './Marquee.css';

const items = [
    'BACKEND DEVELOPER', 'NODE.JS', 'TYPESCRIPT', 'EXPRESS.JS',
    'POSTGRESQL', 'PRISMA ORM', 'REST APIs', 'REACT', 'SENDGRID',
    'SOFTWARE ENGINEER', 'MICROSERVICES', 'AWS', 'DOCKER', 'REDIS',
    'APP SECURITY', 'CRON JOBS', 'AUDIT TRAIL', 'B2B SaaS',
];

const Marquee = () => {
    return (
        <div className="marquee-wrapper">
            <div className="marquee-track">
                {[...items, ...items].map((item, i) => (
                    <span key={i} className="marquee-item">
                        {item} <span className="marquee-dot">•</span>
                    </span>
                ))}
            </div>
        </div>
    );
};

export default Marquee;
