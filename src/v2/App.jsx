import React, { useCallback, useEffect, useRef, useState } from 'react';
import './v2.css';
import photo from '../assets/gaurav.png';
import cutout from '../assets/gaurav.png';
import { person, roles, stats, doors, story, questions, ability, toolkit } from './data';

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const resumeUrl = `${process.env.PUBLIC_URL}/Gaurav_Kumar_Resume.pdf`;

/* ---------- hooks ---------- */

// Live clock in the owner's time zone.
const useClock = () => {
    const fmt = () => {
        const d = new Date();
        const time = d.toLocaleTimeString('en-IN', { timeZone: person.timeZone, hour: 'numeric', minute: '2-digit' }).replace(' ', '').toLowerCase();
        const date = d.toLocaleDateString('en-GB', { timeZone: person.timeZone, day: 'numeric', month: 'long', year: 'numeric' });
        return { time, date };
    };
    const [now, setNow] = useState(fmt);
    useEffect(() => { const t = setInterval(() => setNow(fmt()), 15000); return () => clearInterval(t); }, []);
    return now;
};

// Adds .in to every .rv element as it scrolls into view.
const useReveal = (ready) => {
    useEffect(() => {
        if (!ready) return;
        const els = document.querySelectorAll('.v2 .rv:not(.in)');
        // anything already on screen shows straight away
        els.forEach(el => { if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('in'); });
        const io = new IntersectionObserver((entries) => {
            entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
        }, { threshold: 0.15 });
        els.forEach(el => io.observe(el));
        return () => io.disconnect();
    }, [ready]);
};

/* ---------- small pieces ---------- */

