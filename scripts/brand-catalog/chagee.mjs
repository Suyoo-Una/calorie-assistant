import { cupSkus, rows } from './helpers.mjs'

const BRAND = '霸王茶姬'

const MED = [
  ['(中杯)', 500, 0, 0, 0, 0, 0],
  ['(大杯)', 700, 0, 0, 0, 0, 0],
]
const MILK_TEA = [
  ['(中杯)', 500, 180, 2, 5, 28, 22],
  ['(大杯)', 700, 252, 3, 7, 39, 31],
]

export function chageeSkus() {
  const drinks = [
    ['伯牙绝弦', MILK_TEA, ['霸王茶姬伯牙绝弦', '伯牙绝弦']],
    ['桂馥兰香', MILK_TEA, []],
    ['花田乌龙', MILK_TEA, []],
    ['万里木兰', MILK_TEA, []],
    ['寻香山茶', MILK_TEA, []],
    ['青青糯山', MILK_TEA, []],
    ['白雾红尘', MILK_TEA, []],
    ['去云南玫瑰普洱', MILK_TEA, []],
    ['醒时春山', MILK_TEA, []],
    ['醒时春山(轻乳)', [
      ['(中杯)', 500, 140, 2, 4, 20, 14],
      ['(大杯)', 700, 196, 3, 6, 28, 20],
    ], []],
    ['山野栀子', MILK_TEA, []],
    ['栀子绿茶', MILK_TEA, []],
    ['栀晓', MILK_TEA, []],
    ['春和', MILK_TEA, []],
    ['夏梦', MILK_TEA, []],
    ['秋韵', MILK_TEA, []],
    ['冬藏', MILK_TEA, []],
    ['茉莉雪芽', MILK_TEA, []],
    ['茉莉绿', MILK_TEA, []],
    ['乌龙戏珠', MILK_TEA, []],
    ['红韵', MILK_TEA, []],
    ['红袍', MILK_TEA, []],
    ['大红袍', MILK_TEA, []],
    ['铁观音', MILK_TEA, []],
    ['金观音', MILK_TEA, []],
    ['金骏眉', MILK_TEA, []],
    ['正山小种', MILK_TEA, []],
    ['滇红', MILK_TEA, []],
    ['滇红(轻乳)', [
      ['(中杯)', 500, 135, 2, 4, 18, 12],
      ['(大杯)', 700, 189, 3, 6, 25, 17],
    ], []],
    ['玫瑰', MILK_TEA, []],
    ['玫瑰(轻乳)', [
      ['(中杯)', 500, 130, 2, 3, 18, 12],
      ['(大杯)', 700, 182, 3, 4, 25, 17],
    ], []],
    ['桂花', MILK_TEA, []],
    ['桂花(轻乳)', [
      ['(中杯)', 500, 128, 2, 3, 17, 11],
      ['(大杯)', 700, 179, 3, 4, 24, 15],
    ], []],
    ['蜜桃', MILK_TEA, []],
    ['荔枝', MILK_TEA, []],
    ['杨梅', MILK_TEA, []],
    ['葡萄', MILK_TEA, []],
    ['草莓', MILK_TEA, []],
    ['芒果', MILK_TEA, []],
    ['西柚', MILK_TEA, []],
    ['柠檬', MILK_TEA, []],
    ['橙子', MILK_TEA, []],
    ['纯茶(茉莉)', MED, []],
    ['纯茶(乌龙)', MED, []],
    ['纯茶(红茶)', MED, []],
    ['纯茶(绿茶)', MED, []],
  ]

  const out = []
  for (const [base, sizes, aliases] of drinks) {
    out.push(...cupSkus(BRAND, base, '奶茶', sizes, aliases))
  }
  return out
}
