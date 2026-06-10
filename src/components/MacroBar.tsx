import type { MacroBarData } from '../healthInsights'

type MacroBarProps = {
  data: MacroBarData
}

export function MacroBar({ data }: MacroBarProps) {
  return (
    <div className="macro-bar-item">
      <div className="macro-bar-head">
        <span className="macro-bar-label">{data.label}</span>
        <span className="macro-bar-value">
          {data.grams}
          <small>g</small>
          <span className="macro-bar-share"> · 占热量 {data.kcalShare}%</span>
        </span>
      </div>
      <div
        className="macro-bar-track"
        style={{ backgroundColor: data.trackColor }}
      >
        <div
          className="macro-bar-fill"
          style={{
            width: `${data.kcalShare}%`,
            backgroundColor: data.color,
          }}
        />
      </div>
    </div>
  )
}
