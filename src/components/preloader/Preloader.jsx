import React, { useEffect, useRef } from 'react';
import './Preloader.css';
import { gsap } from 'gsap';

const Preloader = ({ onComplete }) => {
    const overlayRef = useRef();
    const counterRef = useRef();
    const barRef = useRef();
    const lettersRef = useRef([]);

    useEffect(() => {
        const letters = lettersRef.current;

        gsap.fromTo(letters,
            { y: 80, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, stagger: 0.07, ease: 'power4.out', delay: 0.1 }
        );

        const obj = { val: 0 };
        gsap.to(obj, {
            val: 100,
            duration: 2.2,
            ease: 'power2.inOut',
            delay: 0.3,
            onUpdate() {
                const v = Math.round(obj.val);
                if (counterRef.current) counterRef.current.textContent = v + '%';
                if (barRef.current) barRef.current.style.width = v + '%';
            },
            onComplete() {
                gsap.to(overlayRef.current, {
                    yPercent: -100,
                    duration: 1,
                    ease: 'power4.inOut',
                    delay: 0.2,
                    onComplete
                });
            }
        });
    }, [onComplete]);

    const name = 'KUMAR YASH';

    return (
        <div ref={overlayRef} className="preloader">
            <div className="preloader__name">
                {name.split('').map((char, i) => (
                    <span
                        key={i}
                        ref={el => lettersRef.current[i] = el}
                        className="preloader__letter"
                        style={{ display: 'inline-block', opacity: 0 }}
                    >
                        {char === ' ' ? ' ' : char}
                    </span>
                ))}
            </div>
            <p className="preloader__role">Associate Software Engineer</p>
            <div className="preloader__bottom">
                <span ref={counterRef} className="preloader__counter">0%</span>
                <div className="preloader__bar-bg">
                    <div ref={barRef} className="preloader__bar" />
                </div>
            </div>
        </div>
    );
};

export default Preloader;
