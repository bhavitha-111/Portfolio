import { motion } from 'framer-motion'
import { FaGraduationCap, FaMapMarkerAlt, FaStar } from 'react-icons/fa'
import { education } from '../data/portfolioData'

export default function Education() {
  return (
    <section id="education" className="py-24 px-6 lg:px-12 bg-[#F5F3FF]">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="section-tag">Education</span>
          <h2 className="font-poppins font-extrabold text-3xl lg:text-4xl text-[#1E1B4B] mb-3">
            Academic Background
          </h2>
          <p className="text-gray-500 max-w-lg text-[0.97rem]">
            Building a strong foundation in Computer Science with a focus on Artificial Intelligence.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="hidden md:block absolute left-8 top-0 bottom-0 w-0.5
            bg-gradient-to-b from-indigo-400 via-purple-400 to-sky-400 rounded-full" />

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: 'easeOut', delay: 0.1 }}
            className="relative md:pl-24"
          >
            {/* Timeline dot */}
            <div className="hidden md:flex absolute left-[18px] top-8 w-5 h-5 rounded-full
              bg-brand-gradient border-2 border-white shadow-brand items-center justify-center z-10" />

            {/* Education card */}
            <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-[0_8px_40px_rgba(79,70,229,0.10)]
              border border-indigo-50 hover:shadow-[0_16px_50px_rgba(79,70,229,0.15)]
              transition-shadow duration-300">

              <div className="flex flex-col sm:flex-row sm:items-start gap-5">

                {/* Icon */}
                <div className="w-16 h-16 rounded-2xl bg-brand-gradient flex items-center
                  justify-content-center justify-center shadow-brand flex-shrink-0">
                  <FaGraduationCap className="text-white text-3xl" />
                </div>

                {/* Details */}
                <div className="flex-1">
                  {/* Status badge */}
                  <span className="inline-flex items-center gap-1.5 bg-indigo-50 text-indigo-600
                    text-[11px] font-poppins font-semibold px-3 py-1 rounded-full border border-indigo-100 mb-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                    {education.status}
                  </span>

                  <h3 className="font-poppins font-extrabold text-lg lg:text-xl text-[#1E1B4B] mb-1.5 leading-snug">
                    {education.degree}
                  </h3>

                  <p className="text-indigo-600 font-poppins font-semibold text-sm mb-1">
                    {education.college}
                  </p>

                  <div className="flex items-center gap-1.5 text-gray-400 text-sm mb-6">
                    <FaMapMarkerAlt className="text-xs flex-shrink-0" />
                    <span>{education.location}</span>
                  </div>

                  {/* CGPA highlight */}
                  <div className="flex flex-wrap items-center gap-4">
                    <div className="inline-flex items-center gap-2.5
                      bg-gradient-to-r from-emerald-500 to-green-600
                      text-white rounded-2xl px-5 py-2.5 shadow-sm">
                      <FaStar className="text-yellow-300" />
                      <div>
                        <div className="font-poppins font-extrabold text-sm">CGPA: {education.cgpa}</div>
                        <div className="text-white/75 text-[10px] font-medium">Academic Excellence</div>
                      </div>
                    </div>

                    {/* Key info pills */}
                    {[
                      { label: 'B.Tech', sub: 'Degree' },
                      { label: 'CSE (AI)', sub: 'Specialization' },
                      { label: '4 Years', sub: 'Duration' },
                    ].map((info) => (
                      <div
                        key={info.label}
                        className="bg-indigo-50 border border-indigo-100 rounded-xl px-4 py-2.5 text-center"
                      >
                        <div className="font-poppins font-bold text-sm text-[#1E1B4B]">{info.label}</div>
                        <div className="text-[11px] text-gray-400 font-medium">{info.sub}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Extra: relevant coursework / focus areas */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8"
        >
          <p className="text-xs font-poppins font-semibold text-gray-400 uppercase tracking-widest mb-4">
            Relevant Focus Areas
          </p>
          <div className="flex flex-wrap gap-2.5">
            {[
              'Data Structures & Algorithms',
              'Object-Oriented Programming',
              'Database Management Systems',
              'Web Technologies',
              'Artificial Intelligence',
              'Machine Learning',
              'Software Engineering',
              'Operating Systems',
            ].map((course) => (
              <span
                key={course}
                className="skill-chip"
              >
                {course}
              </span>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  )
}
