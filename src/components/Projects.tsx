'use client'
import React, { useState } from 'react'

export default function Projects({ projects }: { projects: any[] }) {
    const [filter, setFilter] = useState('all')

    const filteredProjects = projects?.filter(project =>
        filter === 'all' || project.category === filter
    ) || []

    const availableCategories = Array.from(new Set(projects?.map(p => p.category) || [])) as string[]

    return (
        <section id="projects" className="projects-section">
            <div className="container">
                <div className="row">
                    <div className="col-12 text-center mb-5">
                        <h2 className="section-title" data-aos="fade-up">Featured Projects</h2>
                    </div>
                </div>

                <div className="filter-container text-center mb-5">
                    <button
                        className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                        onClick={() => setFilter('all')}
                    >
                        All Projects
                    </button>
                    {availableCategories.includes('Web Development') && (
                        <button
                            className={`filter-btn ${filter === 'Web Development' ? 'active' : ''}`}
                            onClick={() => setFilter('Web Development')}
                        >
                            Web Development
                        </button>
                    )}
                    {availableCategories.includes('UI/UX Design') && (
                        <button
                            className={`filter-btn ${filter === 'UI/UX Design' ? 'active' : ''}`}
                            onClick={() => setFilter('UI/UX Design')}
                        >
                            UI/UX Design
                        </button>
                    )}
                    {availableCategories.includes('Mobile App') && (
                        <button
                            className={`filter-btn ${filter === 'Mobile App' ? 'active' : ''}`}
                            onClick={() => setFilter('Mobile App')}
                        >
                            Mobile App
                        </button>
                    )}
                </div>

                <div className="row">
                    {filteredProjects.map((project, index) => (
                        <div key={project.id || project._id} className="col-lg-4 col-md-6 mb-4" data-aos="flip-left" data-aos-delay={index * 100}>
                            <a
                                href={project.projectLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="project-card"
                                style={{ textDecoration: 'none', color: 'inherit', display: 'block', cursor: 'pointer' }}
                            >
                                <div className="project-image">
                                    <img src={project.image} alt={project.name} />
                                    <div className="project-overlay">
                                        <div className="project-link">
                                            <i className="fas fa-external-link-alt"></i>
                                        </div>
                                    </div>
                                </div>
                                <div className="project-content">
                                    <h4>{project.name}</h4>
                                    <p>{project.description}</p>
                                    <div className="project-tech">
                                        {Array.isArray(project.technologies) ? project.technologies.map((tech: string, i: number) => (
                                            <span key={i}>{tech}</span>
                                        )) : typeof project.technologies === 'string' ? JSON.parse(project.technologies).map((tech: string, i: number) => (
                                            <span key={i}>{tech}</span>
                                        )) : null}
                                    </div>
                                </div>
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
