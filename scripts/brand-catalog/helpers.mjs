/** @typedef {import('../../src/data/foodDatabaseTypes.ts').BrandFoodRecord} BrandFoodRecord */

export function round(n, digits = 1) {
  const f = 10 ** digits
  return Math.round(n * f) / f
}

/**
 * 官网单份/单杯营养 → 每 100g 或 100ml
 * @param {string} name
 * @param {string} brand
 * @param {string} category
 * @param {number} weight g 或 ml
 * @param {number} kcal 单份热量
 * @param {number} protein
 * @param {number} fat
 * @param {number} carb
 * @param {number|undefined} sugar
 * @param {string[]} [aliases]
 * @param {string} [notes]
 */
export function sku(
  name,
  brand,
  category,
  weight,
  kcal,
  protein,
  fat,
  carb,
  sugar,
  aliases = [],
  notes,
) {
  if (weight <= 0) throw new Error(`invalid weight for ${name}`)
  const scale = 100 / weight
  return {
    name,
    brand,
    category,
    defaultWeight: weight,
    kcal: round(kcal * scale),
    protein: round(protein * scale),
    fat: round(fat * scale),
    carb: round(carb * scale),
    ...(sugar != null ? { sugar: round(sugar * scale) } : {}),
    ...(aliases.length ? { aliases } : {}),
    dataSource: `${brand}官网营养信息`,
    ...(notes ? { notes } : {}),
    tags: [category],
  }
}

/**
 * @param {string} brand
 * @param {Array<[string, string, number, number, number, number, number, number?, string[]?]>} items
 */
export function rows(brand, items) {
  return items.map(
    ([name, cat, w, kcal, p, f, c, sugar, aliases]) =>
      sku(name, brand, cat, w, kcal, p, f, c, sugar ?? undefined, aliases ?? []),
  )
}

/**
 * 杯型变体（咖啡/奶茶链常用）
 * @param {string} brand
 * @param {string} baseName
 * @param {string} category
 * @param {Array<[string, number, number, number, number, number, number?]>} sizes [后缀, ml, kcal, p, f, c, sugar?]
 * @param {string[]} [aliasesBase]
 */
export function cupSkus(brand, baseName, category, sizes, aliasesBase = []) {
  return sizes.map(([suffix, ml, kcal, p, f, c, sugar]) => {
    const name = suffix ? `${baseName}${suffix}` : baseName
    const aliases = [
      ...aliasesBase,
      `${brand}${name}`,
      suffix ? `${baseName}(${suffix.replace(/^[（(]/, '').replace(/[）)]$/, '')})` : baseName,
    ].filter((v, i, a) => a.indexOf(v) === i)
    return sku(name, brand, category, ml, kcal, p, f, c, sugar ?? undefined, aliases)
  })
}
