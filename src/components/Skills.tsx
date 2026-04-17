'use client'
import React from 'react'

export default function Skills({ skillsData }: { skillsData: any }) {
    const skills = skillsData?.skills || []
    const categories = Array.from(new Set(skills.map((s: any) => s.category))) as string[]

    return (
        <section id="skills" className="skills-section">
            <div className="container">
                <div className="row">
                    <div className="col-12 text-center mb-5">
                        <h2 className="section-title" data-aos="fade-up">Skills & Expertise</h2>
                    </div>
                </div>
                <div className="row mt-5">
                    {categories.map((category, catIndex) => {
                        const categorySkills = skills.filter((s: any) => s.category === category)
                        const categoryIcon = categorySkills.length > 0 && categorySkills[0].icon ? categorySkills[0].icon.split(' ')[0] + ' ' + categorySkills[0].icon.split(' ')[1] : 'fas fa-code'

                        return (
                            <div key={catIndex} className="col-lg-4 col-md-6 mb-4" data-aos="fade-up">
                                <div className="skill-category-card">
                                    <div className="skill-category-header">
                                        <div className="skill-category-icon">
                                            <i className={categoryIcon}></i>
                                        </div>
                                        <h3>{category}</h3>
                                    </div>
                                    <div className="skills-list">
                                        {categorySkills.map((skill: any) => (
                                            <div key={skill.id || skill._id} className="skill-circle-item">
                                                <div className="skill-circle" data-percentage={skill.percentage || skill.proficiency}>
                                                    <div className="skill-circle-inner">
                                                        <i className={skill.icon}></i>
                                                        <span className="skill-percentage">{skill.percentage || skill.proficiency}%</span>
                                                    </div>
                                                </div>
                                                <span className="skill-label">{skill.name}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
