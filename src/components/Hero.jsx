import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { HiDownload, HiMail } from 'react-icons/hi'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { personal } from '../data/portfolioData'
import profileImg from '../assets/profile.jpg'

// Typing animation hook
function useTypingEffect(words, typingSpeed = 90, deletingSpeed = 50, pauseMs = 1800) {
  const [displayed, setDisplayed] = useState('')
  const [wordIdx, setWordIdx]     = useState(0)
  const [charIdx, setCharIdx]     = useState(0)
  const [deleting, setDeleting]   = useState(false)

  useEffect(() => {
    const current = words[wordIdx]
    let timeout

    if (!deleting && charIdx <= current.length) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, charIdx))
        setCharIdx((c) => c + 1)
      }, typingSpeed)
    } else if (!deleting && charIdx > current.length) {
      timeout = setTimeout(() => setDeleting(true), pauseMs)
    } else if (deleting && charIdx >= 0) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, charIdx))
        setCharIdx((c) => c - 1)
      }, deletingSpeed)
    } else {
      setDeleting(false)
      setWordIdx((i) => (i + 1) % words.length)
    }

    return () => clearTimeout(timeout)
  }, [charIdx, deleting, wordIdx, words, typingSpeed, deletingSpeed, pauseMs])

  return displayed
}

const floatingCards = [
  { icon: '☕', label: 'Java Developer',  sub: 'Spring Boot & REST APIs', pos: 'top-4 -left-6'   },
  { icon: '⚡', label: 'React.js',        sub: 'Frontend Enthusiast',      pos: 'bottom-8 -right-4' },
  { icon: '🤖', label: 'AI & Analytics', sub: 'Gemini API, Streamlit',    pos: 'bottom-24 -left-8' },
]

export default function Hero() {
  const typedRole = useTypingEffect(personal.roles)

  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-[68px] px-6 lg:px-12 relative overflow-hidden bg-soft-gradient"
    >
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-[600px] h-[600px] rounded-full -top-48 -right-24
          bg-[radial-gradient(circle,rgba(124,58,237,0.15)_0%,transparent_70%)]" />
        <div className="absolute w-[400px] h-[400px] rounded-full -bottom-24 left-[5%]
          bg-[radial-gradient(circle,rgba(56,189,248,0.12)_0%,transparent_70%)]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2
        gap-12 lg:gap-16 items-center py-16 lg:py-24">

        {/* ── Left: Text ── */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-200
              rounded-full px-4 py-1.5 text-indigo-600 font-poppins text-xs font-semibold mb-6"
          >
            <span>👋</span> Available for opportunities
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="font-poppins font-extrabold text-4xl lg:text-[3.2rem] leading-tight text-[#1E1B4B] mb-3"
          >
            Hi, I'm{' '}
            <span className="gradient-text">Bhavitha Kammara</span>
          </motion.h1>

          {/* Typing role */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="font-poppins font-semibold text-lg text-indigo-600 mb-5 min-h-[1.8rem]"
          >
            {typedRole}
            <span className="inline-block w-0.5 h-5 bg-purple-600 ml-0.5 align-middle animate-blink" />
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6 }}
            className="text-gray-500 text-[0.97rem] leading-relaxed mb-8 max-w-[520px]"
          >
            {personal.heroDescription}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.5 }}
            className="flex flex-wrap gap-3 mb-10"
          >
            <a href="#projects" className="btn-primary">
              🚀 View Projects
            </a>
            <a
              href={personal.resume}
              download
              className="btn-primary"
            >
              <HiDownload className="text-base" /> Download Resume
            </a>
            <a href="#contact" className="btn-secondary">
              <HiMail className="text-base" /> Contact Me
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.75 }}
            className="flex items-center gap-4"
          >
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              className="text-gray-500 hover:text-indigo-600 transition-colors duration-200 text-2xl"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-gray-500 hover:text-indigo-600 transition-colors duration-200 text-2xl"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="flex gap-8 mt-10"
          >
            {personal.stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-poppins font-extrabold text-2xl gradient-text leading-none">
                  {stat.value}
                </div>
                <div className="text-xs text-gray-400 font-medium mt-0.5">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* ── Right: Profile Photo ── */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
          className="relative flex justify-center items-center"
        >
          {/* Glow */}
          <div className="absolute w-[320px] h-[320px] rounded-full
            bg-[radial-gradient(circle,rgba(79,70,229,0.22)_0%,rgba(56,189,248,0.15)_50%,transparent_75%)]
            animate-glow-pulse pointer-events-none" />

          {/* Photo ring with float animation */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative z-10 w-[270px] h-[270px] lg:w-[300px] lg:h-[300px] rounded-full p-[5px]
              bg-brand-gradient shadow-brand-lg cursor-pointer
              hover:shadow-[0_30px_80px_rgba(79,70,229,0.45)] hover:scale-[1.03]
              transition-shadow duration-400"
          >
            <img
              src={profileImg}
              alt="Kammara Bhavitha"
              className="w-full h-full rounded-full object-cover object-top border-4 border-white"
            />
          </motion.div>

          {/* Floating cards */}
          {floatingCards.map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 + i * 0.15, duration: 0.4 }}
              className={`absolute ${card.pos} bg-white rounded-2xl px-3 py-2.5
                shadow-[0_8px_30px_rgba(0,0,0,0.12)] flex items-center gap-2.5
                font-poppins text-xs font-semibold z-20 hidden sm:flex`}
              style={{
                animation: `float ${4 + i * 1.5}s ease-in-out ${i * 1.5}s infinite`,
              }}
            >
              <span className="text-lg">{card.icon}</span>
              <div>
                <div className="text-[#1E1B4B]">{card.label}</div>
                <div className="text-gray-400 font-normal text-[10px]">{card.sub}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
