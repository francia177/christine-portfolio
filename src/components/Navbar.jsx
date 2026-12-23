import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { profile } from '../data'
import { links } from './shared'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      let current = 'home'
      links.forEach(([id]) => {
        if (document.getElementById(id)?.getBoundingClientRect().top <= 140) current = id
      })
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = 'contact'
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const items = links.map(([id, label]) => (
    <a key={id} href={`#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? 'true' : undefined}
      className={`rounded-full px-4 py-2 transition ${active === id ? 'bg-violet/20 text-white' : 'text-muted hover:text-lilac'}`}>{label}</a>
  ))

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-violet/15 bg-bg/80 backdrop-blur">
      <nav className="wrap flex h-16 items-center justify-between">
        <a href="#home" className="text-xl font-semibold">{profile.name}</a>
        <div className="hidden gap-1 md:flex">{items}</div>
        <button className="p-2 md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
      </nav>
      {open && <div className="wrap flex flex-col gap-1 pb-4 md:hidden">{items}</div>}
    </header>
  )
}
