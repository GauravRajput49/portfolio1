import './App.css';
import { useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import useLocalStorage from 'use-local-storage';

import Sidebar from './components/sidebar/Sidebar';
import Home from './components/home/Home';
import About from './components/about/About';
import Services from './components/services/Services';
import Resume from './components/resume/Resume';
import Portfolio from './components/portfolio/Portfolio';
import Contact from './components/contact/Contact';
import CursorGlow from './components/cursor/CursorGlow';
import Preloader from './components/preloader/Preloader';
import Marquee from './components/marquee/Marquee';
import ParticlesCanvas from './components/particles/ParticlesCanvas';
import Aurora from './components/aurora/Aurora';
import TechKeyboard from './components/techkeyboard/TechKeyboard';

gsap.registerPlugin(ScrollTrigger);

function App() {
    const defaultDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const [theme, setTheme] = useLocalStorage('theme', defaultDark ? 'dark' : 'light');
    const [loading, setLoading] = useState(true);

    const switchTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
    };

    useEffect(() => {
        if (!loading) {
            gsap.utils.toArray('.section__title').forEach(title => {
                if (!ScrollTrigger.getById(title)) {
                    gsap.fromTo(title,
                        { opacity: 0, y: 30 },
                        {
                            opacity: 1, y: 0, duration: 0.6, ease: 'power3.out',
                            scrollTrigger: { trigger: title, start: 'top 85%' }
                        }
                    );
                }
            });
        }
    }, [loading]);

    return (
        <div className="app" data-theme={theme}>
            {loading && <Preloader onComplete={() => setLoading(false)} />}
            <Aurora />
            <ParticlesCanvas theme={theme} />
            <CursorGlow />
            <Sidebar theme={theme} switchTheme={switchTheme} />
            <main className='main'>
                <Home />
                <Marquee />
                <About />
                <TechKeyboard />
                <Services />
                <Resume />
                <Portfolio />
                <Contact theme={theme} />
            </main>
        </div>
    );
}

export default App;
