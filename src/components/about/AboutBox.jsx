import React, { useEffect, useRef } from 'react';
import { RiFireLine, RiCupLine, RiTrophyLine, RiCodeSSlashLine, RiStarLine, RiGroupLine } from 'react-icons/ri';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const boxes = [
    { icon: RiFireLine,        value: null, suffix: '',  label: 'B.Tech Graduation', display: '2025' },
    { icon: RiCupLine,         value: 7,  suffix: '.1', label: 'University CGPA' },
    { icon: RiGroupLine,       value: null,  suffix: '', label: 'Customer Support', display: 'CRM' },
    { icon: RiTrophyLine,      value: null, suffix: '',  label: 'Communication Club',  display: 'Trainer' },
    { icon: RiStarLine,        value: null, suffix: '',  label: 'Coding Competition',  display: 'Blind' },
    { icon: RiCodeSSlashLine,  value: null, suffix: '',  label: 'Java & SQL', display: 'Core' },
];

const AboutBox = () => {
    const boxesRef = useRef([]);
    const numsRef  = useRef([]);
    const wrapperRef = useRef();

    useEffect(() => {
        gsap.fromTo(boxesRef.current,
            { opacity: 0, y: 30, scale: 0.85 },
            {
                opacity: 1, y: 0, scale: 1,
                duration: 0.5, stagger: 0.1, ease: 'back.out(1.7)',
                scrollTrigger: { trigger: wrapperRef.current, start: 'top 85%' }
            }
        );

        numsRef.current.forEach((el, i) => {
            const box = boxes[i];
            if (box.value === null || !el) return;
            const obj = { val: 0 };
            gsap.to(obj, {
                val: box.value,
                duration: 1.8,
                ease: 'power2.out',
                delay: i * 0.1,
                scrollTrigger: { trigger: wrapperRef.current, start: 'top 85%' },
                onUpdate() { el.textContent = Math.round(obj.val) + box.suffix; }
            });
        });
    }, []);

    return (
        <div ref={wrapperRef} className="about__boxes grid">
            {boxes.map(({ icon: Icon, value, suffix, label, display }, i) => (
                <div
                    key={label}
                    className="about__box"
                    ref={el => boxesRef.current[i] = el}
                    style={{ opacity: 0 }}
                >
                    <Icon className='about__icon' />
                    <div>
                        <h3 className="about__title" ref={el => numsRef.current[i] = el}>
                            {display || (value !== null ? '0' + suffix : '')}
                        </h3>
                        <span className="about__subtitle">{label}</span>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default AboutBox;
