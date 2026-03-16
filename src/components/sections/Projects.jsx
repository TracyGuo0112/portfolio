import { motion } from 'framer-motion'
import SectionHeader from '../ui/SectionHeader'
import GlassCard from '../ui/GlassCard'
import { projects } from '../../data/projects'

const tagColors = {
  pink: 'bg-pink-glow/10 text-pink-glow border border-pink-glow/20',
  green: 'bg-green-glow/10 text-green-glow border border-green-glow/20',
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="absolute right-0 top-1/3 w-80 h-80 rounded-full bg-pink-glow/8 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            title="项目作品"
            subtitle="探索我的创作与实践（点击跳转对应板块）"
            gradient="green"
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <GlassCard
                color={project.color}
                className={`overflow-hidden h-full flex flex-col ${project.link ? 'cursor-pointer' : ''}`}
              >
                {/* 项目封面 */}
                <div
                  className={`h-44 flex items-center justify-center relative overflow-hidden ${
                    project.color === 'pink'
                      ? 'bg-gradient-to-br from-pink-glow/20 to-dark-card'
                      : 'bg-gradient-to-br from-green-glow/20 to-dark-card'
                  }`}
                  onClick={() => project.link && window.open(project.link, '_blank')}
                >
                  {/* 装饰性网格 */}
                  <div className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage: `linear-gradient(${project.color === 'pink' ? '#F472B6' : '#4ADE80'} 1px, transparent 1px), linear-gradient(90deg, ${project.color === 'pink' ? '#F472B6' : '#4ADE80'} 1px, transparent 1px)`,
                      backgroundSize: '30px 30px',
                    }}
                  />
                  <div className="relative z-10 text-center px-4">
                    <h3 className={`text-lg font-bold ${project.color === 'pink' ? 'text-pink-glow' : 'text-green-glow'}`}>
                      {project.title}
                    </h3>
                    <p className="text-gray-400 text-sm mt-1">{project.subtitle}</p>
                  </div>
                  {project.link && (
                    <div className="absolute top-3 right-3 opacity-60">
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </div>
                  )}
                </div>

                {/* 项目信息 */}
                <div className="p-6 flex flex-col flex-1">
                  <h4 className="text-white font-semibold text-base mb-2">{project.title}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed flex-1 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span
                        key={tag}
                        className={`text-xs px-2.5 py-1 rounded-full font-medium ${tagColors[project.color]}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
