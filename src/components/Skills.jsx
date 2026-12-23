import { useState } from 'react'
import { Code2, Palette, Braces, Atom, Wind, Server, Database, GitBranch, Sparkles } from 'lucide-react'
import { technical, personal } from '../data'

const icons = { HTML: Code2, CSS: Palette, JavaScript: Braces, ReactJS: Atom, 'Tailwind CSS': Wind, PHP: Server, MySQL: Database, Git: GitBranch }

export default function Skills() {
  const [open, setOpen] = useState(null)
  return (
    <section id="skills" className="py-24">
      <div className="wrap">
        <h2 className="h2">Skills and Technologies</h2>
        <p className="-mt-6 mb-8 text-muted">Select a card to read more.</p>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {technical.map(([name, text]) => {
            const Icon = icons[name] || Sparkles
            return (
              <button key={name} onClick={() => setOpen(open === name ? null : name)} aria-expanded={open === name} className="card flex min-h-[10rem] flex-col items-start text-left hover:-translate-y-1">
                <Icon className="mb-3 text-violet" size={30} />
                <span className="font-semibold">{name}</span>
                {open === name && <span className="mt-2 text-sm text-muted">{text}</span>}
              </button>
            )
          })}
        </div>
        <h3 className="mb-4 mt-12 text-2xl font-semibold">Personal skills</h3>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {personal.map((s) => <li key={s} className="card !p-4 text-center">{s}</li>)}
        </ul>
      </div>
    </section>
  )
}
