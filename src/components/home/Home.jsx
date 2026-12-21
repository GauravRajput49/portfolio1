import React, { useEffect, useRef } from 'react';
import './Home.css';
import Me from '../../assets/gaurav.png';
import HeaderSocials from './HeaderSocials';
import ScrollDown from './ScrollDown';
import Shapes from './Shapes';
import HeroSphere from './HeroSphere';
import { gsap } from 'gsap';

const Home = () => {
    const sectionRef = useRef();
    const imgWrapRef = useRef();
    const imgRef = useRef();
    const nameRef = useRef();
    const eduRef = useRef();
    const socialsRef = useRef();
    const btnRef = useRef();
    const typeStarted = useRef(false);

    useEffect(() => {
        // Prevent StrictMode double-run
        if (typeStarted.current) return;
        typeStarted.current = true;

        const name = nameRef.current;
        const text = name.textContent;
        name.innerHTML = text.split('').map(char =>
            char === ' '
                ? '<span style="display:inline-block">&nbsp;</span>'
                : `<span style="display:inline-block;opacity:0;transform:translateY(60px)">${char}</span>`
        ).join('');
        const letters = name.querySelectorAll('span');

        const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
        tl.fromTo(imgWrapRef.current,
            { opacity: 0, scale: 0.3, rotate: -15 },
            { opacity: 1, scale: 1, rotate: 0, duration: 0.9 }
        )
        .to(letters, { opacity: 1, y: 0, duration: 0.05, stagger: 0.04, ease: 'back.out(1.7)' }, '-=0.3')
        .call(() => {
            const edu = eduRef.current;
            if (!edu) return;
            const txt = edu.dataset.text;
            edu.style.opacity = '1';
            edu.textContent = '';
            let i = 0;
            const type = () => {
                if (!eduRef.current) return;
                if (i < txt.length) {
                    eduRef.current.textContent += txt[i++];
                    setTimeout(type, 50);
                }
            };
            type();
        }, null, '-=0.1')
        .fromTo(socialsRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 }, '+=0.8')
        .fromTo(btnRef.current, { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(2)' }, '-=0.2');
    }, []);

    useEffect(() => {
        const section = sectionRef.current;
        const wrap = imgWrapRef.current;

        const onMove = (e) => {
            const { innerWidth, innerHeight } = window;
            const x = (e.clientX / innerWidth - 0.5) * 2;
            const y = (e.clientY / innerHeight - 0.5) * 2;
            gsap.to(wrap, {
                rotateY: x * 18, rotateX: -y * 18,
                transformPerspective: 700, duration: 0.6, ease: 'power2.out',
            });
        };
        const onLeave = () => gsap.to(wrap, { rotateY: 0, rotateX: 0, duration: 0.8, ease: 'elastic.out(1, 0.5)' });

        section.addEventListener('mousemove', onMove);
        section.addEventListener('mouseleave', onLeave);
        return () => {
            section.removeEventListener('mousemove', onMove);
            section.removeEventListener('mouseleave', onLeave);
        };
    }, []);

    const onBtnEnter = (e) => gsap.to(e.currentTarget, { scale: 1.1, duration: 0.3, ease: 'power2.out' });
    const onBtnLeave = (e) => gsap.to(e.currentTarget, { scale: 1, duration: 0.3, ease: 'power2.inOut' });

    return (
        <section ref={sectionRef} className="home container" id='home'>
            <div className="intro">
                <div ref={imgWrapRef} className="home__img-wrap" style={{ opacity: 0 }}>
                    <img
                        ref={imgRef}
                        src={Me}
                        alt="Gaurav Kumar"
                        className='home__img'
                        width='120'
                        style={{ borderRadius: '50%', objectFit: 'cover', height: '120px', objectPosition: 'center 10%' }}
                    />
                    <div className="home__img-glow" />
                </div>

                <h1 ref={nameRef} className="home__name">Gaurav Kumar</h1>
                <span
                    ref={eduRef}
                    className="home__education"
                    data-text="Java Developer"
                    style={{ opacity: 0 }}
                >Java Developer</span>

                <div ref={socialsRef} style={{ opacity: 0 }}>
                    <HeaderSocials />
                </div>

                <a
                    ref={btnRef}
                    href="#contact"
                    className="btn"
                    style={{ opacity: 0, display: 'inline-block' }}
                    onMouseEnter={onBtnEnter}
                    onMouseLeave={onBtnLeave}
                >
                    Contact Me
                </a>
            </div>

            <ScrollDown />
            <HeroSphere />
            <Shapes />
        </section>
    );
};

export default Home;