const Arrow = () => (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

const Pill = ({ dark, arrow, children, ...rest }) => (
    <button className={`pill ${dark ? 'pill--dark' : 'pill--outline'}`} {...rest}>
        <span>{children}</span>
        {arrow && <span className="pill__badge"><Arrow /></span>}
    </button>
);

/* ---------- loader: the door colours stack up, then slide away ---------- */

const Loader = ({ onReveal, onDone }) => {
    const [n, setN] = useState(0);
    const [leaving, setLeaving] = useState(false);
    useEffect(() => {
        if (reduced()) { onReveal(); onDone(); return; }
        let v = 0;
        const t = setInterval(() => {
            v = Math.min(100, v + 1 + Math.round(Math.random() * 3));
            setN(v);
            if (v >= 100) {
                clearInterval(t);
                // the last colour lands, then the curtain lifts and the pills fly apart
                setTimeout(() => setLeaving(true), 450);
                setTimeout(onReveal, 450 + 260);   // the page plays its entrance as it is uncovered
                setTimeout(onDone, 450 + 1300);
            }
        }, 40);
        return () => clearInterval(t);
    }, [onReveal, onDone]);
    // one pill per discipline, in the door colours; the last one is a pale rose like a light card on top
    const pills = [
        { label: person.name, c: '#262222' },
        ...doors.map((d, i) => ({ label: d.title, c: i === doors.length - 1 ? '#c9b3b3' : d.color })),
    ];
    const step = 100 / (pills.length + 1);
    return (
        <div className={`loader ${leaving ? 'loader--out' : ''}`} aria-hidden="true">
            <div className="loader__bg" />
            <div className="loader__hud">
                <span><b>{person.name}</b> · Portfolio</span>
                <span>Backend · Frontend · Cloud · Security</span>
            </div>
            <div className="loader__stack">
                {pills.map((p, i) => (
                    <div key={p.label} className={`loader__pill ${n >= i * step ? 'on' : ''} ${i === pills.length - 1 ? 'is-light' : ''}`} style={{ '--c': p.c, '--i': i, '--dir': i % 2 ? -1 : 1 }}>
                        <span>{p.label}</span>
                    </div>
                ))}
            </div>
            <div className="loader__bot">
                <span className="loader__lbl">Opening up the work</span>
                <span className="loader__num tnum">{String(n).padStart(3, '0')}</span>
            </div>
            <div className="loader__track"><i style={{ transform: `scaleX(${n / 100})` }} /></div>
        </div>
    );
};

/* ---------- pull cord: light / dark ---------- */

const Cord = ({ onPull }) => {
    const [pulled, setPulled] = useState(false);
    const pull = () => {
        setPulled(true);
        onPull();
        setTimeout(() => setPulled(false), 380);
    };
    return (
        <div className={`cord ${pulled ? 'cord--pulled' : ''}`}>
            <span className="cord__string" />
            <button className="cord__knob" onClick={pull} aria-label="Pull to switch light and dark mode" title="Pull me" />
        </div>
    );
};

/* ---------- header ---------- */

const Header = ({ onNav, openMenu, scrolled }) => {
    const { time, date } = useClock();
    const items = [
        { label: 'Home', to: 'home' },
        ...doors.slice(0, 4).map(d => ({ label: d.nav, door: d.id })),
        { label: 'My story', to: 'story' },
        { label: 'Contact', to: 'contact' },
    ];
    return (
        <header className={`hdr rv ${scrolled ? 'hdr--solid' : ''}`}>
            <div className="shell hdr__in">
                <nav aria-label="Primary">
                    <ul className="nav">
                        {items.map(it => (
                            <li key={it.label}><button onClick={() => onNav(it)}><span>{it.label}</span></button></li>
                        ))}
                    </ul>
                </nav>
                <button className="chip menu-btn" onClick={openMenu}>Menu</button>
                <div className="chip clock">
                    <span className="clock__lbl">Local time</span>
                    <span className="clock__time tnum">{time}</span>
                    <span className="clock__sep">•</span>
                    <span className="clock__date">{date}</span>
                </div>
            </div>
        </header>
    );
};

const NavMenu = ({ open, close, onNav }) => {
    const { time } = useClock();
    const items = [
        { label: 'Home', to: 'home' },
        ...doors.map(d => ({ label: d.title, door: d.id })),
        { label: 'My story', to: 'story' },
        { label: 'Contact', to: 'contact' },
    ];
    return (
        <div className={`navm ${open ? 'navm--open' : ''}`} aria-hidden={!open}>
            <div className="shell navm__top">
                <span className="brand">{person.name}</span>
                <button className="chip" onClick={close}>Close ✕</button>
            </div>
            <ul className="shell navm__list">
                {items.map((it, i) => (
                    <li key={it.label} style={{ '--i': i }}>
                        <button onClick={() => { close(); onNav(it); }}>{it.label}</button>
                    </li>
                ))}
            </ul>
            <div className="shell navm__bot"><span>Local time {time} IST</span></div>
        </div>
    );
};

/* ---------- flip calendar ---------- */

const FlipCalendar = () => {
    const [i, setI] = useState(0);
    const [flipping, setFlipping] = useState(false);
    useEffect(() => {
        const t = setInterval(() => {
            setFlipping(true);
            setTimeout(() => { setI(v => (v + 1) % roles.length); setFlipping(false); }, 520);
        }, 2800);
        return () => clearInterval(t);
    }, []);
    const next = (i + 1) % roles.length;
    const holes = Array.from({ length: 12 });
    return (
        <span className="cal rv" aria-hidden="true">
            <span className="cal__measure">{roles.map(w => <span key={w} className="cal__word">{w}</span>)}</span>
            <span className="cal__rings">{holes.map((_, k) => <i key={k} />)}</span>
            <span className="cal__page cal__page--under">
                <span className="cal__word">{roles[next]}</span>
                <span className="cal__no tnum">{String(next + 1).padStart(2, '0')} / {String(roles.length).padStart(2, '0')}</span>
            </span>
            <span className={`cal__page cal__page--top ${flipping ? 'is-flipping' : ''}`}>
                <span className="cal__word">{roles[i]}</span>
                <span className="cal__no tnum">{String(i + 1).padStart(2, '0')} / {String(roles.length).padStart(2, '0')}</span>
            </span>
            <span className="cal__base" />
        </span>
    );
};

/* ---------- hero ---------- */

const Hero = ({ onHire, onWork, onCard }) => (
    <section id="home" className="hero" aria-label="Introduction">
        <div className="shell hero__grid">
            <div className="hero__left">
                <p className="eyebrow rv"><i />{person.title} · {person.company}</p>
                <h1 className="h1">
                    <span className="sr-only">Hi, I'm {person.first}. I am a {roles.join(', ')}.</span>
                    <span aria-hidden="true">
                        <span className="line rv">Hi, I'm {person.first}.</span>
                        <span className="line soft rv">I am a</span>
                    </span>
                </h1>
                <FlipCalendar />
                <div className="ctas rv">
                    <Pill dark arrow onClick={onHire}>Hire me</Pill>
                    <Pill onClick={onWork}>See my work</Pill>
                    <a className="pill pill--outline" href={resumeUrl} download="Gaurav_Kumar_Resume.pdf"><span>Download CV</span></a>
                </div>
            </div>
            <figure className="fig rv">
                <div className="fig__arch">
                    <img src={cutout} alt={`Portrait of ${person.name}`} />
                </div>
                <button className="fig__card" onClick={onCard}>My ability card</button>
            </figure>
        </div>
        <div className="shell hero__bar rv">
            <span>Open to new roles</span>
            <span className="mid">{person.location} · Remote-friendly</span>
            <span className="scroll">Scroll to explore ↓</span>
        </div>
    </section>
);

/* ---------- ability card: a gold trading card that loads, tilts, drags round and flips ---------- */

// gold sparks drifting up behind the card (fixed positions so they don't jump between renders)
const SPARKS = Array.from({ length: 46 }, (_, i) => ({
    left: (i * 37.3) % 100,
    top: (i * 61.7) % 100,
    size: 2 + ((i * 7) % 9),
    dur: 3.2 + ((i * 13) % 9) * 0.45,
    delay: -((i * 1.7) % 6),
    blur: i % 3 === 0,
}));

const Dots = ({ score }) => (
    <span className="ac__dots" aria-hidden="true">
        {Array.from({ length: 10 }, (_, k) => <i key={k} className={k < Math.round(score / 10) ? 'on' : ''} />)}
    </span>
);

const AbilityCard = ({ open, close }) => {
    const cardRef = useRef();
    const drag = useRef(null);
    const [pct, setPct] = useState(0);
    const [flip, setFlip] = useState(false);
    const [spin, setSpin] = useState(0); // extra rotation from dragging

    // a short "loading the card" moment, like opening a pack
    useEffect(() => {
        if (!open) { setPct(0); setFlip(false); setSpin(0); return; }
        let v = 0;
        const t = setInterval(() => {
            v = Math.min(100, v + 4 + Math.random() * 7);
            setPct(Math.round(v));
            if (v >= 100) clearInterval(t);
        }, 45);
        return () => clearInterval(t);
    }, [open]);
    const loaded = pct >= 100;

    const tilt = (e) => {
        const el = cardRef.current; if (!el || drag.current) return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.setProperty('--rx', `${(0.5 - y) * 18}deg`);
        el.style.setProperty('--ry', `${(x - 0.5) * 22}deg`);
        el.style.setProperty('--mx', `${x * 100}%`);
        el.style.setProperty('--my', `${y * 100}%`);
    };
    const rest = () => { const el = cardRef.current; if (el) { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); } };
    const down = (e) => { drag.current = { x: e.clientX, spin }; e.currentTarget.setPointerCapture?.(e.pointerId); };
    const move = (e) => { if (drag.current) setSpin(drag.current.spin + (e.clientX - drag.current.x) * 0.6); else tilt(e); };
    const up = () => { if (!drag.current) return; drag.current = null; setSpin(s => Math.round(s / 180) * 180); };

    return (
        <div className={`ac ${open ? 'ac--open' : ''}`} aria-hidden={!open} role="dialog" aria-label="Ability card">
            <div className="ac__sparks" aria-hidden="true">
                {SPARKS.map((s, i) => (
                    <i key={i} style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size, animationDuration: `${s.dur}s`, animationDelay: `${s.delay}s`, filter: s.blur ? 'blur(1.5px)' : undefined }} />
                ))}
            </div>
            <div className="ac__title">
                <b>{person.name}</b>
                <em>Ability card</em>
            </div>
            <button className="ac__x" onClick={close}><span aria-hidden="true">✕</span> Close</button>

            {!loaded && (
                <div className="ac__ld">
                    <b>{person.name}</b>
                    <span className="ac__bar"><i style={{ transform: `scaleX(${pct / 100})` }} /></span>
                    <span className="ac__row"><span>Loading the card</span><span className="tnum">{pct}%</span></span>
                </div>
            )}

            <div className={`ac__stage ${loaded ? 'is-in' : ''}`}>
                <div
                    ref={cardRef}
                    className="tc"
                    style={{ '--spin': `${spin + (flip ? 180 : 0)}deg` }}
                    onPointerMove={move}
                    onPointerLeave={() => { up(); rest(); }}
                    onPointerDown={down}
                    onPointerUp={up}
                    onDoubleClick={() => setFlip(f => !f)}
                >
                    <div className="tc__in">
                        {/* front */}
                        <div className="tc__face tc__front">
                            <div className="tc__frame">
                                <div className="tc__plaque"><span>{person.name}</span></div>
                                <div className="tc__window">
                                    <img src={photo} alt={`${person.name}`} draggable="false" />
                                    <span className="tc__holo" />
                                </div>
                                <div className="tc__ribbon"><span>{person.title}</span></div>
                                <div className="tc__skills">
                                    {ability.skills.map(s => (
                                        <div key={s.name} className="tc__skill">
                                            <span className="tc__name">{s.name}</span>
                                            <Dots score={s.score} />
                                            <b className="tnum">{s.score}</b>
                                        </div>
                                    ))}
                                </div>
                                <div className="tc__foot">
                                    {ability.footer.map(f => <span key={f.k}><small>{f.k}</small> {f.v}</span>)}
                                </div>
                            </div>
                            <span className="tc__shine" />
                        </div>
                        {/* back */}
                        <div className="tc__face tc__back">
                            <div className="tc__frame tc__frame--back">
                                <div className="tc__mono">GK</div>
                                <div className="tc__stats">
                                    {stats.map(s => <div key={s.label}><b>{s.value}</b><span>{s.label}</span></div>)}
                                </div>
                                <div className="tc__foot"><span>{person.company}</span><span>Java Developer</span></div>
                            </div>
                            <span className="tc__shine" />
                        </div>
                    </div>
                </div>
            </div>

            <p className="ac__hint">Hover to tilt · drag to rotate · double-click to flip</p>
        </div>
    );
};

