import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from 'react-icons/fa'
import { personal } from '../data/portfolioData'

const socialLinks = [
  { icon: <FaGithub />,   href: personal.github,   label: 'GitHub'   },
  { icon: <FaLinkedin />, href: personal.linkedin,  label: 'LinkedIn' },
  { icon: <FaEnvelope />, href: `mailto:${personal.email}`, label: 'Email' },
]

const navLinks = [
  { label: 'About',        href: '#about'        },
  { label: 'Skills',       href: '#skills'       },
  { label: 'Projects',     href: '#projects'     },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Education',    href: '#education'    },
  { label: 'Contact',      href: '#contact'      },
]

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="bg-[#1E1B4B] text-white">
      {/* Top section */}
      <div className="max-w-6xl mx-auto px-6 lg:px-12 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">

          {/* Brand */}
          <div>
            <button
              onClick={scrollToTop}
              className="font-poppins font-extrabold text-2xl gradient-text mb-3 bg-transparent border-none cursor-pointer"
            >
              BK
            </button>
            <p className="text-white/60 text-sm leading-relaxed mb-5">
              Software Developer & Full Stack Web Developer passionate about
              building scalable web applications and solving real-world problems.
            </p>
            {/* Social icons */}
            <div className="flex gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-xl bg-white/10 border border-white/10
                    flex items-center justify-center text-white/70
                    hover:bg-brand-gradient hover:text-white hover:border-transparent
                    hover:scale-110 transition-all duration-200 text-base"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-poppins font-semibold text-sm text-white/90 uppercase tracking-widest mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/55 text-sm hover:text-white hover:translate-x-1.5
                      transition-all duration-200 inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact summary */}
          <div>
            <h4 className="font-poppins font-semibold text-sm text-white/90 uppercase tracking-widest mb-4">
              Get In Touch
            </h4>
            <div className="space-y-3">
              <a
                href={`mailto:${personal.email}`}
                className="flex items-center gap-2.5 text-white/55 text-sm
                  hover:text-white transition-colors duration-200"
              >
                <FaEnvelope className="text-indigo-400 flex-shrink-0" />
                {personal.email}
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 text-white/55 text-sm
                  hover:text-white transition-colors duration-200"
              >
                <FaLinkedin className="text-indigo-400 flex-shrink-0" />
                LinkedIn Profile
              </a>
              <a
                href={personal.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 text-white/55 text-sm
                  hover:text-white transition-colors duration-200"
              >
                <FaGithub className="text-indigo-400 flex-shrink-0" />
                github.com/bhavitha-111
              </a>
              <div className="mt-4">
                <span className="inline-flex items-center gap-1.5 bg-emerald-500/20 border border-emerald-500/30
                  text-emerald-400 text-xs font-poppins font-semibold px-3 py-1.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Open to Opportunities
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-7 flex flex-col sm:flex-row
          items-center justify-between gap-4">

          <p className="text-white/40 text-sm text-center sm:text-left">
            © 2026{' '}
            <span className="gradient-text font-semibold">Kammara Bhavitha</span>.
            {' '}All Rights Reserved.
          </p>

          <p className="text-white/35 text-xs flex items-center gap-1.5">
            Built with{' '}
            <FaHeart className="text-red-400 text-xs" />
            {' '}using React, Vite & Tailwind CSS
          </p>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            className="w-9 h-9 rounded-xl bg-white/10 border border-white/10
              flex items-center justify-center text-white/60 text-sm
              hover:bg-brand-gradient hover:text-white hover:border-transparent
              hover:-translate-y-1 transition-all duration-200"
            aria-label="Back to top"
          >
            ↑
          </button>
        </div>
      </div>
    </footer>
  )
}
