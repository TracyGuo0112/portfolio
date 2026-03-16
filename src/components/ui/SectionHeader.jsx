// 统一的节标题组件
export default function SectionHeader({ title, subtitle, gradient = 'pink' }) {
  const gradientClass = gradient === 'green' ? 'text-gradient-reverse' : 'text-gradient'

  return (
    <div className="text-center mb-16">
      <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${gradientClass}`}>
        {title}
      </h2>
      {subtitle && (
        <p className="text-gray-400 text-lg max-w-xl mx-auto">{subtitle}</p>
      )}
      {/* 装饰线 */}
      <div className="flex items-center justify-center gap-2 mt-4">
        <div className="h-px w-12 bg-gradient-to-r from-transparent to-pink-glow opacity-60" />
        <div className="w-1.5 h-1.5 rounded-full bg-gradient-pink-green" />
        <div className="h-px w-12 bg-gradient-to-l from-transparent to-green-glow opacity-60" />
      </div>
    </div>
  )
}
