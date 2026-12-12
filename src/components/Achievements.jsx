import { motion } from 'framer-motion'
import { FaTrophy, FaCertificate, FaMedal } from 'react-icons/fa'
import { achievement, certifications } from '../data/portfolioData'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, delay, ease: 'easeOut' },
})

const iconMap = {
  '🤖': <FaCertificate className="text-indigo-500" />,
  '💼': <FaCertificate className="text-purple-500" />,
  '🎓': <FaMedal className="text-sky-500" />,
}

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 px-6 lg:px-12 bg-white">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div {...fadeUp(0)} className="mb-12">
          <span className="section-tag">Achievements & Certifications</span>
          <h2 className="font-poppins font-extrabold text-3xl lg:text-4xl text-[#1E1B4B] mb-3">
            Recognition & Learning
          </h2>
          <p className="text-gray-500 max-w-lg text-[0.97rem]">
            Awards won and certifications earned along the journey.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">

          {/* ── Hackathon Winner Card ── */}
          <motion.div {...fadeUp(0.1)}>
            <div className="relative rounded-3xl p-8 overflow-hidden bg-brand-gradient text-white h-full min-h-[280px] flex flex-col justify-between shadow-brand-lg">
              {/* Decorative blob */}
              <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-white/10 pointer-events-none" />
              <div className="absolute -bottom-8 -left-8 w-36 h-36 rounded-full bg-white/10 pointer-events-none" />

              <div className="relative z-10">
                {/* Badge */}
                <span className="inline-flex items-center gap-2 bg-white/20 border border-white/30
                  rounded-full px-3 py-1 text-xs font-semibold font-poppins mb-5">
                  🎖️ Hackathon Winner
                </span>

                {/* Trophy icon */}
                <div className="mb-4">
                  <FaTrophy className="text-5xl text-yellow-300 drop-shadow-md" />
                </div>

                <h3 className="font-poppins font-extrabold text-xl lg:text-2xl mb-3 leading-tight">
                  {achievement.title}
                </h3>

                <p className="text-white/90 text-sm leading-relaxed mb-4">
                  {achievement.description}
                </p>

                <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25
                  rounded-full px-4 py-2 text-xs font-poppins font-semibold">
                  🏗️ Project: {achievement.project}
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── Certifications ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="flex flex-col gap-4"
          >
            <h3 className="font-poppins font-bold text-lg text-[#1E1B4B] mb-1">
              Certifications
            </h3>

            {certifications.map((cert, i) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: 0.25 + i * 0.12, ease: 'easeOut' }}
                className="flex items-center gap-4 bg-white rounded-2xl p-5
                  border border-indigo-50 shadow-card
                  hover:shadow-card-hover hover:translate-x-2
                  transition-all duration-300"
              >
                {/* Icon circle */}
                <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center
                  text-xl flex-shrink-0">
                  {cert.icon}
                </div>

                <div>
                  <div className="font-poppins font-semibold text-sm text-[#1E1B4B] mb-0.5">
                    {cert.name}
                  </div>
                  <div className="text-xs text-gray-400 font-medium">{cert.issuer}</div>
                </div>

                {/* Verified badge */}
                <div className="ml-auto flex-shrink-0">
                  <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-600
                    text-[10px] font-semibold font-poppins px-2.5 py-1 rounded-full border border-emerald-100">
                    ✓ Verified
                  </span>
                </div>
              </motion.div>
            ))}

            {/* Stats row */}
            <motion.div
              {...fadeUp(0.55)}
              className="grid grid-cols-3 gap-3 mt-2"
            >
              {[
                { num: '1', label: 'Hackathon Win' },
                { num: '3',  label: 'Certifications' },
                { num: '5+', label: 'Projects Built' },
              ].map((s) => (
                <div
                  key={s.label}
                  className="bg-indigo-50 rounded-2xl p-4 text-center border border-indigo-100"
                >
                  <div className="font-poppins font-extrabold text-xl gradient-text">{s.num}</div>
                  <div className="text-[11px] text-gray-500 font-medium mt-0.5">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
