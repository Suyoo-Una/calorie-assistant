type BrandLogoProps = {
  className?: string
  /** 无障碍标签 */
  title?: string
}

/**
 * 辣辣卡路里助手 · Logo 方案 A
 * 绿色 App 图标 + 白色餐盘 + kcal（仅 2 层：背景 + 餐盘图形）
 */
export function BrandLogo({
  className,
  title = '辣辣卡路里助手',
}: BrandLogoProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 128 128"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
    >
      <title>{title}</title>
      <rect width="128" height="128" rx="28" fill="#22C55E" />
      <circle cx="64" cy="70" r="42" fill="#FFFFFF" />
      <text
        x="64"
        y="80"
        textAnchor="middle"
        fill="#22C55E"
        fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
        fontSize="28"
        fontWeight="800"
        letterSpacing="-0.5"
      >
        kcal
      </text>
    </svg>
  )
}
