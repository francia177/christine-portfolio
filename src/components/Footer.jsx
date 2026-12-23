import { ArrowUp } from 'lucide-react'
import { profile } from '../data'
import { links, Socials } from './shared'

export default function Footer() {
  return (
    <footer className="border-t border-violet/20 py-10">
      <div className="wrap flex flex-col items-center gap-5 text-center">
        <p className="text-xl font-semibold">{profile.name}</p>
        <nav className="flex flex-wrap justify-center gap-5 text-muted">{links.map(([id, label]) => <a key={id} href={`#${id}`} className="hover:text-lilac">{label}</a>)}</nav>
        <Socials />
        <a href="#home" className="btn-line"><ArrowUp size={16} />Back to top</a>
        <p className="text-sm text-muted">© {new Date().getFullYear()} {profile.name}. All Rights Reserved.</p>
      </div>
    </footer>
  )
}
