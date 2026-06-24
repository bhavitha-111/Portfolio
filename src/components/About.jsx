import { motion } from 'framer-motion'
import { FiMapPin, FiMail, FiLinkedin, FiGithub } from 'react-icons/fi'
import { personal, highlights } from '../data/portfolioData'
import profileImg from '../assets/profile.jpg'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, delay, ease: 'easeOut' },
})

export default function About() {
  return (
    <section id="about" className="py-24 px-6 lg:px-12 bg-[#F5F3FF]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* ── Left: Profile Card ── */}
          <motion.div {...fadeUp(0)}>
            <div className="bg-white rounded-3xl p-8 shadow-[0_8px_40px_rgba(79,70,229,0.1)]
              border border-indigo-50 max-w-sm mx-auto lg:mx-0">

              {/* Photo */}
              <div className="w-24 h-24 rounded-full p-[3px] bg-brand-gradient mb-5 shadow-brand">
                <img
                  src={profileImg}
                  alt="Kammara Bhavitha"
                  className="w-full h-full rounded-full object-cover object-top border-2 border-white"
                />
              </div>

              <h3 className="font-poppins font-bold text-xl text-[#1E1B4B] mb-1">
                Kammara Bhavitha
              </h3>

              <span className="inline-block bg-indigo-50 text-indigo-600 rounded-full
                px-4 py-1 text-xs font-semibold font-poppins mb-5">
                CSE (AI) Undergraduate
              </span>

              {/* Meta */}
              <div className="flex flex-col gap-3 mb-5">
                {[
                  { icon: <FiMapPin />, text: 'Rajampet, Andhra Pradesh, India' },
                  { icon: <FiMail />, text: personal.email, href: `mailto:${personal.email}` },
                  { icon: <FiLinkedin />, text: 'LinkedIn Profile', href: personal.linkedin },
                  { icon: <FiGithub />, text: 'github.com/bhavitha-111', href: personal.github },
                ].map(({ icon, text, href }) => (
                  <div key={text} className="flex items-center gap-2.5 text-sm text-gray-600">
                    <span className="text-indigo-500 text-base flex-shrink-0">{icon}</span>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith('http') ? '_blank' : undefined}
                        rel="noreferrer"
                        className="text-indigo-600 font-medium hover:underline truncate"
                      >
                        {text}
                      </a>
                    ) : (
                      <span>{text}</span>
                    )}
                  </div>
                ))}
              </div>

              {/* CGPA Badge */}
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500
                to-green-600 text-white rounded-full px-4 py-1.5 text-sm font-poppins font-bold">
                🎓 CGPA: 9.0 / 10.0
              </div>
            </div>
          </motion.div>

          {/* ── Right: Content ── */}
          <div>
            <motion.div {...fadeUp(0.1)}>
              <span className="section-tag">About Me</span>
              <h2 className="font-poppins font-extrabold text-3xl lg:text-4xl text-[#1E1B4B]
                leading-tight mb-4">
                Passionate Builder &{' '}
                <span className="gradient-text">Problem Solver</span>
              </h2>
            </motion.div>

            <motion.div {...fadeUp(0.2)} className="space-y-4 mb-8">
              {personal.aboutDescription.map((para, i) => (
                <p key={i} className="text-gray-600 leading-relaxed text-[0.97rem]">
                  {para}
                </p>
              ))}
            </motion.div>

            {/* Highlights grid */}
            <motion.div
              {...fadeUp(0.3)}
              className="grid grid-cols-2 gap-3"
            >
              {highlights.map((h) => (
                <div
                  key={h.label}
                  className="flex items-center gap-3 bg-white rounded-2xl p-4
                    border border-indigo-50 shadow-card hover:shadow-card-hover
                    hover:-translate-y-1 transition-all duration-300"
                >
                  <span className="text-2xl">{h.icon}</span>
                  <div>
                    <div className="font-poppins font-semibold text-[0.85rem] text-[#1E1B4B]">
                      {h.label}
                    </div>
                    <div className="text-xs text-gray-400">{h.sub}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
