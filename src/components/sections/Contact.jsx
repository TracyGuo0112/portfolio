import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import SectionHeader from '../ui/SectionHeader'
import GlassCard from '../ui/GlassCard'

const contactItems = [
  {
    icon: '📧',
    title: '邮箱',
    content: '1207173024@qq.com',
    href: 'mailto:1207173024@qq.com',
    color: 'pink',
  },
  {
    icon: '📖',
    title: '飞书',
    content: '点击添加 Tracy 的飞书联系人',
    href: 'https://www.feishu.cn/invitation/page/add_contact/?token=998r3d60-47a7-4b34-a92f-07aacce83fab&unique_id=spP-cJcEFPymqBA8Q2Jrxg==',
    color: 'green',
  },
  {
    icon: '☎️',
    title: '电话',
    content: '15050687563',
    href: 'tel:15050687563',
    color: 'pink',
  },
]

export default function Contact() {
  const formRef = useRef(null)
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      )
      setStatus('success')
      formRef.current.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="py-24 relative">
      <div className="absolute right-0 bottom-0 w-96 h-96 rounded-full bg-pink-glow/8 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader title="联系我" subtitle="让我们一起创造更美好的未来" gradient="green" />
        </motion.div>

        {/* 联系方式卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {contactItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <GlassCard color={item.color} className="p-6 text-center">
                <span className="text-3xl block mb-3">{item.icon}</span>
                <h3 className={`font-semibold mb-2 ${item.color === 'pink' ? 'text-pink-glow' : 'text-green-glow'}`}>
                  {item.title}
                </h3>
                {item.href ? (
                  item.title === '飞书' ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-1 px-3 py-1.5 rounded-lg text-xs border border-green-glow/30 text-green-glow hover:bg-green-glow/10 transition-all duration-200"
                    >
                      {item.content}
                    </a>
                  ) : (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 text-sm hover:text-white transition-colors"
                    >
                      {item.content}
                    </a>
                  )
                ) : (
                  <p className="text-gray-400 text-sm">{item.content}</p>
                )}
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* 留言表单 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-xl mx-auto"
        >
          <GlassCard color="green" className="p-8">
            <div className="text-center mb-6">
              <h3 className="text-xl font-semibold text-white mb-1">💌 给我留言</h3>
              <p className="text-gray-400 text-sm">有什么想说的话，请在这里留言吧</p>
            </div>

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
              {/* 隐藏字段：对应模板主题里的 {{title}} */}
              <input type="hidden" name="title" value="来自个人网站的留言" />
              <input
                type="text"
                name="name"
                placeholder="您的姓名"
                required
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/8 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-green-glow/40 transition-colors"
              />
              <input
                type="email"
                name="email"
                placeholder="您的邮箱"
                required
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/8 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-green-glow/40 transition-colors"
              />
              <textarea
                name="message"
                placeholder="您的消息"
                rows={5}
                required
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/8 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-green-glow/40 transition-colors resize-none"
              />

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full py-3.5 rounded-xl font-semibold text-dark-bg bg-gradient-pink-green hover:opacity-90 hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === 'sending' ? '发送中…' : '发送消息'}
              </button>

              {status === 'success' && (
                <p className="text-green-glow text-sm text-center">✓ 消息已发送，我会尽快回复你！</p>
              )}
              {status === 'error' && (
                <p className="text-pink-glow text-sm text-center">发送失败，请稍后重试或直接发邮件联系我。</p>
              )}
            </form>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  )
}
