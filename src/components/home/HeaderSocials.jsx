import React from 'react';
import { FaEnvelope, FaPhoneAlt } from 'react-icons/fa';
import './HeaderSocials.css';

const socials = [
    {
        icon: FaEnvelope,
        href: 'mailto:gauravsingh797994@gmail.com',
        label: 'Email',
        color: '#fff',
    },
    {
        icon: FaPhoneAlt,
        href: 'tel:+917979940884',
        label: 'Phone',
        color: '#43e55e',
    },
];

const HeaderSocials = () => {
    return (
        <div className='home__socials'>
            {socials.map(({ icon: Icon, href, label, color }) => (
                <a
                    key={label}
                    href={href}
                    className='home__social-link'
                    target='_blank'
                    rel='noreferrer'
                    aria-label={label}
                    style={{ '--social-color': color }}
                >
                    <Icon />
                    <span className='home__social-label'>{label}</span>
                </a>
            ))}
        </div>
    );
};

export default HeaderSocials;
