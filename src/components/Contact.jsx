import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaEnvelope, FaLinkedin, FaGithub, FaPaperPlane } from 'react-icons/fa'
import { HiCheckCircle } from 'react-icons/hi'
import { personal } from '../data/portfolioData'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, delay, ease: 'easeOut' },
})

const contactCards = [
  {
    icon: <FaEnvelope className="text-white text-xl" />,
    label: 'Email',
    value: 'kammarabhavi63@gmail.com',
    href: `mailto:${personal.email}`,
    bg: 'from-indigo-500 to-purple-600',
  },
  {
    icon: <FaLinkedin className="text-white text-xl" />,
    label: 'LinkedIn',
    value: 'kammara-bhavitha-6452a8360',
    href: personal.linkedin,
    bg: 'from-blue-500 to-blue-700',
  },
  {
    icon: <FaGithub className="text-white text-xl" />,
    label: 'GitHub',
    value: 'github.com/bhavitha-111',
    href: personal.github,
    bg: 'from-gray-700 to-gray-900',
  },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const errs = {}
    if (!form.name.trim())    errs.name    = 'Name is required'
    if (!form.email.trim())   errs.email   = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email'
    if (!form.message.trim()) errs.message = 'Message is required'
    return errs
  }

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    if (errors[e.target.name]) setErrors((prev) => ({ ...prev, [e.target.name]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setSubmitted(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section id="contact" className="py-24 px-6 lg:px-12 bg-white">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div {...fadeUp(0)} className="mb-12">
          <span className="section-tag">Contact</span>
          <h2 className="font-poppins font-extrabold text-3xl lg:text-4xl text-[#1E1B4B] mb-3">
            Let's Connect
          </h2>
          <p className="text-gray-500 max-w-lg text-[0.97rem]">
            I'm open to full-time roles, internships, freelance projects, and exciting collaborations.
            Feel free to reach out!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">

          {/* ── Left: Contact cards ── */}
          <motion.div {...fadeUp(0.1)} className="space-y-4">

            {contactCards.map((card, i) => (
              <motion.a
                key={card.label}
                href={card.href}
                target={card.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.1, ease: 'easeOut' }}
                className="flex items-center gap-4 p-5 rounded-2xl bg-gray-50
                  border border-gray-100 no-underline group
                  hover:bg-indigo-50 hover:border-indigo-100 hover:translate-x-2
                  transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.bg}
                  flex items-center justify-center flex-shrink-0 shadow-md
                  group-hover:scale-110 transition-transform duration-200`}>
                  {card.icon}
                </div>
                <div>
                  <div className="text-xs text-gray-400 font-semibold font-poppins uppercase tracking-wider mb-0.5">
                    {card.label}
                  </div>
                  <div className="text-sm text-[#1E1B4B] font-medium font-poppins break-all">
                    {card.value}
                  </div>
                </div>
                <svg
                  className="ml-auto text-gray-300 group-hover:text-indigo-500 group-hover:translate-x-1
                    transition-all duration-200 flex-shrink-0"
                  width="16" height="16" viewBox="0 0 16 16" fill="none"
                >
                  <path d="M6 12l4-4-4-4" stroke="currentColor" strokeWidth="1.5"
                    strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </motion.a>
            ))}

            {/* Availability note */}
            <motion.div
              {...fadeUp(0.45)}
              className="flex items-center gap-3 p-4 rounded-2xl bg-emerald-50 border border-emerald-100 mt-2"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse flex-shrink-0" />
              <p className="text-sm text-emerald-700 font-medium">
                Currently <strong>open</strong> to new opportunities — internships, full-time & freelance.
              </p>
            </motion.div>
          </motion.div>

          {/* ── Right: Contact form ── */}
          <motion.div {...fadeUp(0.2)}>
            <div className="bg-[#F5F3FF] rounded-3xl p-8 border border-indigo-50">
              <h3 className="font-poppins font-bold text-lg text-[#1E1B4B] mb-6">
                Send a Message
              </h3>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-10 text-center gap-4"
                >
                  <HiCheckCircle className="text-5xl text-emerald-500" />
                  <div>
                    <p className="font-poppins font-bold text-[#1E1B4B] text-lg">Message Sent!</p>
                    <p className="text-gray-500 text-sm mt-1">Thanks for reaching out. I'll get back to you soon.</p>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-semibold font-poppins text-[#1E1B4B] mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className={`w-full px-4 py-3 rounded-xl border text-sm font-inter
                        bg-white text-[#1E1B4B] placeholder-gray-400
                        outline-none transition-all duration-200
                        focus:ring-2 focus:ring-indigo-300 focus:border-indigo-500
                        ${errors.name ? 'border-red-400' : 'border-gray-200'}`}
                    />
                    {errors.name && (
                      <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-semibold font-poppins text-[#1E1B4B] mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className={`w-full px-4 py-3 rounded-xl border text-sm font-inter
                        bg-white text-[#1E1B4B] placeholder-gray-400
                        outline-none transition-all duration-200
                        focus:ring-2 focus:ring-indigo-300 focus:border-indigo-500
                        ${errors.email ? 'border-red-400' : 'border-gray-200'}`}
                    />
                    {errors.email && (
                      <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-semibold font-poppins text-[#1E1B4B] mb-1.5">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Tell me about your project or opportunity..."
                      className={`w-full px-4 py-3 rounded-xl border text-sm font-inter
                        bg-white text-[#1E1B4B] placeholder-gray-400
                        outline-none transition-all duration-200 resize-none
                        focus:ring-2 focus:ring-indigo-300 focus:border-indigo-500
                        ${errors.message ? 'border-red-400' : 'border-gray-200'}`}
                    />
                    {errors.message && (
                      <p className="text-red-500 text-xs mt-1">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="btn-primary w-full justify-center border-none cursor-pointer"
                  >
                    <FaPaperPlane className="text-sm" />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
