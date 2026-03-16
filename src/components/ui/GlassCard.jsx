// 玻璃拟态卡片 - 支持粉色/绿色光晕边框
export default function GlassCard({ children, color = 'default', className = '', hover = true }) {
  const borderClass = {
    pink: 'glass-card-pink hover:border-pink-glow/40',
    green: 'glass-card-green hover:border-green-glow/40',
    default: 'glass-card hover:border-white/10',
  }[color]

  const glowClass = {
    pink: 'hover:glow-pink',
    green: 'hover:glow-green',
    default: '',
  }[color]

  return (
    <div
      className={`
        ${borderClass}
        ${hover ? `transition-all duration-300 ${glowClass} hover:-translate-y-1` : ''}
        rounded-2xl
        ${className}
      `}
    >
      {children}
    </div>
  )
}
