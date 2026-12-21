import React, { useEffect, useRef } from 'react';
import './CursorGlow.css';
import { gsap } from 'gsap';

const CursorGlow = () => {
    const dotRef = useRef();
    const glowRef = useRef();

    useEffect(() => {
        const dot = dotRef.current;
        const glow = glowRef.current;

        const moveCursor = (e) => {
            gsap.to(dot, { x: e.clientX, y: e.clientY, duration: 0.1 });
            gsap.to(glow, { x: e.clientX, y: e.clientY, duration: 0.35, ease: 'power2.out' });
        };

        const handleMouseEnterLink = () => {
            gsap.to(dot, { scale: 2.5, duration: 0.2 });
            gsap.to(glow, { scale: 1.6, opacity: 0.8, duration: 0.3 });
        };

        const handleMouseLeaveLink = () => {
            gsap.to(dot, { scale: 1, duration: 0.2 });
            gsap.to(glow, { scale: 1, opacity: 0.4, duration: 0.3 });
        };

        window.addEventListener('mousemove', moveCursor);

        const links = document.querySelectorAll('a, button, .services__card, .portfolio__card');
        links.forEach(el => {
            el.addEventListener('mouseenter', handleMouseEnterLink);
            el.addEventListener('mouseleave', handleMouseLeaveLink);
        });

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            links.forEach(el => {
                el.removeEventListener('mouseenter', handleMouseEnterLink);
                el.removeEventListener('mouseleave', handleMouseLeaveLink);
            });
        };
    }, []);

    return (
        <>
            <div ref={glowRef} className="cursor-glow" />
            <div ref={dotRef} className="cursor-dot" />
        </>
    );
};

export default CursorGlow;
