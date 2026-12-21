import React, { useState, useEffect, useRef } from "react";
import "./Resume.css";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import Button from "./Button";
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RiLinkedinBoxLine, RiGlobalLine } from 'react-icons/ri';
import WorkExperience from "./WorkExperience";

gsap.registerPlugin(ScrollTrigger);

const Resume = () => {
    const [tabIndex, setTabIndex] = useState(0);
    const sectionRef = useRef();
    const panelRefs = useRef({});

    useEffect(() => {
        gsap.fromTo(sectionRef.current,
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' } }
        );
    }, []);

    const animatePanel = (id) => {
        const panel = panelRefs.current[id];
        if (!panel) return;
        const items = panel.querySelectorAll('li');
        gsap.fromTo(items,
            { opacity: 0, x: -20 },
            { opacity: 1, x: 0, duration: 0.4, stagger: 0.08, ease: 'power2.out' }
        );
        gsap.fromTo(panel.querySelector('h2'),
            { opacity: 0, y: -10 },
            { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
        );
    };

    const handleTabSelect = (index) => {
        setTabIndex(index);
        setTimeout(() => animatePanel(WorkExperience[index].id), 50);
    };

    useEffect(() => {
        animatePanel(WorkExperience[0].id);
    }, []);

    return (
        <section ref={sectionRef} className="resume container section" id="resume" style={{ opacity: 0 }}>
            <h2 className="section__title">Experience</h2>
            <div className="resume__container">
                <Tabs
                    className="tabs"
                    selectedIndex={tabIndex}
                    onSelect={handleTabSelect}
                    selectedTabClassName={"is-active"}
                    selectedTabPanelClassName={"is-active"}
                >
                    <TabList className="tab__list">
                        {WorkExperience.map(({ id, company }) => (
                            <Tab className="tab" key={`company-${id}`}>
                                <Button>{company}</Button>
                            </Tab>
                        ))}
                    </TabList>

                    {WorkExperience.map(({ id, company, companyUrl, companyLinkedIn, yearsActive, title, information }) => (
                        <TabPanel className="tab__panel" key={`panel-${id}`}>
                            <div ref={el => panelRefs.current[id] = el}>
                                <h2 className="tab__panel-title">
                                    {title} @{' '}
                                    <a href={companyUrl} target="_blank" rel="noreferrer" className="tab__company-link">
                                        {company}
                                    </a>
                                </h2>
                                <div className="tab__company-links">
                                    <a href={companyUrl} target="_blank" rel="noreferrer" className="tab__company-badge">
                                        <RiGlobalLine /> Website
                                    </a>
                                    <a href={companyLinkedIn} target="_blank" rel="noreferrer" className="tab__company-badge">
                                        <RiLinkedinBoxLine /> LinkedIn
                                    </a>
                                </div>
                                <p className="tab__panel-subtitle">{yearsActive}</p>
                                <ul className="tab__panel-list">
                                    {information.map((info, i) => <li key={i}>{info}</li>)}
                                </ul>
                            </div>
                        </TabPanel>
                    ))}
                </Tabs>
            </div>
        </section>
    );
};

export default Resume;