/* ---------- doors ---------- */

const Door = ({ d, hovered, setHover, onOpen, opening }) => (
    <li className={`unit ${hovered === d.id ? 'is-hover' : ''} ${hovered && hovered !== d.id ? 'is-dim' : ''} ${opening === d.id ? 'is-open' : ''}`}>
        <button
            className="doorway"
            style={{ '--door': d.color, '--door-dk': d.dark }}
            onMouseEnter={() => setHover(d.id)}
            onMouseLeave={() => setHover(null)}
            onFocus={() => setHover(d.id)}
            onBlur={() => setHover(null)}
            onClick={() => onOpen(d.id)}
            aria-label={`Open ${d.title}`}
        >
            <span className="casing">
                <span className="opening">
                    <span className="room" />
                    <span className="door">
                        <span className="door__panel" />
                        <span className="plate">{d.plate}</span>
                        <span className="handle" />
                    </span>
                </span>
            </span>
            <span className="leak" />
        </button>
    </li>
);

const Doors = ({ onOpen, opening }) => {
    const [hover, setHover] = useState(null);
    const info = doors.find(d => d.id === hover);
    return (
        <section id="works" className="doors" aria-labelledby="doorsTitle">
            <div className="shell doors__wall">
                <h2 id="doorsTitle" className="sr-only">My work, one door per skill</h2>
                <p className="paint rv">Pick a door. The work is behind it.</p>
                <p className="doors__hint rv">Hover to peek · click to walk in</p>
                <div className={`dinfo ${info ? 'dinfo--on' : ''}`} aria-live="polite">
                    {info && <>
                        <h3>{info.title}</h3>
                        <p>{info.intro}</p>
                        <ul>{info.points.map(p => <li key={p}>{p}</li>)}</ul>
                    </>}
                </div>
                <ul className="doors__row rv">
                    {doors.map(d => <Door key={d.id} d={d} hovered={hover} setHover={setHover} onOpen={onOpen} opening={opening} />)}
                </ul>
            </div>
            <div className="doors__floor" />
        </section>
    );
};

