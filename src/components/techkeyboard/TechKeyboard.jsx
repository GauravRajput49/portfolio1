import React, { useEffect, useRef } from 'react';
import './TechKeyboard.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
    SiTypescript, SiNodedotjs, SiReact, SiExpress,
    SiPostgresql, SiPrisma, SiGit, SiJavascript,
    SiPython, SiRedux,
    SiAmazonaws, SiDocker, SiRedis, SiSequelize, SiGithubactions,
} from 'react-icons/si';
import {
    RiCodeSSlashLine, RiMailSendLine,
    RiShieldCheckLine, RiTimerLine, RiLockPasswordLine,
} from 'react-icons/ri';

gsap.registerPlugin(ScrollTrigger);

const rows = [
    [
        { icon: SiTypescript,      name: 'TypeScript',   color: '#3178c6', shadow: '#1a4d8a' },
        { icon: SiNodedotjs,       name: 'Node.js',      color: '#3d7a3a', shadow: '#1e4a1c' },
        { icon: SiReact,           name: 'React',        color: '#1a8fa8', shadow: '#0d5c6b' },
        { icon: SiPython,          name: 'Python',       color: '#3776ab', shadow: '#1d4a72' },
    ],
    [
        { icon: SiExpress,         name: 'Express.js',   color: '#666',    shadow: '#333' },
        { icon: SiPostgresql,      name: 'PostgreSQL',   color: '#2d6a9f', shadow: '#163d5e' },
        { icon: SiPrisma,          name: 'Prisma ORM',   color: '#2d6e6e', shadow: '#163a3a' },
        { icon: SiSequelize,       name: 'Sequelize',    color: '#2b7fb8', shadow: '#164a6e' },
    ],
    [
        { icon: RiCodeSSlashLine,  name: 'REST APIs',    color: '#6c3fc5', shadow: '#3f1a82' },
        { icon: SiGit,             name: 'Git',          color: '#c0391e', shadow: '#7a1f08' },
        { icon: SiJavascript,      name: 'JavaScript',   color: '#a8900a', shadow: '#6b5a00' },
        { icon: SiRedux,           name: 'Redux',        color: '#764abc', shadow: '#4a2a82' },
    ],
    [
        { icon: RiMailSendLine,    name: 'SendGrid',     color: '#1260a8', shadow: '#083566' },
        { icon: RiShieldCheckLine, name: 'Zod',          color: '#3068b7', shadow: '#1a3d82' },
        { icon: RiLockPasswordLine,name: 'JWT Auth',     color: '#d63aff', shadow: '#8a1aaa' },
        { icon: RiTimerLine,       name: 'Cron Jobs',    color: '#9b59b6', shadow: '#5e2d82' },
    ],
    [
        { icon: SiAmazonaws,       name: 'AWS',          color: '#c77700', shadow: '#7a4900' },
        { icon: SiDocker,          name: 'Docker',       color: '#1d7fd1', shadow: '#0f4a7d' },
        { icon: SiRedis,           name: 'Redis',        color: '#c0302a', shadow: '#741a16' },
        { icon: SiGithubactions,   name: 'GitHub Actions', color: '#2a6fd6', shadow: '#143f80' },
    ],
];

const TechKeyboard = () => {
    const sectionRef  = useRef();
    const keyboardRef = useRef();
    const keysRef     = useRef([]);

    useEffect(() => {
        const kb   = keyboardRef.current;
        const keys = keysRef.current.filter(Boolean);

        gsap.set(kb,   { rotateX: 75, opacity: 0, y: 100, scale: 0.85 });
        gsap.set(keys, { opacity: 0, scale: 0.3, rotateY: -90 });

        const show = () => {
            gsap.killTweensOf([kb, ...keys]);
            gsap.to(kb, { rotateX: 28, opacity: 1, y: 0, scale: 1, duration: 0.9, ease: 'power3.out', overwrite: true });
            gsap.to(keys, { opacity: 1, scale: 1, rotateY: 0, duration: 0.4, stagger: { amount: 0.9, from: 'random' }, ease: 'back.out(1.7)', overwrite: true });
        };

        const hide = () => {
            gsap.killTweensOf([kb, ...keys]);
            gsap.to(kb,   { rotateX: 75, opacity: 0, y: 100, scale: 0.85, duration: 0.5, ease: 'power3.in', overwrite: true });
            gsap.to(keys, { opacity: 0, scale: 0.3, duration: 0.25, overwrite: true });
        };

        const st = ScrollTrigger.create({
            trigger: sectionRef.current,
            start: 'top 92%',
            end: 'bottom 8%',
            onEnter: show, onLeave: hide, onEnterBack: show, onLeaveBack: hide,
        });

        return () => { st.kill(); gsap.killTweensOf([kb, ...keys]); };
    }, []);

    const handleKeyPress = (e) => {
        const face = e.currentTarget.querySelector('.techkb__key-face');
        const side = e.currentTarget.querySelector('.techkb__key-side');
        gsap.to(face, { y: 5, duration: 0.08, yoyo: true, repeat: 1 });
        gsap.to(side, { height: 2, bottom: -2, duration: 0.08, yoyo: true, repeat: 1 });
    };

    return (
        <section ref={sectionRef} className="techkb container section" id="skills">
            <h2 className="section__title">Tech Stack</h2>
            <p className="techkb__subtitle">Hover a key — press to feel it</p>

            <div className="techkb__scene">
                <div ref={keyboardRef} className="techkb__keyboard">
                    {rows.map((row, rowIdx) => (
                        <div
                            key={rowIdx}
                            className="techkb__row"
                            style={{ marginLeft: `${rowIdx * 20}px` }}
                        >
                            {row.map((key, keyIdx) => {
                                const globalIdx = rows.slice(0, rowIdx).reduce((n, r) => n + r.length, 0) + keyIdx;
                                return (
                                    <div
                                        key={key.name}
                                        ref={el => keysRef.current[globalIdx] = el}
                                        className="techkb__key"
                                        style={{ '--kc': key.color, '--ks': key.shadow }}
                                        onMouseDown={handleKeyPress}
                                    >
                                        <div className="techkb__key-face">
                                            <key.icon className="techkb__key-icon" />
                                            <span className="techkb__key-name">{key.name}</span>
                                        </div>
                                        <div className="techkb__key-side" />
                                        <div className="techkb__key-tooltip">{key.name}</div>
                                    </div>
                                );
                            })}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TechKeyboard;
