import React, { useEffect, useRef } from 'react';
import './About.css';
import Image from '../../assets/gaurav.png';
import AboutBox from './AboutBox';
import TechBubbles from '../techbubbles/TechBubbles';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
    const sectionRef = useRef();
    const cardRef    = useRef();
    const dataRef    = useRef();


    // Scroll entrance
    useEffect(() => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' } });
        tl.fromTo(cardRef.current,  { opacity: 0, x: -60 }, { opacity: 1, x: 0, duration: 0.7, ease: 'power3.out' })
          .fromTo(dataRef.current,  { opacity: 0, x:  60 }, { opacity: 1, x: 0, duration: 0.7, ease: 'power3.out' }, '-=0.5');
    }, []);

    // 3D tilt on mouse move
    useEffect(() => {
        const card = cardRef.current;
        const onMove = (e) => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 2;
            const y = ((e.clientY - rect.top)  / rect.height - 0.5) * 2;
            gsap.to(card, { rotateY: x * 14, rotateX: -y * 14, transformPerspective: 800, duration: 0.4, ease: 'power2.out' });
        };
        const onLeave = () => gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.7, ease: 'elastic.out(1,0.5)' });
        card.addEventListener('mousemove', onMove);
        card.addEventListener('mouseleave', onLeave);
        return () => { card.removeEventListener('mousemove', onMove); card.removeEventListener('mouseleave', onLeave); };
    }, []);

    return (
        <section ref={sectionRef} className="about container section" id="about">
            <h2 className="section__title">About Me</h2>

            <div className="about__container grid">

                {/* ── 3D Photo Card ── */}
                <div ref={cardRef} className="about__photo-card" style={{ opacity: 0 }}>
                    <div className="about__photo-inner">
                        <img src={Image} alt="Gaurav Kumar" className="about__photo" />
                        <div className="about__photo-overlay" />
                    </div>

                    {/* Floating badges — all 4 corners */}
                    <div className="about__badge about__badge--tl">
                        <span className="about__badge-num">2025</span>
                        <span className="about__badge-txt">Graduate</span>
                    </div>
                    <div className="about__badge about__badge--tr">
                        <span className="about__badge-icon">⚡</span>
                        <span className="about__badge-txt">Java</span>
                    </div>
                    <div className="about__badge about__badge--bl">
                        <span className="about__badge-num">7.1</span>
                        <span className="about__badge-txt">CGPA</span>
                    </div>
                    <div className="about__badge about__badge--br">
                        <span className="about__badge-num">ML</span>
                        <span className="about__badge-txt">Projects</span>
                    </div>

                    {/* Decorative corner dots */}
                    <div className="about__card-dot about__card-dot--1" />
                    <div className="about__card-dot about__card-dot--2" />
                </div>

                {/* ── Text Content ── */}
                <div ref={dataRef} className="about__data grid" style={{ opacity: 0 }}>
                    <div className="about__info">
                        <p className="about__description">
                            Hello! I'm Gaurav Kumar, a Computer Science graduate based in India. I completed my B.Tech in Computer Science and Engineering from Gandhi Institute of Engineering and Technology University, Odisha, in April 2025 with a CGPA of 7.1.<br /><br />
                            I have strong fundamentals in Java, SQL, object-oriented programming, data structures and algorithms. My project experience includes building a Spotify Clone and a Python-based face recognition system using face_recognition API and OpenCV. I am currently focused on deepening my Java expertise and seeking an entry-level Java Developer role.<br /><br />
                            Here are a few technologies and concepts I work with:
                        </p>
                        <ul className="about__list">
                            <li>Java</li>
                            <li>Python</li>
                            <li>SQL / MySQL</li>
                            <li>JSP</li>
                            <li>Data Structures &amp; Algorithms</li>
                            <li>Object-Oriented Programming</li>
                            <li>DBMS / Operating Systems</li>
                            <li>Power BI &amp; Salesforce</li>
                        </ul>
                        <a className="btn" href="/Gaurav_Kumar_Resume.pdf" download="Gaurav_Kumar_Resume.pdf">Download CV</a>
                        <TechBubbles />
                    </div>
                </div>
            </div>

            <AboutBox />
        </section>
    );
};

export default About;
