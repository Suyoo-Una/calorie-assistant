import { useEffect, useMemo, useState } from 'react'
import {
  createQuickSeasoningIngredient,
  getDefaultSeasoningWeight,
  isHighKcalSeasoning,
  type CommonSeasoning,
} from '../data/commonSeasonings'
import {
  getQuickFavoriteSeasonings,
  getRecentSeasoningNames,
  pushRecentSeasoning,
  recommendSeasonings,
  searchSeasonings,
  seasoningsFromNames,
} from '../data/seasoningHelpers'
import type { CookingMethod, Ingredient } from '../types'

interface SeasoningBottomSheetProps {
  open: boolean
  onClose: () => void
  onAdd: (ingredient: Ingredient) => void
  dishName: string
  cookingMethod: CookingMethod
}

function SeasoningCard({
  seasoning,
  onSelect,
}: {
  seasoning: CommonSeasoning
  onSelect: (s: CommonSeasoning) => void
}) {
  const weight = getDefaultSeasoningWeight(seasoning.name)
  const highKcal = isHighKcalSeasoning(seasoning.kcalPer100g)

  return (
    <button
      type="button"
      className={`seasoning-sheet-card ${highKcal ? 'high-kcal' : ''}`}
      onClick={() => onSelect(seasoning)}
    >
      <span className="seasoning-card-name">{seasoning.name}</span>
      <span className="seasoning-card-meta">
        {seasoning.kcalPer100g} kcal · {weight}g
        {highKcal && <span className="seasoning-card-hot">热</span>}
      </span>
    </button>
  )
}

function SeasoningSection({
  title,
  subtitle,
  items,
  onSelect,
}: {
  title: string
  subtitle?: string
  items: CommonSeasoning[]
  onSelect: (s: CommonSeasoning) => void
}) {
  if (items.length === 0) return null
  return (
    <section className="seasoning-sheet-section">
      <h4>{title}</h4>
      {subtitle && <p className="seasoning-sheet-subtitle">{subtitle}</p>}
      <div className="seasoning-sheet-grid">
        {items.map((seasoning) => (
          <SeasoningCard
            key={seasoning.name}
            seasoning={seasoning}
            onSelect={onSelect}
          />
        ))}
      </div>
    </section>
  )
}

export function SeasoningBottomSheet({
  open,
  onClose,
  onAdd,
  dishName,
  cookingMethod,
}: SeasoningBottomSheetProps) {
  const [query, setQuery] = useState('')
  const [recentNames, setRecentNames] = useState<string[]>([])

  useEffect(() => {
    if (open) {
      setQuery('')
      setRecentNames(getRecentSeasoningNames())
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  const searchResults = useMemo(() => searchSeasonings(query), [query])

  const recommended = useMemo(
    () => recommendSeasonings(dishName, cookingMethod),
    [dishName, cookingMethod],
  )

  const favorites = useMemo(() => getQuickFavoriteSeasonings(), [])
  const recent = useMemo(() => seasoningsFromNames(recentNames), [recentNames])

  const recommendSubtitle =
    dishName.trim() !== ''
      ? `${dishName.trim()}（${cookingMethod}）`
      : `当前制作方式：${cookingMethod}`

  function handleSelect(seasoning: CommonSeasoning) {
    pushRecentSeasoning(seasoning.name)
    onAdd(createQuickSeasoningIngredient(seasoning))
    onClose()
  }

  if (!open) return null

  return (
    <div className="seasoning-sheet-root" role="presentation">
      <button
        type="button"
        className="seasoning-sheet-backdrop"
        aria-label="关闭"
        onClick={onClose}
      />
      <div className="seasoning-sheet-panel" role="dialog" aria-modal="true">
        <div className="seasoning-sheet-top">
          <div className="seasoning-sheet-header">
            <h3>添加调料</h3>
            <button
              type="button"
              className="seasoning-sheet-close"
              onClick={onClose}
              aria-label="关闭"
            >
              ✕
            </button>
          </div>
          <div className="seasoning-sheet-search">
            <input
              type="search"
              placeholder="搜索调料，如：食用油、生抽、蚝油…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
            />
          </div>
        </div>

        <div className="seasoning-sheet-body">
          {query.trim() ? (
            <SeasoningSection
              title="搜索结果"
              items={searchResults}
              onSelect={handleSelect}
            />
          ) : (
            <>
              <SeasoningSection
                title="最近使用"
                items={recent}
                onSelect={handleSelect}
              />
              <SeasoningSection
                title="推荐调料"
                subtitle={recommendSubtitle}
                items={recommended}
                onSelect={handleSelect}
              />
              <SeasoningSection
                title="常用调料"
                items={favorites}
                onSelect={handleSelect}
              />
            </>
          )}
          {query.trim() && searchResults.length === 0 && (
            <p className="seasoning-sheet-empty">未找到「{query.trim()}」</p>
          )}
        </div>
      </div>
    </div>
  )
}
