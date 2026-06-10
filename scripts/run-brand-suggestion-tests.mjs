import { runBrandSuggestionTests } from '../src/brandFoodSuggestions.ts'
import { getFoodSuggestionsResult } from '../src/getFoodSuggestions.ts'

const ok = runBrandSuggestionTests()
const r = getFoodSuggestionsResult('美式咖啡')
console.log(
  '美式咖啡 sample:',
  r.items.slice(0, 8).map((i) => i.displayName).join(' | '),
)
process.exit(ok ? 0 : 1)
