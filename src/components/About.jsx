import { about } from '../data'
import { Photo } from './shared'

export default function About() {
  return (
    <section id="about" className="bg-alt py-24">
      <div className="wrap grid items-center gap-12 md:grid-cols-[2fr_3fr]">
        <Photo className="mx-auto aspect-[4/5] w-full max-w-sm rounded-3xl" />
        <div>
          <h2 className="h2">About Me</h2>
          <dl className="space-y-5">
            {about.map(([label, text]) => <div key={label}><dt className="font-semibold text-lilac">{label}</dt><dd className="text-muted">{text}</dd></div>)}
          </dl>
        </div>
      </div>
    </section>
  )
}
