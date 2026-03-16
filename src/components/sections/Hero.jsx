import { motion } from 'framer-motion'
import avatarImg from '../../assets/avatar.jpg'

export default function Hero() {
  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) window.scrollTo({ top: el.offsetTop - 70, behavior: 'smooth' })
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 背景光晕 */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-pink-glow/10 blur-[120px] animate-glow-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-green-glow/10 blur-[100px] animate-glow-pulse [animation-delay:2s]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-pink-glow/5 blur-[160px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12 md:gap-20 pt-20">
        {/* 头像 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="flex-shrink-0 order-first md:order-last"
        >
          <div className="relative animate-float">
            {/* 外发光 */}
            <div
              className="absolute -inset-4 opacity-20 blur-2xl rounded-3xl"
              style={{ background: 'linear-gradient(135deg, #F472B6, #4ADE80)' }}
            />
            {/* 照片卡片 - 渐变边框 + 圆角矩形 */}
            <div
              className="relative rounded-3xl"
              style={{
                padding: '3px',
                background: 'linear-gradient(135deg, #F472B6, #4ADE80)',
              }}
            >
              <img
                src={avatarImg}
                alt="Tracy Guo"
                className="block rounded-[22px]"
                style={{
                  width: '260px',
                  height: '340px',
                  objectFit: 'cover',
                  objectPosition: 'top',
                  display: 'block',
                }}
              />
            </div>
          </div>
        </motion.div>

        {/* 文字内容 */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="text-center md:text-left"
        >
          {/* 角色标签 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card-pink mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-green-glow animate-pulse" />
            <span className="text-xs text-gray-400 font-medium tracking-wider">AI 爱好者 · 产品设计师</span>
          </motion.div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
            你好，我是{' '}
            <span className="text-gradient">Tracy Guo</span>
          </h1>

          <p className="text-gray-400 text-lg md:text-xl max-w-lg leading-relaxed mb-10">
            热衷于探索人工智能的无限可能，通过数据洞察世界，用创意连接未来。
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button
              onClick={() => scrollTo('projects')}
              className="px-8 py-3.5 rounded-xl font-semibold text-dark-bg bg-gradient-pink-green hover:opacity-90 hover:-translate-y-0.5 transition-all duration-200 shadow-lg shadow-pink-glow/20"
            >
              查看作品
            </button>
            <button
              onClick={() => scrollTo('contact')}
              className="px-8 py-3.5 rounded-xl font-semibold text-white glass-card-pink hover:border-pink-glow/40 hover:-translate-y-0.5 transition-all duration-200"
            >
              联系我
            </button>
          </div>
        </motion.div>
      </div>

      {/* 向下滚动提示 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-gray-600 tracking-widest">SCROLL</span>
        <div className="w-px h-8 bg-gradient-to-b from-pink-glow/60 to-transparent" />
      </motion.div>
    </section>
  )
}
