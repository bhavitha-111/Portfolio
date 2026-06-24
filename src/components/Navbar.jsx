import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenuAlt3, HiX } from 'react-icons/hi'
import { personal } from '../data/portfolioData'

const navLinks = [
  { label: 'About',        href: '#about'        },
  { label: 'Skills',       href: '#skills'       },
  { label: 'Projects',     href: '#projects'     },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Education',    href: '#education'    },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (href) => {
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 px-6 lg:px-12 h-[68px] flex items-center justify-between
        bg-white/90 backdrop-blur-md border-b border-indigo-50 transition-shadow duration-300
        ${scrolled ? 'shadow-[0_4px_24px_rgba(79,70,229,0.12)]' : ''}`}
    >
      {/* Logo */}
      <a
        href="#home"
        onClick={(e) => { e.preventDefault(); handleNavClick('#home') }}
        className="font-poppins font-extrabold text-xl gradient-text select-none"
      >
        BK
      </a>

      {/* Desktop links */}
      <ul className="hidden md:flex items-center gap-8 list-none">
        {navLinks.map((link) => (
          <li key={link.href}>
            <button
              onClick={() => handleNavClick(link.href)}
              className="font-poppins font-medium text-sm text-dark hover:text-indigo-600
                transition-colors duration-200 relative group bg-transparent border-none cursor-pointer"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-brand-gradient
                rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
            </button>
          </li>
        ))}
        <li>
          <button
            onClick={() => handleNavClick('#contact')}
            className="btn-primary text-sm px-5 py-2 border-none cursor-pointer"
          >
            Contact
          </button>
        </li>
      </ul>

      {/* Mobile hamburger */}
      <button
        className="md:hidden text-dark text-2xl bg-transparent border-none cursor-pointer"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? <HiX /> : <HiMenuAlt3 />}
      </button>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-[68px] left-0 right-0 bg-white border-b border-gray-100
              shadow-lg px-6 py-5 flex flex-col gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="font-poppins font-semibold text-sm text-dark hover:text-indigo-600
                  transition-colors text-left bg-transparent border-none cursor-pointer"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick('#contact')}
              className="btn-primary text-sm justify-center border-none cursor-pointer"
            >
              Contact Me
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
