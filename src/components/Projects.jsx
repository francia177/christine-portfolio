import { useState } from 'react'
import { ExternalLink, Github, Image } from 'lucide-react'
import { projects, image } from '../data'

function Action({ url, className, onMissing, children }) {
  return url
    ? <a href={url} target="_blank" rel="noreferrer" className={`${className} !px-4 !py-2 text-sm`}>{children}</a>
    : <button onClick={onMissing} className={`${className} !px-4 !py-2 text-sm`}>{children}</button>
}

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [notice, setNotice] = useState('')
  const categories = ['All', ...new Set(projects.map((p) => p.category))]
  return (
    <section id="projects" className="bg-alt py-24">
      <div className="wrap">
        <h2 className="h2">Projects</h2>
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((c) => <button key={c} onClick={() => setFilter(c)} aria-pressed={filter === c} className={`rounded-full border border-violet/30 px-4 py-2 text-sm ${filter === c ? 'bg-violet' : 'text-muted'}`}>{c}</button>)}
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.filter((p) => filter === 'All' || p.category === filter).map((p) => (
            <article key={p.title} className="card flex flex-col overflow-hidden !p-0 hover:-translate-y-1">
              {image(p.image)
                ? <img src={image(p.image)} alt={p.title} className="aspect-video object-cover object-top" />
                : <div className="grid aspect-video place-items-center bg-gradient-to-br from-violet/30 to-bg text-lilac"><Image size={40} /></div>}
              <div className="flex flex-1 flex-col p-5">
                <p className="text-sm text-lilac">{p.category}</p>
                <h3 className="text-xl font-semibold">{p.title}</h3>
                <p className="my-3 text-muted">{p.description}</p>
                <ul className="mb-5 flex flex-wrap gap-2">{p.tech.map((t) => <li key={t} className="rounded-full bg-violet/15 px-3 py-1 text-xs">{t}</li>)}</ul>
                <div className="mt-auto flex flex-wrap gap-2">
                  <Action url={p.url} className="btn" onMissing={() => setNotice(`${p.title} view`)}><ExternalLink size={16} />View Project</Action>
                  <Action url={p.github} className="btn-line" onMissing={() => setNotice(`${p.title} code`)}><Github size={16} />GitHub</Action>
                </div>
                {notice.startsWith(p.title + ' ') && <p role="status" className="mt-3 text-sm text-amber-300">This link hasn't been added yet.</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
