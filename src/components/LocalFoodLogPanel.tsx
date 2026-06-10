import { useCallback, useMemo, useState } from 'react'
import type { FavoriteFood, HistoryRange, IntakeRecord } from '../data/localFoodLog'
import {
  addFavoriteFromResult,
  addIntakeRecord,
  createIntakeFromResult,
  downloadTextFile,
  exportIntakeCsv,
  exportIntakeJson,
  filterRecordsByRange,
  formatDateLabel,
  formatRecordTime,
  getDateRangeKeys,
  groupRecordsByDate,
  loadFavoriteFoods,
  loadIntakeRecords,
  removeFavoriteFood,
  removeIntakeRecord,
  summarizeRecords,
} from '../data/localFoodLog'
import type { QuickCalculationResult, WeightInputType } from '../types'

type LocalFoodLogPanelProps = {
  intakeVersion: number
  favoriteVersion: number
  onSelectFavorite: (favorite: FavoriteFood) => void
}

export function LocalFoodLogPanel({
  intakeVersion,
  favoriteVersion,
  onSelectFavorite,
}: LocalFoodLogPanelProps) {
  const [historyRange, setHistoryRange] = useState<HistoryRange>('today')
  const [tab, setTab] = useState<'intake' | 'favorites'>('intake')
  const [toast, setToast] = useState('')
  const [localRevision, setLocalRevision] = useState(0)

  const intakes = useMemo(
    () => loadIntakeRecords(),
    [intakeVersion, localRevision],
  )
  const favorites = useMemo(
    () => loadFavoriteFoods(),
    [favoriteVersion, localRevision],
  )

  const filtered = useMemo(
    () => filterRecordsByRange(intakes, historyRange),
    [intakes, historyRange],
  )

  const summary = useMemo(() => summarizeRecords(filtered), [filtered])

  const grouped = useMemo(() => {
    if (historyRange === 'week') {
      return groupRecordsByDate(filtered)
    }
    return null
  }, [filtered, historyRange])

  const showToast = useCallback((msg: string) => {
    setToast(msg)
    window.setTimeout(() => setToast(''), 2400)
  }, [])

  const handleExportJson = () => {
    downloadTextFile(
      `lala-cal-lab-${new Date().toISOString().slice(0, 10)}.json`,
      exportIntakeJson(),
      'application/json;charset=utf-8',
    )
    showToast('已导出 JSON')
  }

  const handleExportCsv = () => {
    downloadTextFile(
      `lala-cal-lab-intake-${new Date().toISOString().slice(0, 10)}.csv`,
      exportIntakeCsv(),
      'text/csv;charset=utf-8',
    )
    showToast('已导出 CSV')
  }

  return (
    <section className="product-card log-card">
      <div className="log-disclaimer">
        数据仅保存在当前设备和浏览器中。清理缓存或更换设备后，记录可能丢失。
      </div>

      {toast && <p className="log-toast">{toast}</p>}

      <div className="log-tabs">
        <button
          type="button"
          className={`log-tab ${tab === 'intake' ? 'active' : ''}`}
          onClick={() => setTab('intake')}
        >
          饮食记录
        </button>
        <button
          type="button"
          className={`log-tab ${tab === 'favorites' ? 'active' : ''}`}
          onClick={() => setTab('favorites')}
        >
          常吃
        </button>
      </div>

      {tab === 'intake' ? (
        <>
          <div className="log-range">
            {(
              [
                ['today', '今天'],
                ['yesterday', '昨天'],
                ['week', '最近7天'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                className={`log-range-btn ${historyRange === key ? 'active' : ''}`}
                onClick={() => setHistoryRange(key)}
              >
                {label}
              </button>
            ))}
          </div>

          {summary.count > 0 ? (
            <div className="log-summary">
              <div className="log-summary-main">
                <span className="log-summary-kcal">{summary.totalKcal}</span>
                <span className="log-summary-unit">kcal 合计</span>
              </div>
              <p className="log-summary-macros">
                蛋白质 {summary.proteinG}g · 脂肪 {summary.fatG}g · 碳水{' '}
                {summary.carbsG}g · {summary.count} 条
              </p>
            </div>
          ) : (
            <p className="log-empty">该时段暂无摄入记录</p>
          )}

          {historyRange === 'week' && grouped ? (
            getDateRangeKeys('week').map((dateKey) => {
              const dayRecords = grouped.get(dateKey) ?? []
              if (dayRecords.length === 0) return null
              const daySummary = summarizeRecords(dayRecords)
              return (
                <div key={dateKey} className="log-day-group">
                  <h3 className="log-day-title">
                    {formatDateLabel(dateKey)} · {daySummary.totalKcal} kcal
                  </h3>
                  <ul className="log-list">
                    {dayRecords.map((record) => (
                      <LogListItem
                        key={record.id}
                        record={record}
                        onRemove={() => {
                          removeIntakeRecord(record.id)
                          setLocalRevision((v) => v + 1)
                          showToast('已删除记录')
                        }}
                      />
                    ))}
                  </ul>
                </div>
              )
            })
          ) : (
            <ul className="log-list">
              {filtered.map((record) => (
                <LogListItem
                  key={record.id}
                  record={record}
                  onRemove={() => {
                    removeIntakeRecord(record.id)
                    setLocalRevision((v) => v + 1)
                    showToast('已删除记录')
                  }}
                />
              ))}
            </ul>
          )}

          <div className="log-export">
            <button
              type="button"
              className="btn-log-secondary"
              onClick={handleExportJson}
            >
              导出 JSON
            </button>
            <button
              type="button"
              className="btn-log-secondary"
              onClick={handleExportCsv}
            >
              导出 CSV
            </button>
          </div>
        </>
      ) : (
        <>
          {favorites.length === 0 ? (
            <p className="log-empty">暂无常吃。分析完成后可收藏当前食物。</p>
          ) : (
            <ul className="favorite-list">
              {favorites.map((item) => (
                <li key={item.id} className="favorite-item">
                  <button
                    type="button"
                    className="favorite-select"
                    onClick={() => onSelectFavorite(item)}
                  >
                    <strong>{item.foodName}</strong>
                    <span>
                      {item.defaultWeightG != null && `${item.defaultWeightG}g`}
                      {item.dataSource ? ` · ${item.dataSource}` : ''}
                    </span>
                  </button>
                  <button
                    type="button"
                    className="favorite-remove"
                    aria-label={`取消收藏 ${item.foodName}`}
                    onClick={() => {
                      removeFavoriteFood(item.id)
                      setLocalRevision((v) => v + 1)
                      showToast('已取消收藏')
                    }}
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  )
}

function LogListItem({
  record,
  onRemove,
}: {
  record: IntakeRecord
  onRemove: () => void
}) {
  return (
    <li className="log-item">
      <div className="log-item-main">
        <strong>{record.foodName}</strong>
        <span>
          {record.weightG}g · {record.totalKcal} kcal
        </span>
        <span className="log-item-meta">
          {formatRecordTime(record.recordedAt)} · 蛋白质 {record.proteinG}g ·
          脂肪 {record.fatG}g · 碳水 {record.carbsG}g
        </span>
        <span className="log-item-source">{record.dataSource}</span>
      </div>
      <button
        type="button"
        className="log-item-remove"
        aria-label={`删除 ${record.foodName}`}
        onClick={onRemove}
      >
        ×
      </button>
    </li>
  )
}

export function useLocalFoodLogActions() {
  const [intakeVersion, setIntakeVersion] = useState(0)
  const [favoriteVersion, setFavoriteVersion] = useState(0)
  const [actionToast, setActionToast] = useState('')

  const addTodayIntake = (
    result: QuickCalculationResult,
    weightInputType: WeightInputType,
  ) => {
    addIntakeRecord(createIntakeFromResult(result, weightInputType))
    setIntakeVersion((v) => v + 1)
    setActionToast('已添加到今日摄入')
    window.setTimeout(() => setActionToast(''), 2400)
  }

  const addFavorite = (
    result: QuickCalculationResult,
    weightInputType: WeightInputType,
  ) => {
    addFavoriteFromResult(result, weightInputType)
    setFavoriteVersion((v) => v + 1)
    setActionToast('已收藏为常吃')
    window.setTimeout(() => setActionToast(''), 2400)
  }

  return {
    intakeVersion,
    favoriteVersion,
    actionToast,
    addTodayIntake,
    addFavorite,
  }
}