// Full-screen page behind a door.
const WorkPage = ({ id, close, onHire }) => {
    const d = doors.find(x => x.id === id);
    const ref = useRef();
    useEffect(() => { if (ref.current) ref.current.scrollTop = 0; }, [id]);
    return (
        <div ref={ref} className={`wp ${d ? 'wp--open' : ''}`} style={d ? { '--door': d.color, '--door-dk': d.dark } : undefined} aria-hidden={!d}>
            {d && (
                <div className="shell wp__in">
                    <button className="chip" onClick={close}>← Back to the doors</button>
                    <h1 className="wp__h">{d.title}</h1>
                    <p className="wp__p">{d.intro}</p>
                    <div className="wp__grid">
                        {d.work.map((w, i) => (
                            <article key={w.name} className="card" style={{ '--i': i }}>
                                <p className="card__meta">{w.meta}</p>
                                <h2>{w.name}</h2>
                                <p className="card__sub">{w.sub}</p>
                                <p className="card__desc">{w.desc}</p>
                                <ul className="card__tags">{w.tags.map(t => <li key={t}>{t}</li>)}</ul>
                                {w.link && <a className="card__link" href={w.link} target="_blank" rel="noreferrer">View on GitHub ↗</a>}
                            </article>
                        ))}
                    </div>
                    <div className="wp__cta">
                        <Pill dark arrow onClick={onHire}>Work with me</Pill>
                        <Pill onClick={close}>Try another door</Pill>
                    </div>
                </div>
            )}
        </div>
    );
};

