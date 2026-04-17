'use client'
import React from 'react'

export default function Hero({ personal }: { personal: any }) {
    return (
        <section id="home" className="hero-section">
            <div className="container">
                <div className="row align-items-center min-vh-100">
                    <div className="col-lg-6" data-aos="fade-right">
                        <div className="hero-content">
                            <h1 className="hero-title">
                                Hi, I'm <br></br><span className="gradient-text">{personal?.name}</span>
                            </h1>
                            <h2 className="hero-subtitle">
                                <span id="typewriter">{personal?.title}</span>
                            </h2>
                            <p className="hero-description">{personal?.bio} {personal?.description}</p>

                            <div className="stats-container">
                                <div className="stat-item">
                                    <span className="stat-number">{personal?.heroStats?.projects || 0}</span>
                                    <span className="stat-label">Projects</span>
                                </div>
                                <div className="stat-item">
                                    <span className="stat-number">{personal?.heroStats?.experience || 0}</span>
                                    <span className="stat-label">Years Exp</span>
                                </div>
                                <div className="stat-item">
                                    <span className="stat-number">{personal?.heroStats?.satisfaction || '100%'}</span>
                                    <span className="stat-label">Satisfaction</span>
                                </div>
                            </div>

                            <div className="cta-buttons">
                                <a href="#projects" className="btn-3d primary">View My Work</a>
                                <a href="#contact" className="btn-3d secondary">Get In Touch</a>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6" data-aos="fade-left">
                        <div className="hero-visual">
                            <div className="profile-container">
                                <div className="orbital-ring ring-1"></div>
                                <div className="orbital-ring ring-2"></div>
                                <div className="profile-image">
                                    <img
                                        src={personal?.profileImage ? `${personal.profileImage}` : "/assets/zain.svg"}
                                        alt={personal?.name}
                                    />
                                </div>
                                <div className="floating-skill skill-1">HTML</div>
                                <div className="floating-skill skill-2">UI/UX</div>
                                <div className="floating-skill skill-3">Figma</div>
                                <div className="floating-skill skill-4">CSS</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
