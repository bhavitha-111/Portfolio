import { motion } from 'framer-motion'
import {
  FaJava, FaPython, FaJs, FaHtml5, FaCss3Alt, FaReact,
  FaBootstrap, FaGitAlt, FaGithub, FaDatabase,
} from 'react-icons/fa'
import {
  SiSpringboot, SiMysql, SiSqlite, SiFirebase,
  SiNetlify, SiVercel, SiVscodium,
} from 'react-icons/si'
import { skillCategories } from '../data/portfolioData'

// Map skill name → React Icon component
const iconMap = {
  'Java':           <FaJava className="text-orange-500" />,
  'Python':         <FaPython className="text-blue-500" />,
  'SQL':            <FaDatabase className="text-indigo-500" />,
  'JavaScript':     <FaJs className="text-yellow-400" />,
  'HTML5':          <FaHtml5 className="text-orange-500" />,
  'CSS3':           <FaCss3Alt className="text-blue-500" />,
  'React.js':       <FaReact className="text-sky-400" />,
  'Bootstrap':      <FaBootstrap className="text-purple-600" />,
  'Spring Boot':    <SiSpringboot className="text-green-500" />,
  'REST APIs':      <FaDatabase className="text-indigo-400" />,
  'Spring Data JPA':<SiSpringboot className="text-green-400" />,
  'MySQL':          <SiMysql className="text-blue-600" />,
  'SQLite':         <SiSqlite className="text-blue-400" />,
  'Firebase':       <SiFirebase className="text-yellow-500" />,
  'Git':            <FaGitAlt className="text-orange-600" />,
  'GitHub':         <FaGithub className="text-gray-800" />,
  'VS Code':        <SiVscodium className="text-blue-500" />,
  'Netlify':        <SiNetlify className="text-teal-500" />,
  'Railway':        <FaDatabase className="text-purple-500" />,
  'Vercel':         <SiVercel className="text-gray-800" />,
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

const chipVariants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 lg:px-12 bg-white">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="section-tag">Technical Skills</span>
          <h2 className="font-poppins font-extrabold text-3xl lg:text-4xl text-[#1E1B4B] mb-3">
            My Tech Stack
          </h2>
          <p className="text-gray-500 max-w-lg text-[0.97rem]">
            A curated set of languages, frameworks, and tools I use to bring ideas to life.
          </p>
        </motion.div>

        {/* Skill category cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {skillCategories.map((cat) => (
            <motion.div
              key={cat.id}
              variants={cardVariants}
              className="bg-white rounded-2xl p-6 border border-gray-100
                shadow-card hover:shadow-card-hover hover:-translate-y-1
                transition-all duration-300"
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-brand-gradient flex items-center
                  justify-center text-lg shadow-brand flex-shrink-0">
                  {cat.icon}
                </div>
                <h3 className="font-poppins font-bold text-[#1E1B4B] text-base">
                  {cat.name}
                </h3>
              </div>

              {/* Skill chips */}
              <motion.div
                variants={containerVariants}
                className="flex flex-wrap gap-2"
              >
                {cat.skills.map((skill) => (
                  <motion.div
                    key={skill}
                    variants={chipVariants}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full
                      bg-indigo-50 text-indigo-700 border border-indigo-100
                      text-xs font-medium font-poppins
                      hover:bg-indigo-600 hover:text-white hover:border-indigo-600
                      hover:scale-105 transition-all duration-200 cursor-default"
                  >
                    {iconMap[skill] && (
                      <span className="text-sm">{iconMap[skill]}</span>
                    )}
                    {skill}
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
