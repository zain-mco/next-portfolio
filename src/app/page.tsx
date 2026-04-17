import { prisma } from '@/lib/prisma'

export const revalidate = 60;
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Skills from '@/components/Skills'
import Projects from '@/components/Projects'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

async function getData() {
  const personal = await prisma.personal.findFirst()
  const about = await prisma.about.findFirst()
  const skills = await prisma.skill.findMany({ orderBy: { order: 'asc' } })
  const projects = await prisma.project.findMany({ orderBy: { order: 'asc' } })

  const transformedPersonal = personal ? {
    ...personal,
    socialLinks: personal.socialLinks ? JSON.parse(personal.socialLinks) : [],
    heroStats: { projects: projects.length, experience: 5, satisfaction: '100%' } // Mock stats if missing
  } : null

  const transformedAbout = about ? {
    ...about,
    workExperience: about.timeline ? JSON.parse(about.timeline) : [],
    education: [], // Add education field if missing in schema or parse from timeline
    certifications: []
  } : null

  return {
    personal: transformedPersonal,
    about: transformedAbout,
    skills: { skills },
    projects,
    contact: transformedPersonal
  }
}

export default async function Home() {
  const data = await getData()

  return (
    <main>
      <Navbar personal={data.personal} />
      <Hero personal={data.personal} />
      <About personal={data.personal} about={data.about} />
      <Skills skillsData={data.skills} />
      <Projects projects={data.projects} />
      <Contact contact={data.contact} />
      <Footer personal={data.personal} />
    </main>
  )
}
