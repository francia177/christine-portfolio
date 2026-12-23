import { useState } from 'react'
import { Download } from 'lucide-react'
import { education, experience, technical, personal, tools, resumeUrl } from '../data'

function Timeline({ title, items }) {
  return (
    <div>
      <h3 className="mb-5 text-2xl font-semibold">{title}</h3>
      <ol className="space-y-5 border-l border-violet/40 pl-6">
        {items.map((i) => (
          <li key={i.title} className="card relative">
            <span className="absolute -left-[31px] top-8 h-3 w-3 rounded-full bg-violet" />
            <p className="text-sm text-lilac">{i.date}</p>
            <h4 className="font-semibold">{i.title}</h4>
            <p>{i.place}</p>
            <p className="mt-2 text-muted">{i.text}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default function Resume() {
  const [missing, setMissing] = useState(false)
  const groups = [['Technical skills and languages', technical.map((t) => t[0])], ['Tools', tools], ['Professional skills', personal]]
  return (
    <section id="resume" className="py-24">
      <div className="wrap">
        <h2 className="h2">Resume</h2>
        <div className="grid gap-10 md:grid-cols-2">
          <Timeline title="Education" items={education} />
          <Timeline title="Experience" items={experience} />
        </div>
        <div className="card my-10 space-y-3">
          {groups.map(([label, list]) => <p key={label}><span className="font-semibold text-lilac">{label}: </span><span className="text-muted">{list.join(', ')}</span></p>)}
        </div>
        {resumeUrl
          ? <a href={resumeUrl} download="Christine-Francia-Resume.pdf" className="btn"><Download size={18} />Download Resume</a>
          : <button onClick={() => setMissing(true)} className="btn"><Download size={18} />Download Resume</button>}
        {missing && <p role="status" className="mt-3 text-amber-300">No resume yet. Add your PDF to src/assets/resume/.</p>}
      </div>
    </section>
  )
}
