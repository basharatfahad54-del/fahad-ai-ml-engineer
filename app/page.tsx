import About from "@/src/components/About"
import Contact from "@/src/components/Contact"
import Hero from "@/src/components/Hero"
import ProjectsExplorer from "@/src/components/ProjectsExplorer"
import Services from "@/src/components/Services"
import Skills from "@/src/components/Skills"
import TrustStrip from "@/src/components/TrustStrip"
import { getProjects } from "@/lib/github"

export const revalidate = 3600

export default async function HomePage() {
  const projects = await getProjects()

  return (
    <>
      <Hero />
      <TrustStrip />
      <About />
      <Skills />
      <ProjectsExplorer projects={projects} />
      <Services />
      <Contact />
    </>
  )
}
