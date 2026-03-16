import { motion } from 'framer-motion'
import SectionHeader from '../ui/SectionHeader'
import GlassCard from '../ui/GlassCard'
import { projects } from '../../data/projects'

const tagColors = {
  pink: 'bg-pink-glow/10 text-pink-glow border border-pink-glow/20',
  green: 'bg-green-glow/10 text-green-glow border border-green-glow/20',
  blue: 'bg-blue-glow/10 text-blue-glow border border-blue-glow/20',
}

// 每个项目独有的封面视觉
function ProjectCover({ project }) {
  // 1. Agent 工作流 — 流动节点连线图
  if (project.id === 1) {
    return (
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 176" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="node-glow-pink" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F472B6" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#F472B6" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* 连接线 */}
        <line x1="60" y1="88" x2="160" y2="50" stroke="#F472B6" strokeWidth="1" strokeOpacity="0.3" />
        <line x1="60" y1="88" x2="160" y2="88" stroke="#F472B6" strokeWidth="1" strokeOpacity="0.3" />
        <line x1="60" y1="88" x2="160" y2="126" stroke="#F472B6" strokeWidth="1" strokeOpacity="0.3" />
        <line x1="160" y1="50" x2="260" y2="70" stroke="#F472B6" strokeWidth="1" strokeOpacity="0.25" />
        <line x1="160" y1="88" x2="260" y2="70" stroke="#F472B6" strokeWidth="1" strokeOpacity="0.25" />
        <line x1="160" y1="126" x2="260" y2="106" stroke="#F472B6" strokeWidth="1" strokeOpacity="0.25" />
        <line x1="260" y1="70" x2="340" y2="88" stroke="#F472B6" strokeWidth="1" strokeOpacity="0.3" />
        <line x1="260" y1="106" x2="340" y2="88" stroke="#F472B6" strokeWidth="1" strokeOpacity="0.3" />
        {/* 节点 */}
        {[[60,88],[160,50],[160,88],[160,126],[260,70],[260,106],[340,88]].map(([x,y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="12" fill="#F472B6" fillOpacity="0.08" stroke="#F472B6" strokeOpacity="0.4" strokeWidth="1" />
            <circle cx={x} cy={y} r="4" fill="#F472B6" fillOpacity="0.7" />
          </g>
        ))}
        {/* 流动粒子动画 */}
        <circle r="2.5" fill="#F472B6" fillOpacity="0.9">
          <animateMotion dur="3s" repeatCount="indefinite" path="M60,88 L160,50 L260,70 L340,88" />
        </circle>
        <circle r="2" fill="#F472B6" fillOpacity="0.7">
          <animateMotion dur="4s" repeatCount="indefinite" begin="1s" path="M60,88 L160,126 L260,106 L340,88" />
        </circle>
      </svg>
    )
  }

  // 2. AI 知识库 — 滚动代码流
  if (project.id === 2) {
    const lines = [
      'RAG → Retrieve → Generate',
      'MCP: Model Context Protocol',
      'A2A: Agent to Agent',
      'vector.search(query, k=5)',
      'Context Engineering ✦',
      'embedding.similarity(0.92)',
      'chain_of_thought: enabled',
      'knowledge_base.update()',
    ]
    return (
      <div className="absolute inset-0 overflow-hidden flex flex-col justify-center gap-2 px-4 py-3">
        {lines.map((line, i) => (
          <div
            key={i}
            className="text-xs font-mono whitespace-nowrap"
            style={{
              color: '#4ADE80',
              opacity: 0.15 + (i % 3) * 0.15,
              transform: `translateX(${i % 2 === 0 ? '-8px' : '8px'})`,
              animation: `slideText ${3 + i * 0.4}s ease-in-out infinite alternate`,
            }}
          >
            {line}
          </div>
        ))}
        <style>{`
          @keyframes slideText {
            from { opacity: 0.1; transform: translateX(-4px); }
            to   { opacity: 0.5; transform: translateX(4px); }
          }
        `}</style>
      </div>
    )
  }

  // 3. MetaSight — 冰蓝星座星云
  if (project.id === 3) {
    const stars = Array.from({ length: 40 }, (_, i) => ({
      x: (i * 37 + 13) % 380 + 10,
      y: (i * 53 + 7)  % 156 + 10,
      r: i % 5 === 0 ? 2 : 1,
      op: 0.3 + (i % 4) * 0.15,
    }))
    const constellationLines = [
      [50,40, 120,70], [120,70, 200,45], [200,45, 280,80],
      [120,70, 160,130], [160,130, 240,120], [240,120, 310,140],
      [200,45, 240,120],
    ]
    return (
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 176" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="nebula-blue" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#67E8F9" stopOpacity="0.12" />
            <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#67E8F9" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="200" cy="88" rx="180" ry="80" fill="url(#nebula-blue)" />
        {constellationLines.map(([x1,y1,x2,y2], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
            stroke="#67E8F9" strokeWidth="0.8" strokeOpacity="0.3" strokeDasharray="4,3" />
        ))}
        {stars.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#67E8F9" fillOpacity={s.op}>
            {i % 7 === 0 && (
              <animate attributeName="opacity" values={`${s.op};${s.op * 0.3};${s.op}`} dur={`${2 + i % 3}s`} repeatCount="indefinite" />
            )}
          </circle>
        ))}
        <text x="200" y="96" textAnchor="middle" fontSize="28" fill="#67E8F9" fillOpacity="0.2" fontFamily="serif">☯</text>
      </svg>
    )
  }

  return null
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
                  className="h-44 relative overflow-hidden"
                  style={{
                    background: project.color === 'pink'
                      ? 'linear-gradient(135deg, rgba(244,114,182,0.08) 0%, #0d0d1a 100%)'
                      : project.color === 'green'
                      ? 'linear-gradient(135deg, rgba(74,222,128,0.08) 0%, #0d0d1a 100%)'
                      : 'linear-gradient(135deg, rgba(103,232,249,0.08) 0%, #0d0d1a 100%)',
                  }}
                  onClick={() => project.link && window.open(project.link, '_blank')}
                >
                  <ProjectCover project={project} />

                  {/* 标题文字叠层 */}
                  <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
                    <h3 className={`text-lg font-bold ${project.color === 'pink' ? 'text-pink-glow' : project.color === 'green' ? 'text-green-glow' : 'text-blue-glow'}`}>
                      {project.title}
                    </h3>
                    <p className="text-gray-400 text-sm mt-1">{project.subtitle}</p>
                  </div>

                  {project.link && (
                    <div className="absolute top-3 right-3 opacity-50">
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
