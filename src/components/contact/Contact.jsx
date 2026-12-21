import React, { useState, useEffect, useRef } from "react";
import { toast, ToastContainer } from "react-toastify";
import emailjs from "@emailjs/browser";
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import "./Contact.css";
import "react-toastify/dist/ReactToastify.css";

gsap.registerPlugin(ScrollTrigger);
emailjs.init(process.env.REACT_APP_EMAILJS_PUBLIC_API);

const Contact = (props) => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);
    const sectionRef = useRef();
    const infoRef = useRef();
    const formRef = useRef();
    const successRef = useRef();

    useEffect(() => {
        if (infoRef.current) gsap.set(infoRef.current, { opacity: 0, x: -50 });
        if (formRef.current) gsap.set(formRef.current, { opacity: 0, x: 50 });

        const tl = gsap.timeline({
            scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
        });
        tl.to(infoRef.current,
            { opacity: 1, x: 0, duration: 0.7, ease: 'power3.out' }
        ).to(formRef.current,
            { opacity: 1, x: 0, duration: 0.7, ease: 'power3.out' }, '-=0.5'
        );
    }, []);

    const submitHandler = async (e) => {
        e.preventDefault();
        if (!name || !email || !subject || !message) {
            return toast.error("Please complete the form above");
        }

        setLoading(true);

        const data = {
            name,
            email,
            subject,
            message,
        };

        const timeout = setTimeout(() => {
            setLoading(false);
            toast.error("Request timed out. Please check your connection and try again.");
        }, 10000);

        emailjs
            .send(
                process.env.REACT_APP_EMAILJS_SERVICE_ID,
                process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
                data
            )
            .then(
                (result) => {
                    clearTimeout(timeout);
                    setLoading(false);
                    setSent(true);
                    setName(""); setEmail(""); setSubject(""); setMessage("");
                    setTimeout(() => {
                        if (successRef.current) {
                            gsap.fromTo(successRef.current,
                                { opacity: 0, scale: 0.8, y: 30 },
                                { opacity: 1, scale: 1, y: 0, duration: 0.6, ease: 'back.out(1.7)' }
                            );
                        }
                    }, 100);
                },
                (error) => {
                    clearTimeout(timeout);
                    setLoading(false);
                    console.log(error);
                    toast.error(error.text || "Something went wrong. Please try again.");
                }
            );
    };

    return (
        <section ref={sectionRef} className="contact container section" id="contact">
            <h2 className="section__title">Get In Touch</h2>

            <div className="contact__container grid">
                <div ref={infoRef} className="contact__info">
                    <h3 className="contact__title">Let's work together!</h3>
                    <p className="contact__details">
                        Have a project or opportunity in mind? Drop me a message and I'll get back to you.
                    </p>
                    <div className="contact__direct">
                        <div className="contact__direct-item">
                            <span className="contact__direct-label">Email</span>
                            <a href="mailto:gauravsingh797994@gmail.com" className="contact__direct-value">
                                gauravsingh797994@gmail.com
                            </a>
                        </div>
                        <div className="contact__direct-item">
                            <span className="contact__direct-label">Phone</span>
                            <a href="tel:+917979940884" className="contact__direct-value">
                                +91 7979940884
                            </a>
                        </div>
                        <div className="contact__direct-item">
                            <span className="contact__direct-label">Location</span>
                            <span className="contact__direct-value">India</span>
                        </div>
                    </div>
                </div>

                {sent ? (
                    <div ref={successRef} className="contact__success">
                        <div className="contact__success-icon">✓</div>
                        <h3 className="contact__success-title">Message Sent!</h3>
                        <p className="contact__success-msg">Thanks for reaching out. I'll get back to you at the earliest.</p>
                        <button className="btn" onClick={() => setSent(false)}>Send Another</button>
                    </div>
                ) : (
                <form ref={formRef} onSubmit={submitHandler} className="contact__form">
                    <div className="contact__form-group">
                        <div className="contact__form-div">
                            <input
                                type="text"
                                className="contact__form-input"
                                placeholder="Insert your name"
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>

                        <div className="contact__form-div">
                            <input
                                type="email"
                                className="contact__form-input"
                                placeholder="Insert your email"
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="contact__form-div">
                        <input
                            type="text"
                            className="contact__form-input"
                            placeholder="Insert your subject"
                            onChange={(e) => setSubject(e.target.value)}
                        />
                    </div>

                    <div className="contact__form-div contact__form-area">
                        <textarea
                            name=""
                            id=""
                            cols="30"
                            rows="10"
                            className="contact__form-input"
                            placeholder="Write your message"
                            onChange={(e) => setMessage(e.target.value)}
                        ></textarea>
                    </div>

                    <button type="submit" className="btn">
                        {loading ? "Sending..." : "Send Message"}
                    </button>
                </form>
                )}
            </div>
            <ToastContainer position="bottom-right" theme={props.theme} />
        </section>
    );
};

export default Contact;
