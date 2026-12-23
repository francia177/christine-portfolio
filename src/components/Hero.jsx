import { Code2, Database, Palette } from 'lucide-react'
import { profile } from '../data'
import { Photo, Socials } from './shared'

export default function Hero() {
  const floats = [[Code2, 'left-0 top-8'], [Palette, 'right-0 top-1/3'], [Database, 'bottom-4 left-8']]
  return (
    <section id="home" className="bg-[radial-gradient(circle_at_80%_40%,rgba(139,92,246,.18),transparent_45%)]">
      <div className="wrap grid min-h-screen items-center gap-12 pb-16 pt-28 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="text-lg text-muted">Welcome to my portfolio</p>
          <h1 className="mt-3 text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl">Hi, I'm <span className="bg-gradient-to-r from-violet to-[#C084FC] bg-clip-text text-transparent">{profile.name}</span>.</h1>
          <p className="mt-4 text-2xl text-lilac">{profile.title}</p>
          <p className="mt-4 max-w-xl leading-relaxed text-muted">{profile.intro}</p>
          <div className="my-8 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="btn">View My Projects</a>
            <a href="#contact" className="btn-line">Contact Me</a>
          </div>
          <Socials />
        </div>
        <div className="relative mx-auto p-6">
          <Photo className="h-64 w-64 rounded-full sm:h-80 sm:w-80 lg:h-96 lg:w-96" />
          {floats.map(([Icon, pos]) => <span key={pos} aria-hidden="true" className={`absolute ${pos} rounded-2xl border border-violet/40 bg-card/70 p-3 text-lilac backdrop-blur`}><Icon /></span>)}
        </div>
      </div>
    </section>
  )
}
