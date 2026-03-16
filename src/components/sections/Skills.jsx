import { motion } from 'framer-motion'
import SectionHeader from '../ui/SectionHeader'
import GlassCard from '../ui/GlassCard'
import { skillCategories } from '../../data/skills'

function SkillBar({ name, level, color, index }) {
  return (
    <motion.div
      className="mb-4"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm text-gray-300 font-medium">{name}</span>
        <span className={`text-xs font-semibold ${color === 'pink' ? 'text-pink-glow' : 'text-green-glow'}`}>
          {level}%
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${
            color === 'pink'
              ? 'bg-gradient-to-r from-pink-deep to-pink-glow'
              : 'bg-gradient-to-r from-green-deep to-green-glow'
          }`}
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 + index * 0.1, ease: 'easeOut' }}
        />
      </div>
    </motion.div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="absolute left-1/4 bottom-0 w-72 h-72 rounded-full bg-green-glow/8 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader title="技能专长" subtitle="我的技术栈与专业能力" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.6, delay: catIndex * 0.1 }}
            >
              <GlassCard color={category.color} className="p-8 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-2xl">{category.icon}</span>
                  <h3 className={`text-lg font-semibold ${
                    category.color === 'pink' ? 'text-pink-glow' : 'text-green-glow'
                  }`}>
                    {category.title}
                  </h3>
                </div>
                {category.skills.map((skill, i) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    color={category.color}
                    index={i}
                  />
                ))}
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
