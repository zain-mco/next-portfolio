'use client'
import React from 'react'

export default function About({ personal, about }: { personal: any, about: any }) {
    return (
        <section id="about" className="about-section">
            <div className="container">
                <div className="row">
                    <div className="col-12 text-center mb-5">
                        <h2 className="section-title" data-aos="fade-up">About Me</h2>
                    </div>
                </div>
                <div className="row">
                    <div className="col-12" data-aos="fade-up">
                        <div className="about-content">
                            <h3>{personal?.title}</h3>
                            <p>{about?.description}</p>

                            <h4 style={{ color: 'var(--primary-color)', marginTop: '2rem', marginBottom: '1rem' }}>Experience</h4>

                            {about?.workExperience?.map((exp: any, index: number) => (
                                <div key={index} style={{ marginBottom: '2rem' }}>
                                    <h5 style={{ color: 'var(--text-light)', marginBottom: '0.5rem' }}>{exp.title}</h5>
                                    <p style={{ fontSize: '0.9rem', color: '#94a3b8', marginBottom: '0.5rem' }}>
                                        {exp.company} | {exp.duration} | {exp.location}
                                    </p>
                                    <ul style={{ paddingLeft: '1.5rem', color: '#94a3b8', fontSize: '0.95rem' }}>
                                        {exp.responsibilities?.map((resp: string, i: number) => (
                                            <li key={i}>{resp}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}

                            <h4 style={{ color: 'var(--primary-color)', marginTop: '2rem', marginBottom: '1rem' }}>Education</h4>

                            {about?.education?.map((edu: any, index: number) => (
                                <div key={index} style={{ marginBottom: '1.5rem' }}>
                                    <h5 style={{ color: 'var(--text-light)', marginBottom: '0.5rem' }}>{edu.degree}</h5>
                                    <p style={{ fontSize: '0.9rem', color: '#94a3b8' }}>
                                        {edu.institution} | {edu.duration}
                                    </p>
                                    {edu.description && (
                                        <p style={{ fontSize: '0.9rem', color: '#94a3b8', marginTop: '0.5rem' }}>
                                            {edu.description}
                                        </p>
                                    )}
                                </div>
                            ))}

                            {about?.certifications && about.certifications.length > 0 && (
                                <>
                                    <h4 style={{ color: 'var(--primary-color)', marginTop: '2rem', marginBottom: '1rem' }}>Training & Certifications</h4>

                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem' }}>
                                        {about.certifications.map((cert: any, index: number) => (
                                            <div key={index} className="cert-card" style={{
                                                background: 'rgba(255, 255, 255, 0.05)',
                                                borderRadius: '12px',
                                                padding: '1.5rem',
                                                border: '1px solid rgba(255, 255, 255, 0.1)',
                                                transition: 'all 0.3s ease',
                                                cursor: cert.link ? 'pointer' : 'default'
                                            }}
                                                onClick={() => cert.link && window.open(cert.link, '_blank')}>
                                                {cert.image && (
                                                    <div style={{ marginBottom: '1rem', textAlign: 'center' }}>
                                                        <img
                                                            src={cert.image}
                                                            alt={cert.name}
                                                            style={{
                                                                width: '80px',
                                                                height: '80px',
                                                                objectFit: 'contain',
                                                                borderRadius: '8px'
                                                            }}
                                                        />
                                                    </div>
                                                )}
                                                <h5 style={{ color: 'var(--text-light)', marginBottom: '0.5rem', fontSize: '1rem' }}>
                                                    {cert.name}
                                                </h5>
                                                <p style={{ fontSize: '0.85rem', color: '#94a3b8', marginBottom: '0.5rem' }}>
                                                    {cert.issuer}
                                                </p>
                                                {cert.link && (
                                                    <span
                                                        style={{
                                                            fontSize: '0.8rem',
                                                            color: 'var(--primary-color)',
                                                            textDecoration: 'none',
                                                            display: 'inline-flex',
                                                            alignItems: 'center',
                                                            gap: '0.3rem'
                                                        }}>
                                                        View Certificate <i className="fas fa-external-link-alt" style={{ fontSize: '0.7rem' }}></i>
                                                    </span>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
