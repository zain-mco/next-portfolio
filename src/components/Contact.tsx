'use client'
import React from 'react'

export default function Contact({ contact }: { contact: any }) {
    return (
        <section id="contact" className="contact-section">
            <div className="container">
                <div className="row">
                    <div className="col-12 text-center mb-5">
                        <h2 className="section-title" data-aos="fade-up">Get In Touch</h2>
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        <div className="contact-card" data-aos="fade-up">
                            <h3 className="contact-card-title">Let's Connect</h3>

                            <div className="contact-item">
                                <div className="contact-icon"><i className="fas fa-envelope"></i></div>
                                <div className="contact-details">
                                    <h5>Email</h5>
                                    <a href={`mailto:${contact?.email}`} className="contact-link">{contact?.email}</a>
                                </div>
                            </div>

                            <div className="contact-item">
                                <div className="contact-icon"><i className="fas fa-phone"></i></div>
                                <div className="contact-details">
                                    <h5>Phone</h5>
                                    <a href={`tel:${contact?.phone}`} className="contact-link">{contact?.phone}</a>
                                </div>
                            </div>

                            {contact?.location && (
                                <div className="contact-item">
                                    <div className="contact-icon"><i className="fas fa-map-marker-alt"></i></div>
                                    <div className="contact-details">
                                        <h5>Location</h5>
                                        <p className="contact-link">{contact.location}</p>
                                    </div>
                                </div>
                            )}

                            <div className="contact-social">
                                {contact?.socialLinks?.map((social: any, index: number) => (
                                    <a key={index} href={social.url} target="_blank" rel="noopener noreferrer"
                                        className={`social-btn ${social.platform.toLowerCase()}`}>
                                        <i className={social.icon}></i>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
