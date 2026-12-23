import { User, Github, Linkedin, Facebook, Mail } from 'lucide-react'
import { profile, image } from '../data'

export const links = [['home', 'Home'], ['about', 'About Me'], ['projects', 'Projects'], ['resume', 'Resume'], ['contact', 'Contact']]

export function Photo({ className }) {
  const src = image(profile.photo)
  return (
    <div className={`overflow-hidden border border-violet/50 bg-card shadow-[0_0_80px_-10px_rgba(139,92,246,.6)] ${className}`}>
      {src ? <img src={src} alt={profile.name} className="h-full w-full object-cover" />
        : <div className="grid h-full place-content-center justify-items-center gap-2 text-lilac"><User size={72} /><span className="text-sm">Add profile.jpg</span></div>}
    </div>
  )
}

export function Socials() {
  const items = [[Github, 'GitHub', profile.github], [Linkedin, 'LinkedIn', profile.linkedin], [Facebook, 'Facebook', profile.facebook], [Mail, 'Email', `mailto:${profile.email}`]]
  return (
    <div className="flex gap-3">
      {items.filter((i) => i[2]).map(([Icon, label, href]) => (
        <a key={label} href={href} aria-label={label} target="_blank" rel="noreferrer" className="rounded-full border border-violet/30 p-3 text-lilac transition hover:bg-violet hover:text-white"><Icon size={18} /></a>
      ))}
    </div>
  )
}
