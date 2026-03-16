import { motion } from 'framer-motion'
import SectionHeader from '../ui/SectionHeader'
import GlassCard from '../ui/GlassCard'

const cards = [
  {
    icon: '🪷',
    title: '学生时代',
    desc: '2023年毕业于苏州大学（应用技术学院），英语专业，通过 TEM-8 考试。',
    color: 'pink',
  },
  {
    icon: '👩🏻‍🔬',
    title: '最近 2 年',
    desc: '深度参与用户运营与 AI 产品。先后任职于知识付费公司与大疆创新科技公司。',
    color: 'green',
  },
  {
    icon: '🚀',
    title: '未来展望',
    desc: '在快速变化的技术世界中保持好奇心，不断学习新知识，探索 AI 技术的前沿应用。',
    color: 'pink',
  },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
}

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      {/* 背景光晕 */}
      <div className="absolute left-0 top-1/2 w-64 h-64 rounded-full bg-green-glow/8 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader title="关于我" subtitle="了解我的故事与追求" />
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {cards.map((card) => (
            <motion.div key={card.title} variants={item}>
              <GlassCard color={card.color} className="p-8 h-full flex flex-col text-center">
                <span className="text-4xl mb-4">{card.icon}</span>
                <h3 className={`text-xl font-semibold mb-3 ${card.color === 'pink' ? 'text-pink-glow' : 'text-green-glow'}`}>
                  {card.title}
                </h3>
                <p className="text-gray-400 leading-relaxed text-sm flex-1">
                  {card.desc}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
