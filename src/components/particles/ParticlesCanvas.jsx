import React, { useEffect, useRef } from 'react';

const ParticlesCanvas = ({ theme }) => {
    const canvasRef = useRef();
    const mouse = useRef({ x: null, y: null });

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animId;
        let particles = [];

        const isDark = () => theme === 'dark';

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        class Particle {
            constructor() { this.reset(true); }

            reset(initial = false) {
                this.x = Math.random() * canvas.width;
                this.y = initial ? Math.random() * canvas.height : (Math.random() < 0.5 ? -5 : canvas.height + 5);
                this.baseVx = (Math.random() - 0.5) * 0.5;
                this.baseVy = (Math.random() - 0.5) * 0.5;
                this.vx = this.baseVx;
                this.vy = this.baseVy;
                this.radius = Math.random() * 1.8 + 0.8;
                this.baseOpacity = Math.random() * 0.35 + 0.45;
                this.opacity = this.baseOpacity;
                this.pulseSpeed = Math.random() * 0.02 + 0.005;
                this.pulseOffset = Math.random() * Math.PI * 2;
            }

            update(t) {
                const mx = mouse.current.x;
                const my = mouse.current.y;

                if (mx !== null) {
                    const dx = this.x - mx;
                    const dy = this.y - my;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 120) {
                        const force = (120 - dist) / 120;
                        this.vx += (dx / dist) * force * 0.8;
                        this.vy += (dy / dist) * force * 0.8;
                    }
                }

                this.vx += (this.baseVx - this.vx) * 0.03;
                this.vy += (this.baseVy - this.vy) * 0.03;
                this.x += this.vx;
                this.y += this.vy;

                this.opacity = this.baseOpacity + Math.sin(t * this.pulseSpeed + this.pulseOffset) * 0.1;

                if (this.x < -10 || this.x > canvas.width + 10 || this.y < -10 || this.y > canvas.height + 10) {
                    this.reset();
                }
            }

            draw() {
                const color = isDark()
                    ? `rgba(150,140,255,${this.opacity})`
                    : `rgba(80,60,220,${this.opacity})`;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = color;
                ctx.shadowBlur = isDark() ? 8 : 6;
                ctx.shadowColor = isDark() ? 'rgba(150,140,255,0.8)' : 'rgba(80,60,220,0.6)';
                ctx.fill();
                ctx.shadowBlur = 0;
            }
        }

        const init = () => {
            particles = [];
            const count = Math.min(Math.floor((canvas.width * canvas.height) / 11000), 90);
            for (let i = 0; i < count; i++) particles.push(new Particle());
        };

        const connectParticles = () => {
            const maxDist = 140;
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = dx * dx + dy * dy;
                    if (dist < maxDist * maxDist) {
                        const alpha = (1 - Math.sqrt(dist) / maxDist) * (isDark() ? 0.5 : 0.3);
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = isDark()
                            ? `rgba(150,140,255,${alpha})`
                            : `rgba(80,60,220,${alpha})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            }
        };

        let t = 0;
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            t++;
            particles.forEach(p => { p.update(t); p.draw(); });
            connectParticles();
            animId = requestAnimationFrame(animate);
        };

        const onMouseMove = (e) => { mouse.current.x = e.clientX; mouse.current.y = e.clientY; };
        const onMouseLeave = () => { mouse.current.x = null; mouse.current.y = null; };
        const onResize = () => { resize(); init(); };

        resize();
        init();
        animate();

        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('mouseleave', onMouseLeave);
        window.addEventListener('resize', onResize);

        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('mouseleave', onMouseLeave);
            window.removeEventListener('resize', onResize);
        };
    }, [theme]);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'fixed',
                inset: 0,
                zIndex: 0,
                pointerEvents: 'none',
            }}
        />
    );
};

export default ParticlesCanvas;