/* ---------- story: the year rolls as you scroll the timeline ---------- */

const Digit = ({ d }) => (
    <span className="dg"><span className="dg__c" style={{ transform: `translateY(-${Number(d) * 10}%)` }}>0123456789</span></span>
);


const Toolkit = () => (
    <section id="toolkit" className="kit" aria-labelledby="kitTitle">
        <div className="shell">
            <p className="eyebrow rv"><i />Toolkit</p>
            <h2 id="kitTitle" className="kit__h rv">Everything I work with.</h2>
            <dl className="kit__list">
                {toolkit.map(g => (
                    <div key={g.group} className="kit__row rv">
                        <dt>{g.group}</dt>
                        <dd>{g.items.map(t => <span key={t} className="kit__pill">{t}</span>)}</dd>
                    </div>
                ))}
            </dl>
        </div>
    </section>
);

const Story = () => {
    const [active, setActive] = useState(0);
    const refs = useRef([]);
    useEffect(() => {
        const io = new IntersectionObserver((entries) => {
            entries.forEach(e => { if (e.isIntersecting) setActive(Number(e.target.dataset.i)); });
        }, { rootMargin: '-45% 0px -45% 0px' });
        refs.current.forEach(el => el && io.observe(el));
        return () => io.disconnect();
    }, []);
    const ch = story[active];
    return (
        <section id="story" className="story" aria-labelledby="storyTitle" style={{ '--tone': ch.tone }}>
            <div className="shell story__stage">
                <div className="story__clock">
                    <p className="eyebrow"><i />My story</p>
                    <h2 id="storyTitle" className="story__h">Let's go back in time.</h2>
                    <div className="story__yr" aria-label={ch.year}>{ch.year.split('').map((d, i) => <Digit key={i} d={d} />)}</div>
                    <p className="story__when">{ch.when}</p>
                    <p className="story__meter tnum"><b>{String(active + 1).padStart(2, '0')}</b> / {String(story.length).padStart(2, '0')}</p>
                </div>
                <ol className="story__list">
                    {story.map((c, i) => (
                        <li key={c.when + c.title} ref={el => (refs.current[i] = el)} data-i={i} className={`ch ${i === active ? 'ch--on' : ''} ${i < active ? 'ch--past' : ''}`} style={{ '--tone': c.tone }}>
                            <span className="ch__dot" />
                            <p className="ch__date">{c.when}</p>
                            <h3 className="ch__t">{c.title}</h3>
                            <p className="ch__org">{c.org}</p>
                            <ul className="ch__b">{c.points.map(p => <li key={p}>{p}</li>)}</ul>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
};

/* ---------- footer ---------- */

const Footer = ({ onHire, onNav }) => {
    const { time } = useClock();
    return (
        <footer id="contact" className="sf" aria-labelledby="sfTitle">
            <div className="shell sf__in">
                <p className="sf__eye rv"><i />Open to new roles</p>
                <h2 id="sfTitle" className="sf__h rv">Building something?<span>Let's make it happen.</span></h2>
                <p className="sf__p rv">I'm looking for software engineering roles and interesting projects: backend systems, full-stack products and secure platforms. Tell me what you're working on and I'll get back to you within a day.</p>
                <div className="sf__cta rv">
                    <Pill dark arrow onClick={onHire}>Hire me</Pill>
                    <a className="pill pill--ghost" href={resumeUrl} download="Gaurav_Kumar_Resume.pdf"><span>Download CV</span></a>
                </div>
                <div className="sf__cols rv">
                    <div>
                        <h3>Work</h3>
                        <ul>{doors.map(d => <li key={d.id}><button onClick={() => onNav({ door: d.id })}>{d.title}</button></li>)}</ul>
                    </div>
                    <div>
                        <h3>Navigate</h3>
                        <ul>
                            <li><button onClick={() => onNav({ to: 'home' })}>Home</button></li>
                            <li><button onClick={() => onNav({ to: 'story' })}>My story</button></li>
                            <li><button onClick={onHire}>Contact</button></li>
                        </ul>
                    </div>
                    <div>
                        <h3>Find me</h3>
                        <ul>
                            <li><a href={`mailto:${person.email}`}>{person.email}</a></li>
                            <li><a href={person.links.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></li>
                            <li><a href={person.links.github} target="_blank" rel="noreferrer">GitHub ↗</a></li>
                            <li><a href={person.links.linktree} target="_blank" rel="noreferrer">Linktree ↗</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3>Status</h3>
                        <ul>
                            <li className="st">Open to new roles</li>
                            <li className="st">{person.location} · Remote-friendly</li>
                            <li className="st">Local time {time}</li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="sf__name" aria-hidden="true">{person.name}</div>
            <div className="shell sf__bot">
                <span>© {new Date().getFullYear()} {person.name}. Designed and built by me.</span>
                <button onClick={() => onNav({ to: 'home' })}>Back to top ↑</button>
            </div>
        </footer>
    );
};

/* ---------- hire-me questionnaire, sent through the visitor's email app ---------- */

const HireModal = ({ open, close }) => {
    const [step, setStep] = useState(0);
    const [ans, setAns] = useState({});
    const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });
    const [err, setErr] = useState('');
    const [done, setDone] = useState(false);
    const total = questions.length + 1;

    useEffect(() => { if (open) { setStep(0); setAns({}); setErr(''); setDone(false); } }, [open]);

    const pick = (key, v) => { setAns(a => ({ ...a, [key]: v })); setTimeout(() => setStep(s => s + 1), 180); };

    const send = (e) => {
        e.preventDefault();
        if (!form.name.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) { setErr('Please add your name and a valid email.'); return; }
        const lines = [
            ...questions.map(q => `${q.q} ${ans[q.key] || '-'}`),
            '',
            `Name: ${form.name}`,
            `Email: ${form.email}`,
            form.company && `Company: ${form.company}`,
            '',
            form.message,
        ].filter(l => l !== false && l !== undefined);
        const subject = `${ans.reason || 'Hello'} — from ${form.name}`;
        window.location.href = `mailto:${person.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
        setDone(true);
    };

    return (
        <div className={`modal ${open ? 'modal--open' : ''}`} onClick={close} aria-hidden={!open}>
            <div className="modal__panel" role="dialog" aria-modal="true" aria-labelledby="mTitle" onClick={e => e.stopPropagation()}>
                <button className="modal__x" onClick={close} aria-label="Close">✕</button>
                {done ? (
                    <div className="msuccess">
                        <div className="msuccess__badge">✓</div>
                        <h2>Almost there</h2>
                        <p>Your email app has opened with the message ready. Press send there and I'll reply within one business day.</p>
                        <p className="msuccess__alt">Email app didn't open? Write to <a href={`mailto:${person.email}`}>{person.email}</a>.</p>
                        <Pill dark onClick={close}>Close</Pill>
                    </div>
                ) : (
                    <>
                        <p className="mhead">Hire me</p>
                        <h2 id="mTitle" className="mtitle">Tell me what you have in mind.<span>{total} quick steps.</span></h2>
                        <div className="qz__top"><span className="tnum">{step + 1} of {total}</span><span className="qz__bar"><i style={{ width: `${((step + 1) / total) * 100}%` }} /></span></div>
                        {step < questions.length ? (
                            <div className="qz" key={step}>
                                <p className="qz__q">{questions[step].q}</p>
                                {questions[step].options.map(o => (
                                    <button key={o} className={`qc ${ans[questions[step].key] === o ? 'qc--on' : ''}`} onClick={() => pick(questions[step].key, o)}>{o}</button>
                                ))}
                            </div>
                        ) : (
                            <form className="qz mform" onSubmit={send} key="form">
                                <p className="qz__q">Last step: how do I reach you?</p>
                                <label><span>Name</span><input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} autoComplete="name" /></label>
                                <label><span>Email</span><input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} autoComplete="email" /></label>
                                <label><span>Company (optional)</span><input value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} autoComplete="organization" /></label>
                                <label><span>Message</span><textarea rows="3" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} /></label>
                                {err && <p className="qz__err">{err}</p>}
                                <div className="mform__bot">
                                    <span>I reply within one business day.</span>
                                    <Pill dark arrow type="submit">Write the email</Pill>
                                </div>
                            </form>
                        )}
                        {step > 0 && <button className="qz__back" onClick={() => setStep(s => s - 1)}>← Back</button>}
                    </>
                )}
            </div>
        </div>
    );
};

/* ---------- app ---------- */

const V2App = () => {
    const [mode, setMode] = useState(() => localStorage.getItem('v2-mode') || 'light');
    const [ready, setReady] = useState(false);       // page revealed
    const [loading, setLoading] = useState(true);    // loader still on screen
    const [menu, setMenu] = useState(false);
    const [hire, setHire] = useState(false);
    const [card, setCard] = useState(false);
    const [door, setDoor] = useState(null);      // page shown behind a door
    const [opening, setOpening] = useState(null); // door mid-swing
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => { localStorage.setItem('v2-mode', mode); document.documentElement.dataset.mode = mode; }, [mode]);
    useEffect(() => {
        const on = () => setScrolled(window.scrollY > 40);
        window.addEventListener('scroll', on, { passive: true });
        return () => window.removeEventListener('scroll', on);
    }, []);
    useEffect(() => {
        const lock = menu || hire || card || !!door || !ready;
        document.body.style.overflow = lock ? 'hidden' : '';
    }, [menu, hire, card, door, ready]);
    useEffect(() => {
        const esc = (e) => { if (e.key === 'Escape') { setMenu(false); setHire(false); setCard(false); setDoor(null); } };
        window.addEventListener('keydown', esc);
        return () => window.removeEventListener('keydown', esc);
    }, []);
    // deep links such as /#story land on that section once the loader is gone
    useEffect(() => {
        if (!ready || !window.location.hash) return;
        const el = document.getElementById(window.location.hash.slice(1));
        if (el) el.scrollIntoView({ behavior: 'instant' });
    }, [ready]);
    useReveal(ready);

    const reveal = useCallback(() => setReady(true), []);
    const done = useCallback(() => setLoading(false), []);

    const openDoor = (id) => {
        if (reduced()) { setDoor(id); return; }
        setOpening(id);
        setTimeout(() => { setDoor(id); setOpening(null); }, 750);
    };

    const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' });

    const onNav = (it) => {
        setDoor(null);
        if (it.door) {
            scrollTo('works');
            setTimeout(() => openDoor(it.door), 700);
        } else if (it.to === 'contact') {
            scrollTo('contact');
        } else {
            scrollTo(it.to);
        }
    };

    return (
        <div className={`v2 ${ready ? 'ready' : ''} ${opening ? 'walking' : ''}`}>
            <a className="skip" href="#main">Skip to content</a>
            {loading && <Loader onReveal={reveal} onDone={done} />}
            <Header onNav={onNav} openMenu={() => setMenu(true)} scrolled={scrolled} />
            <Cord onPull={() => setMode(m => (m === 'light' ? 'dark' : 'light'))} />
            <main id="main">
                <Hero onHire={() => setHire(true)} onWork={() => scrollTo('works')} onCard={() => setCard(true)} />
                <Doors onOpen={openDoor} opening={opening} />
                <Story />
                <Toolkit />
            </main>
            <Footer onHire={() => setHire(true)} onNav={onNav} />
            <div className={`veil ${opening ? 'veil--on' : ''}`} style={opening ? { '--door': doors.find(d => d.id === opening).color } : undefined} />
            <WorkPage id={door} close={() => setDoor(null)} onHire={() => { setDoor(null); setHire(true); }} />
            <NavMenu open={menu} close={() => setMenu(false)} onNav={onNav} />
            <AbilityCard open={card} close={() => setCard(false)} />
            <HireModal open={hire} close={() => setHire(false)} />
        </div>
    );
};

export default V2App;
