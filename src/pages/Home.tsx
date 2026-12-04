import { ArrowRight, Bot, Github, Rocket, Ruler, Wind } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ExternalLink } from '../components/ExternalLink'
import { HeroGraphic } from '../components/HeroGraphic'
import { ProjectCard } from '../components/ProjectCard'
import { SectionHeading } from '../components/SectionHeading'
import { projects } from '../data/projects'
import { site } from '../data/site'
import { usePageTitle } from '../utils/usePageTitle'

const focusAreas = [
  { icon: Wind, label: 'Aerodynamics & CFD' },
  { icon: Ruler, label: 'Mechanical Design' },
  { icon: Rocket, label: 'Propulsion & Structures' },
  { icon: Bot, label: 'Autonomous Systems' },
]

const technicalInterests = [
  'Flow behavior around aerodynamic surfaces',
  'Engineering design optimization',
  'Structural performance and material selection',
  'Propulsion and thermodynamic analysis',
  'Autonomous robotic systems',
]

export default function Home() {
  usePageTitle()
  const featured = projects.filter((p) => p.featured).slice(0, 4)

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="container-page grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2">
        <div>
          <p className="label-mono fade-up">
            Annalise Dantes / {site.school} / Mechanical Engineering / Class of {site.graduationYear}
          </p>
          <h1
            className="fade-up mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl"
            style={{ animationDelay: '80ms' }}
          >
            Exploring engineering through hands-on projects, research, and design.
          </h1>
          <p
            className="fade-up mt-5 max-w-xl text-lg leading-relaxed text-muted"
            style={{ animationDelay: '160ms' }}
          >
            Featured projects showcasing my work in various engineering domains.
          </p>
          <div
            className="fade-up mt-8 flex flex-wrap items-center gap-3"
            style={{ animationDelay: '240ms' }}
          >
            <Link to="/projects" className="btn btn-primary">
              Explore My Projects <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/resume" className="btn btn-secondary">
              View Resume
            </Link>
            <ExternalLink
              href={site.github}
              placeholderLabel="[GitHub link]"
              className="inline-flex items-center gap-2 px-2 py-2 text-sm text-muted transition-colors hover:text-accent"
            >
              <Github size={16} aria-hidden="true" /> GitHub
            </ExternalLink>
          </div>
        </div>

        <div className="fade-up" style={{ animationDelay: '200ms' }}>
          <HeroGraphic />
        </div>
      </section>

      {/* ---------- Engineering focus strip ---------- */}
      <section aria-label="Engineering focus areas" className="border-y border-line bg-surface/60">
        <ul className="container-page grid grid-cols-2 gap-px py-0 md:grid-cols-4">
          {focusAreas.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-3 py-5 text-sm">
              <Icon size={18} className="shrink-0 text-accent" aria-hidden="true" />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Featured projects ---------- */}
      <section className="container-page pt-20">
        <SectionHeading title="Featured projects" />
        <div className="grid gap-6 sm:grid-cols-2">
          {featured.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
        <div className="mt-8">
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-accent hover:underline">
            See all projects <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* ---------- Technical interests ---------- */}
      <section className="container-page pt-20">
        <SectionHeading title="Problems I want to explore" />
        <ol className="grid gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-2">
          {technicalInterests.map((item, i) => (
            <li
              key={item}
              className="flex items-baseline gap-4 bg-surface p-5 md:[&:last-child:nth-child(odd)]:col-span-2"
            >
              <span className="font-mono text-xs text-safety">{String(i + 1).padStart(2, '0')}</span>
              <span className="font-medium">{item}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- About preview ---------- */}
      <section className="container-page pt-20">
        <div className="grid gap-6 border border-line bg-surface p-8 md:grid-cols-[1fr_auto] md:items-center">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight">Theory first, then build and check</h2>
            <p className="mt-3 text-muted">
              Mechanical engineering student at the {site.school}, graduating in {site.graduationYear}.
            </p>
          </div>
          <Link to="/about" className="btn btn-secondary">
            About me
          </Link>
        </div>
      </section>

      {/* ---------- Contact call to action ---------- */}
      <section className="container-page pt-20">
        <div className="border-t border-line pt-12 text-center">
          <h2 className="text-2xl font-semibold tracking-tight">Let&rsquo;s talk about engineering</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">Internships, collaboration, or project discussions.</p>
          <Link to="/contact" className="btn btn-primary mt-6">
            Get in touch <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  )
}
