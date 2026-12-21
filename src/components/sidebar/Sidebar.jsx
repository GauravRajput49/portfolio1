import React, { useState } from "react";
import "./Sidebar.css";
import Logo from "../../assets/gk-logo.svg";
import LightLogo from "../../assets/gk-logo.svg";

import {
    RiHome2Line,
    RiUser3Line,
    RiBriefcase2Line,
    RiStackLine,
    RiChat3Line,
    RiKeyboardLine,
    RiMoonLine,
    RiSunLine,
    RiMenu2Line,
} from "react-icons/ri";


const Sidebar = (props) => {
    const [toggle, showMenu] = useState(false);

    return (
        <>
            {/* Overlay — closes menu when tapped outside on mobile */}
            <div
                className={toggle ? 'nav__overlay nav__overlay--visible' : 'nav__overlay'}
                onClick={() => showMenu(false)}
            />

            <aside className={toggle ? 'aside show-menu' : 'aside'}>
                <a href="#home" className="nav__logo">
                    <img src={props.theme === 'light' ? LightLogo : Logo} alt="logo" />
                </a>

                <nav className="nav">
                    <div className="nav__menu">
                        <ul className="nav__list">
                            {[
                                { href: '#home',      Icon: RiHome2Line,     label: 'Home' },
                                { href: '#about',     Icon: RiUser3Line,     label: 'About' },
                                { href: '#skills',    Icon: RiKeyboardLine,  label: 'Tech Stack' },
                                { href: '#resume',    Icon: RiBriefcase2Line,label: 'Experience' },
                                { href: '#portfolio', Icon: RiStackLine,     label: 'Projects' },
                                { href: '#contact',   Icon: RiChat3Line,     label: 'Contact' },
                            ].map(({ href, Icon, label }) => (
                                <li className="nav__item" key={label}>
                                    <a href={href} className="nav__link" onClick={() => showMenu(false)}>
                                        <Icon />
                                        <span className="nav__tooltip">{label}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </nav>

                <div className="nav__footer">
                    <button onClick={() => { props.switchTheme(); showMenu(!toggle) }} className="nav__link footer__button">
                        {props.theme === 'light' ? <RiMoonLine /> : <RiSunLine />}
                    </button>
                </div>
            </aside>

            <div className={toggle ? 'nav__toggle nav__toggle-open' : 'nav__toggle'} onClick={() => showMenu(!toggle)}>
                <RiMenu2Line />
            </div>
        </>
    );
};

export default Sidebar;
