import React, { useState, useEffect, useRef } from "react";
import "./Portfolio.css";
import Menu from "./Menu";
import { RiGithubLine, RiLockLine } from "react-icons/ri";
import { motion } from "framer-motion";
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Portfolio = () => {
    const [items, setItems] = useState(Menu);
    const [activeFilter, setActiveFilter] = useState(0);
    const sectionRef = useRef();
    const titleRef = useRef();
    const filtersRef = useRef();

    const filterItems = (cat) => setItems(Menu.filter(el => el.category.includes(cat)));

    useEffect(() => {
        gsap.fromTo(titleRef.current,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' } }
        );
        gsap.fromTo(filtersRef.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', delay: 0.2, scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' } }
        );
    }, []);

    const handleMouseMove = (e, card) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        gsap.to(card, { rotateY: x * 12, rotateX: -y * 12, transformPerspective: 700, scale: 1.03, duration: 0.35, ease: 'power2.out' });
    };

    const handleMouseLeave = (card) => {
        gsap.to(card, { rotateY: 0, rotateX: 0, scale: 1, duration: 0.7, ease: 'elastic.out(1, 0.5)' });
    };

    return (
        <section ref={sectionRef} className="portfolio container section" id="portfolio">
            <h2 ref={titleRef} className="section__title" style={{ opacity: 0 }}>Recent Projects</h2>

            <div ref={filtersRef} className="portfolio__filters" style={{ opacity: 0 }}>
                {[['All', 0, () => { setItems(Menu); setActiveFilter(0); }],
                  ['Frontend', 1, () => { filterItems('Frontend'); setActiveFilter(1); }],
                  ['Backend', 2, () => { filterItems('Backend'); setActiveFilter(2); }]
                ].map(([label, idx, fn]) => (
                    <span key={label}
                        className={activeFilter === idx ? 'portfolio__item portfolio__item-active' : 'portfolio__item'}
                        onClick={fn}>{label}</span>
                ))}
            </div>

            <div className="portfolio__container grid">
                {items.map((elem) => {
                    const { id, image, title, stack, description, category, repositoryUrl } = elem;
                    return (
                        <motion.div
                            layout
                            animate={{ opacity: 1 }}
                            initial={{ opacity: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="portfolio__card"
                            key={id}
                            style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
                            onMouseMove={e => handleMouseMove(e, e.currentTarget)}
                            onMouseLeave={e => handleMouseLeave(e.currentTarget)}
                        >
                            <div className="portfolio__thumbnail">
                                <img src={image} alt={title} className="portfolio__img" height="200" />
                                <div className="portfolio__mask" />
                            </div>

                            <span className="portfolio__category">{category.join(' · ')}</span>
                            <h3 className="portfolio__title">{title}</h3>

                            <div className="portfolio__info">
                                <p className="portfolio__description">{description}</p>
                                <p className="portfolio__stack">{stack}</p>
                            </div>

                            <div className="portfolio__actions">
                                {repositoryUrl ? (
                                    <a href={repositoryUrl} target="_blank" rel="noreferrer"
                                        className="portfolio__action-btn" title="View on GitHub">
                                        <RiGithubLine /> GitHub
                                    </a>
                                ) : (
                                    <span className="portfolio__action-btn portfolio__action-btn--private">
                                        <RiLockLine /> Private Repo
                                    </span>
                                )}
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </section>
    );
};

export default Portfolio;
