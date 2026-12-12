import { motion } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import { projects } from '../data/portfolioData'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

function ProjectCard({ project }) {
  return (
    <motion.article
      variants={cardVariants}
      className="bg-white rounded-2xl overflow-hidden border border-gray-100
        shadow-card hover:shadow-card-hover hover:-translate-y-2
        transition-all duration-350 flex flex-col group"
    >
      {/* Screenshot */}
      <div className="relative overflow-hidden h-48">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover object-top
            group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {/* Project number badge */}
        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm
          text-indigo-600 text-[10px] font-poppins font-bold tracking-widest
          uppercase px-2.5 py-1 rounded-full border border-indigo-100">
          Project {project.number}
        </span>
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-poppins font-bold text-[1.05rem] text-[#1E1B4B] mb-2 leading-snug">
          {project.title}
        </h3>

        <p className="text-gray-500 text-sm leading-relaxed flex-1 mb-4">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.map((t) => (
            <span key={t} className="tech-tag">{t}</span>
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex gap-2.5">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full
              bg-gray-100 text-gray-700 text-xs font-poppins font-semibold
              border border-gray-200 hover:bg-gray-800 hover:text-white
              hover:border-gray-800 transition-all duration-200"
          >
            <FaGithub className="text-sm" /> GitHub
          </a>
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full
              text-white text-xs font-poppins font-semibold bg-brand-gradient
              shadow-brand hover:shadow-brand-lg hover:-translate-y-0.5
              transition-all duration-200"
          >
            <FaExternalLinkAlt className="text-[10px]" /> Live Demo
          </a>
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 lg:px-12 bg-[#F5F3FF]">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="section-tag">Featured Projects</span>
          <h2 className="font-poppins font-extrabold text-3xl lg:text-4xl text-[#1E1B4B] mb-3">
            Things I've Built
          </h2>
          <p className="text-gray-500 max-w-lg text-[0.97rem]">
            A selection of projects spanning AI, full-stack web development, and modern frontend design.
          </p>
        </motion.div>

        {/* Projects grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
