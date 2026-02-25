export type Gender = 'female' | 'male'

export interface Question {
  id: number
  question: string
  category: string
  options: {
    label: string
    value: string
    scores: Record<string, number>
  }[]
}

export const seasonTypes = {
  brightSpring: '明亮春季型',
  warmSpring: '暖调春季型',
  lightSpring: '浅淡春季型',
  lightSummer: '浅淡夏季型',
  coolSummer: '冷调夏季型',
  softSummer: '柔和夏季型',
  softAutumn: '柔和秋季型',
  warmAutumn: '暖调秋季型',
  deepAutumn: '浓郁秋季型',
  deepWinter: '浓郁冬季型',
  coolWinter: '冷调冬季型',
  brightWinter: '明亮冬季型',
} as const

export type SeasonType = keyof typeof seasonTypes

export interface ColorSwatch {
  name: string
  hex: string
}

export interface SeasonResult {
  type: SeasonType
  label: string
  season: string
  seasonEn: string
  subtitle: string
  description: string
  keywords: string[]
  bestColors: ColorSwatch[]
  avoidColors: ColorSwatch[]
  neutralColors: ColorSwatch[]
  metalColor: string
  outfitTipsFemale: string[]
  outfitTipsMale: string[]
  accessoryFemale: string[]
  accessoryMale: string[]
  hairstyleFemale: string[]
  hairstyleMale: string[]
  foundationShades: string[]
  blushColors: string[]
  lipColors: string[]
  contactLens: string[]
  eyeshadow: string[]
  celebsFemale: string[]
  celebsMale: string[]
}

// ============ 15 QUESTIONS ============

export const questions: Question[] = [
  {
    id: 1,
    question: '在自然光下，你的肤色底调最接近以下哪种？',
    category: '肤色底调',
    options: [
      {
        label: '暖黄调：肤色偏黄，整体温暖有光泽',
        value: 'warm-yellow',
        scores: { warmSpring: 3, brightSpring: 2, warmAutumn: 3, softAutumn: 2, deepAutumn: 2 },
      },
      {
        label: '冷粉调：肤色偏粉白，给人清冷感',
        value: 'cool-pink',
        scores: { coolSummer: 3, lightSummer: 2, coolWinter: 3, deepWinter: 2, brightWinter: 2 },
      },
      {
        label: '中性调：不明显偏黄也不偏粉',
        value: 'neutral',
        scores: { softSummer: 3, softAutumn: 2, lightSpring: 2, lightSummer: 2 },
      },
      {
        label: '橄榄调：肤色带微微绿调或灰调',
        value: 'olive',
        scores: { softAutumn: 3, deepAutumn: 2, softSummer: 2, warmAutumn: 1 },
      },
    ],
  },
  {
    id: 2,
    question: '手腕内侧的血管颜色最接近？',
    category: '血管颜色',
    options: [
      {
        label: '偏绿色',
        value: 'green',
        scores: { warmSpring: 3, brightSpring: 2, warmAutumn: 3, deepAutumn: 2, lightSpring: 1 },
      },
      {
        label: '偏蓝色或紫色',
        value: 'blue',
        scores: { coolSummer: 3, coolWinter: 3, deepWinter: 2, brightWinter: 2, lightSummer: 1 },
      },
      {
        label: '蓝绿色混合，看不太出来',
        value: 'mixed',
        scores: { softSummer: 2, softAutumn: 2, lightSpring: 2, lightSummer: 2 },
      },
      {
        label: '血管颜色很淡，不太明显',
        value: 'unclear',
        scores: { lightSpring: 2, lightSummer: 2, softSummer: 1, softAutumn: 1 },
      },
    ],
  },
  {
    id: 3,
    question: '你的自然发色（未染色时）最接近？',
    category: '发色',
    options: [
      {
        label: '乌黑发亮的纯黑色',
        value: 'jet-black',
        scores: { deepWinter: 3, coolWinter: 3, brightWinter: 2, deepAutumn: 1 },
      },
      {
        label: '深棕色或暗褐色',
        value: 'dark-brown',
        scores: { deepAutumn: 3, warmAutumn: 2, softAutumn: 2, coolSummer: 1, softSummer: 1 },
      },
      {
        label: '棕色，阳光下有暖色光泽',
        value: 'warm-brown',
        scores: { warmSpring: 3, warmAutumn: 2, brightSpring: 2, softAutumn: 1 },
      },
      {
        label: '浅棕色或偏灰的柔和色',
        value: 'light-brown',
        scores: { lightSpring: 3, lightSummer: 3, softSummer: 2, softAutumn: 1 },
      },
    ],
  },
  {
    id: 4,
    question: '你的瞳孔颜色最接近哪种？',
    category: '瞳孔颜色',
    options: [
      {
        label: '深棕色或黑色，颜色深邃均匀',
        value: 'dark',
        scores: { deepWinter: 3, deepAutumn: 3, coolWinter: 2, warmAutumn: 1 },
      },
      {
        label: '棕色带暖色光感，像琥珀或蜂蜜色',
        value: 'warm-brown',
        scores: { warmSpring: 3, warmAutumn: 3, brightSpring: 2, softAutumn: 1 },
      },
      {
        label: '浅棕或灰绿色，颜色偏浅',
        value: 'light',
        scores: { lightSpring: 3, lightSummer: 3, softSummer: 2, softAutumn: 1 },
      },
      {
        label: '深棕中带冷调，黑白分明',
        value: 'cool-contrast',
        scores: { coolSummer: 3, brightWinter: 3, coolWinter: 2, deepWinter: 1 },
      },
    ],
  },
  {
    id: 5,
    question: '你穿纯白色衣服时看起来如何？',
    category: '白色测试',
    options: [
      {
        label: '非常衬肤色，显得精神明亮',
        value: 'great',
        scores: { coolWinter: 3, brightWinter: 3, brightSpring: 2, deepWinter: 1 },
      },
      {
        label: '还行，但奶油白/象牙白更衬我',
        value: 'cream-better',
        scores: { warmSpring: 3, lightSpring: 2, warmAutumn: 2, softAutumn: 1 },
      },
      {
        label: '有点刺眼或不太协调',
        value: 'too-harsh',
        scores: { softSummer: 3, softAutumn: 3, lightSummer: 2, coolSummer: 1 },
      },
      {
        label: '显得苍白没精神',
        value: 'washed-out',
        scores: { deepAutumn: 3, warmAutumn: 2, deepWinter: 2, softAutumn: 1 },
      },
    ],
  },
  {
    id: 6,
    question: '以下哪种颜色穿在你身上最被夸赞？',
    category: '最佳颜色',
    options: [
      {
        label: '珊瑚色、蜜桃色、明亮暖色',
        value: 'coral',
        scores: { brightSpring: 3, warmSpring: 3, lightSpring: 1, warmAutumn: 1 },
      },
      {
        label: '蓝灰色、薰衣草、柔和冷色',
        value: 'blue-grey',
        scores: { coolSummer: 3, softSummer: 3, lightSummer: 2, coolWinter: 1 },
      },
      {
        label: '驼色、深棕、酒红等大地色',
        value: 'earth-tone',
        scores: { warmAutumn: 3, deepAutumn: 3, softAutumn: 2, deepWinter: 1 },
      },
      {
        label: '宝蓝、正红、翡翠绿等宝石色',
        value: 'jewel',
        scores: { coolWinter: 3, brightWinter: 3, deepWinter: 2, brightSpring: 1 },
      },
    ],
  },
  {
    id: 7,
    question: '你的嘴唇自然色最接近？',
    category: '唇色',
    options: [
      {
        label: '偏珊瑚或桃色，带暖调',
        value: 'warm-coral',
        scores: { warmSpring: 3, brightSpring: 2, lightSpring: 2, warmAutumn: 1 },
      },
      {
        label: '偏玫瑰或粉色，带冷调',
        value: 'cool-rose',
        scores: { coolSummer: 3, lightSummer: 2, coolWinter: 2, softSummer: 1 },
      },
      {
        label: '偏裸色或肉色，颜色淡',
        value: 'nude',
        scores: { softAutumn: 3, softSummer: 2, lightSpring: 2, lightSummer: 1 },
      },
      {
        label: '偏深红或暗色，颜色浓',
        value: 'deep-red',
        scores: { deepWinter: 3, deepAutumn: 2, brightWinter: 2, coolWinter: 1 },
      },
    ],
  },
  {
    id: 8,
    question: '哪种金属色饰品最衬你？',
    category: '饰品测试',
    options: [
      {
        label: '金色 — 让肤色更暖更亮',
        value: 'gold',
        scores: { warmSpring: 3, warmAutumn: 3, brightSpring: 2, deepAutumn: 2, softAutumn: 1 },
      },
      {
        label: '银色 — 让我看起来更清爽',
        value: 'silver',
        scores: { coolSummer: 3, coolWinter: 3, brightWinter: 2, lightSummer: 2, deepWinter: 1 },
      },
      {
        label: '玫瑰金 — 两者之间刚刚好',
        value: 'rose-gold',
        scores: { softSummer: 3, lightSpring: 2, softAutumn: 2, lightSummer: 2 },
      },
      {
        label: '都还可以，差别不大',
        value: 'both',
        scores: { softSummer: 1, softAutumn: 1, lightSpring: 1, lightSummer: 1 },
      },
    ],
  },
  {
    id: 9,
    question: '你晒太阳后皮肤通常的反应？',
    category: '日晒反应',
    options: [
      {
        label: '很容易晒黑，不容易恢复',
        value: 'tan-easy',
        scores: { deepAutumn: 3, warmAutumn: 3, deepWinter: 2, softAutumn: 1 },
      },
      {
        label: '先晒红再微微变深，慢慢恢复',
        value: 'burn-then-tan',
        scores: { warmSpring: 2, brightSpring: 2, lightSpring: 2, softAutumn: 1 },
      },
      {
        label: '容易晒红但不太会晒黑',
        value: 'burn-no-tan',
        scores: { coolSummer: 3, lightSummer: 3, coolWinter: 2, softSummer: 1 },
      },
      {
        label: '基本没什么变化',
        value: 'no-change',
        scores: { brightWinter: 3, coolWinter: 2, softSummer: 2, deepWinter: 1 },
      },
    ],
  },
  {
    id: 10,
    question: '哪种风格穿搭你觉得最适合自己？',
    category: '风格偏好',
    options: [
      {
        label: '明亮清新：鲜艳的颜色、活泼搭配',
        value: 'bright-fresh',
        scores: { brightSpring: 3, brightWinter: 3, warmSpring: 2, lightSpring: 1 },
      },
      {
        label: '柔和优雅：低饱和度、温柔和谐',
        value: 'soft-elegant',
        scores: { softSummer: 3, softAutumn: 3, lightSummer: 2, lightSpring: 2 },
      },
      {
        label: '浓郁质感：深色系、沉稳大气',
        value: 'deep-rich',
        scores: { deepAutumn: 3, deepWinter: 3, warmAutumn: 2, coolWinter: 1 },
      },
      {
        label: '清冷知性：冷色调、简约干练',
        value: 'cool-chic',
        scores: { coolSummer: 3, coolWinter: 3, lightSummer: 1, brightWinter: 1 },
      },
    ],
  },
  {
    id: 11,
    question: '以下哪种色系的腮红/修容更衬你的脸色？',
    category: '彩妆测试',
    options: [
      {
        label: '蜜桃色、珊瑚色腮红',
        value: 'peach',
        scores: { warmSpring: 3, brightSpring: 2, lightSpring: 2, warmAutumn: 1 },
      },
      {
        label: '玫瑰色、浅粉色腮红',
        value: 'rose',
        scores: { coolSummer: 3, lightSummer: 3, coolWinter: 1, softSummer: 1 },
      },
      {
        label: '棕调、土色修容更自然',
        value: 'brown',
        scores: { warmAutumn: 3, deepAutumn: 3, softAutumn: 2, deepWinter: 1 },
      },
      {
        label: '莓果色、紫调腮红',
        value: 'berry',
        scores: { deepWinter: 3, brightWinter: 2, coolWinter: 2, coolSummer: 1 },
      },
    ],
  },
  {
    id: 12,
    question: '你觉得自己整体的「色彩对比度」如何？（发色、肤色、瞳孔色之间的反差）',
    category: '对比度',
    options: [
      {
        label: '高对比：发色很深，肤色较浅，反差明显',
        value: 'high',
        scores: { brightWinter: 3, deepWinter: 3, coolWinter: 2, brightSpring: 1 },
      },
      {
        label: '中等对比：有一定反差但不极端',
        value: 'medium',
        scores: { coolSummer: 2, warmSpring: 2, warmAutumn: 2, deepAutumn: 2, lightSummer: 1 },
      },
      {
        label: '低对比：发色、肤色、瞳孔色都比较接近',
        value: 'low',
        scores: { softSummer: 3, softAutumn: 3, lightSpring: 2, lightSummer: 2 },
      },
      {
        label: '偏浅整体：发色、肤色都比较浅',
        value: 'light-overall',
        scores: { lightSpring: 3, lightSummer: 3, softSummer: 1, brightSpring: 1 },
      },
    ],
  },
  {
    id: 13,
    question: '你觉得自己的整体气质更偏向？',
    category: '气质感知',
    options: [
      {
        label: '清新活泼，给人阳光明朗的感觉',
        value: 'fresh',
        scores: { brightSpring: 3, lightSpring: 2, warmSpring: 2, brightWinter: 1 },
      },
      {
        label: '温柔静谧，给人文艺知性的感觉',
        value: 'gentle',
        scores: { softSummer: 3, lightSummer: 2, softAutumn: 2, coolSummer: 1 },
      },
      {
        label: '成熟稳重，给人大气沉稳的感觉',
        value: 'mature',
        scores: { deepAutumn: 3, warmAutumn: 2, deepWinter: 2, softAutumn: 1 },
      },
      {
        label: '清冷高级，给人距离感与高级感',
        value: 'cool',
        scores: { coolWinter: 3, brightWinter: 2, coolSummer: 2, deepWinter: 1 },
      },
    ],
  },
  {
    id: 14,
    question: '黑色穿在你身上的效果如何？',
    category: '黑色测试',
    options: [
      {
        label: '非常好看，显得人很精神',
        value: 'great',
        scores: { deepWinter: 3, coolWinter: 3, brightWinter: 2, deepAutumn: 1 },
      },
      {
        label: '还行，但不是我最出彩的颜色',
        value: 'ok',
        scores: { coolSummer: 2, warmAutumn: 2, brightSpring: 1, softAutumn: 1 },
      },
      {
        label: '显老气或显得脸色暗沉',
        value: 'ages-me',
        scores: { lightSpring: 3, lightSummer: 3, softSummer: 2, warmSpring: 1 },
      },
      {
        label: '太沉重了，有点压人',
        value: 'heavy',
        scores: { softSummer: 3, softAutumn: 2, lightSpring: 2, lightSummer: 1 },
      },
    ],
  },
  {
    id: 15,
    question: '你穿大地色/卡其色系时看起来如何？',
    category: '暖色测试',
    options: [
      {
        label: '非常自然和谐，像天生适合',
        value: 'perfect',
        scores: { warmAutumn: 3, softAutumn: 3, deepAutumn: 2, warmSpring: 1 },
      },
      {
        label: '还不错，但需要搭配其他颜色提亮',
        value: 'needs-accent',
        scores: { warmSpring: 2, softSummer: 2, lightSpring: 1, brightSpring: 1 },
      },
      {
        label: '显得我肤色暗沉或蜡黄',
        value: 'looks-dull',
        scores: { coolSummer: 3, coolWinter: 3, lightSummer: 2, brightWinter: 1 },
      },
      {
        label: '穿浅卡其可以，深色大地色不行',
        value: 'light-only',
        scores: { lightSpring: 2, lightSummer: 2, softSummer: 2, softAutumn: 1 },
      },
    ],
  },
]

// ============ CALCULATION (supports mixed type) ============

export interface QuizResult {
  primary: SeasonType
  secondary: SeasonType | null
  primaryScore: number
  secondaryScore: number
  isMixed: boolean
  mixLabel: string
}

export function calculateResult(answers: Record<number, string>): QuizResult {
  const scores: Record<string, number> = {}
  Object.keys(seasonTypes).forEach((key) => { scores[key] = 0 })

  questions.forEach((question) => {
    const selectedValue = answers[question.id]
    if (selectedValue) {
      const selectedOption = question.options.find((opt) => opt.value === selectedValue)
      if (selectedOption) {
        Object.entries(selectedOption.scores).forEach(([season, score]) => {
          scores[season] = (scores[season] || 0) + score
        })
      }
    }
  })

  const sorted = Object.entries(scores).sort(([, a], [, b]) => b - a)
  const primary = sorted[0][0] as SeasonType
  const primaryScore = sorted[0][1]
  const secondary = sorted[1][0] as SeasonType
  const secondaryScore = sorted[1][1]

  // If second score is within 85% of primary, consider it a mixed type
  const threshold = 0.85
  const isMixed = secondaryScore >= primaryScore * threshold && primaryScore > 0

  const mixLabel = isMixed
    ? `${seasonTypes[primary]}偏${seasonTypes[secondary]}`
    : seasonTypes[primary]

  return {
    primary,
    secondary: isMixed ? secondary : null,
    primaryScore,
    secondaryScore,
    isMixed,
    mixLabel,
  }
}

// ============ EXPANDED SEASON RESULTS ============

export const seasonResults: Record<SeasonType, SeasonResult> = {
  brightSpring: {
    type: 'brightSpring',
    label: '明亮春季型',
    season: '春',
    seasonEn: 'Bright Spring',
    subtitle: '鲜艳 / 明亮 / 温暖',
    description: '你属于明亮春季型，是一个充满活力与朝气的色彩人格。你的肤色通透有光泽感，眼神明亮有神采，整体给人清新明朗的第一印象。最适合你的是那些鲜艳而明亮的暖色调，它们能完美衬托出你天生的明亮气质，让你看起来更加容光焕发。',
    keywords: ['明亮', '鲜艳', '活力', '清新'],
    bestColors: [
      { name: '珊瑚红', hex: '#FF6F61' }, { name: '明橘色', hex: '#FF8C42' },
      { name: '翠绿色', hex: '#2ECC71' }, { name: '湖蓝色', hex: '#3498DB' },
      { name: '亮黄色', hex: '#F1C40F' }, { name: '蜜桃粉', hex: '#FFAB91' },
      { name: '青草绿', hex: '#66BB6A' }, { name: '天空蓝', hex: '#42A5F5' },
      { name: '鲑鱼粉', hex: '#FA8072' }, { name: '金盏花黄', hex: '#FFB74D' },
      { name: '薄荷绿', hex: '#4DB6AC' }, { name: '热带橘', hex: '#FF7043' },
    ],
    avoidColors: [
      { name: '暗灰褐', hex: '#6D6058' }, { name: '深棕色', hex: '#4E342E' },
      { name: '暗紫色', hex: '#4A235A' }, { name: '黑色', hex: '#212121' },
      { name: '藏蓝色', hex: '#1A237E' }, { name: '暗酒红', hex: '#4A0E0E' },
    ],
    neutralColors: [
      { name: '象牙白', hex: '#FFFFF0' }, { name: '暖米色', hex: '#F5E6D3' },
      { name: '浅驼色', hex: '#D4B896' }, { name: '暖灰色', hex: '#B0A89A' },
    ],
    metalColor: '明亮金色',
    outfitTipsFemale: [
      '选择高饱和度明亮色彩的连衣裙或上衣，如珊瑚色A字裙、蜜桃粉衬衫',
      '可以大胆尝试撞色搭配，如湖蓝+亮橘色的组合',
      '白色系选择暖白/奶油白比纯白更衬你',
      '碎花裙选择暖色调明亮花型，避免深色碎花',
      '春夏推荐轻盈的雪纺、真丝面料，提升透亮感',
    ],
    outfitTipsMale: [
      '选择珊瑚色、天蓝色或薄荷绿的Polo衫非常出彩',
      '西装可以选奶油白或浅驼色，搭配明亮色领带',
      '日常可以尝试明亮色系的T恤搭配浅色牛仔裤',
      '避免全身深色系穿搭，会压制你的明亮气质',
      '运动风可以选择鲜艳的运动鞋来提亮整体造型',
    ],
    accessoryFemale: ['金色项链和手链', '珊瑚色或蜜桃色围巾', '亮色系手包或编织包', '琥珀色或透明框太阳镜'],
    accessoryMale: ['金色手表', '浅驼色皮带', '亮色系袜子做点缀', '暖色调棒球帽'],
    hairstyleFemale: ['蜂蜜棕或焦糖色染发', '温暖的浅栗色挑染', '自然卷发带出光泽感', '编发或半扎发展现活力'],
    hairstyleMale: ['自然棕色或浅棕色', '纹理感短发显精神', '蓬松微卷增加活力', '避免过深的黑色染发'],
    foundationShades: [
      'MAC NC15-NC25（暖调浅色系）',
      'Armani 权力粉底 #3-#4.5',
      'Nars 自然奇迹 Deauville / Barcelona',
      'YSL 超模粉底 B20-B30',
    ],
    blushColors: [
      'Nars Orgasm 蜜桃金色（大牌经典）',
      'Canmake 花瓣腮红 #07 蜜桃色（日牌平价）',
      'CLIO 珊瑚蜜桃腮红 #04（韩牌）',
      '橘朵 腮红 #06 蜜桃甜心（国牌平价）',
      '花西子 并蒂同心花瓣腮红 蜜桃色（国牌）',
      'Dior 腮红 #601 Hologram（大牌）',
    ],
    lipColors: [
      'YSL 小金条 #12 珊瑚橘（大牌经典）',
      'Dior 720 Icone 珊瑚色（大牌）',
      'Rom&nd Juicy Lasting Tint #05 干枫橘（韩牌）',
      'INTO YOU 唇泥 EM03 蜜桃棕（国牌小红书爆款）',
      '酵色 琥珀唇釉 S09 珊瑚蜜（国牌）',
      'Peripera 墨水唇釉 #02 珊瑚色（韩牌平价）',
      'SUQQU 晶采唇膏 #03 暖珊瑚（日牌高端）',
      'MAC Chili 暖调红棕（大牌经典）',
    ],
    contactLens: [
      'Olens Secriss 蜂蜜棕（韩牌热门）',
      'i-DOL Canna Roze 奶茶棕（韩牌）',
      'Moody 小奶猫棕色系（国牌小红书爆款）',
      'CoFANCY 可糖 琥珀棕（国牌）',
      '避免灰色或冰蓝色美瞳',
    ],
    eyeshadow: [
      '3CE Overtake 暖色系9色盘（韩牌经典）',
      'Dasique #07 Milk Latte 蜜桃奶茶盘（韩牌小红书热门）',
      'SUQQU 晶采眼影 #04 橘棕盘（日牌高端）',
      '橘朵 七色眼影盘 焦糖蜜桃盘（国牌平价）',
      '完美日记 小细跟眼影 蜜桃盘（国牌）',
      'Charlotte Tilbury Pillow Talk 四色盘（大牌）',
      'Lunasol 日月晶采眼影 #EX13 暖橘盘（日牌）',
    ],
    celebsFemale: ['IVE 安宥真', 'TWICE 娜琏', '赵露思', 'BLACKPINK Rose', '虞书欣'],
    celebsMale: ['BTS 田柾国', 'SEVENTEEN 金珉奎', '龚俊', 'NCT 李马克', '王一博'],
  },

  warmSpring: {
    type: 'warmSpring',
    label: '暖调春季型',
    season: '春',
    seasonEn: 'Warm Spring',
    subtitle: '温暖 / 自然 / 柔和',
    description: '你属于暖调春季型，拥有温暖柔和的天然气质。你的肤色带有自然的暖黄光泽，给人温馨亲切的感觉。最适合你的色彩是中等饱和度的暖色调，它们能让你的肤色看起来更加健康通透，展现出你自然不造作的独特魅力。',
    keywords: ['温暖', '自然', '亲切', '柔和'],
    bestColors: [
      { name: '暖橘色', hex: '#E67E22' }, { name: '焦糖色', hex: '#D4A574' },
      { name: '暖绿色', hex: '#8BC34A' }, { name: '金色', hex: '#DAA520' },
      { name: '蜜桃色', hex: '#FFDAB9' }, { name: '番茄红', hex: '#E74C3C' },
      { name: '南瓜色', hex: '#D2691E' }, { name: '橄榄绿', hex: '#9CCC65' },
      { name: '蜂蜜黄', hex: '#F0B429' }, { name: '珊瑚粉', hex: '#F08080' },
      { name: '暖灰绿', hex: '#8FBC8F' }, { name: '肉桂色', hex: '#D2B48C' },
    ],
    avoidColors: [
      { name: '冷灰色', hex: '#78909C' }, { name: '纯黑色', hex: '#212121' },
      { name: '冰蓝色', hex: '#B3E5FC' }, { name: '冷紫色', hex: '#7B1FA2' },
      { name: '霜白色', hex: '#F5F5F5' }, { name: '品红色', hex: '#E91E63' },
    ],
    neutralColors: [
      { name: '奶油白', hex: '#FFF8E7' }, { name: '燕麦色', hex: '#E8D5B7' },
      { name: '暖驼色', hex: '#C4A77D' }, { name: '浅卡其', hex: '#D4C5A9' },
    ],
    metalColor: '哑光金色 / 铜色',
    outfitTipsFemale: [
      '大地色系连衣裙或针织衫是你的安全色，焦糖色尤其出彩',
      '棉麻、针织等有温度感的面料最适合你的气质',
      '秋冬可以多穿驼色大衣、焦糖色毛衣',
      '碎花选暖色调的田园风格，森系穿搭也很适合',
      '叠穿搭配同色系深浅变化，层次感很美',
    ],
    outfitTipsMale: [
      '焦糖色或暖棕色的夹克/外套非常适合',
      '卡其色休闲裤搭配暖色调上衣很和谐',
      '橄榄绿工装风格也很贴合气质',
      '领带/围巾选暖橘色或金色系',
      '避免全身冷色调穿搭',
    ],
    accessoryFemale: ['哑光金色饰品', '琥珀或木质手链', '驼色或棕色皮包', '龟甲纹太阳镜'],
    accessoryMale: ['金铜色手表', '棕色皮革手环', '暖色系围巾', '卡其色帆布包'],
    hairstyleFemale: ['焦糖棕色染发', '蜂蜜色挑染', '棕色自然大卷', '低马尾配暖色发饰'],
    hairstyleMale: ['深棕色或栗棕色', '自然纹理侧分', '微卷蓬松感', '不建议纯黑或灰色'],
    foundationShades: [
      'MAC NC20-NC30（暖调自然色）',
      'Armani 权力粉底 #5-#6',
      'Nars 自然奇迹 Syracuse / Santa Fe',
      'Lancome 持妆粉底 BO-02/03',
    ],
    blushColors: [
      'MAC Warm Soul 暖调棕粉（大牌经典）',
      'Canmake 花瓣腮红 #05 甜杏色（日牌平价）',
      'AMUSE 软糯腮红膏 #04 暖杏色（韩牌）',
      '橘朵 腮红 #15 焦糖杏（国牌平价）',
      '彩棠 三色修容腮红盘 暖棕色（国牌）',
      'Milani Luminoso 暖蜜桃光泽（平价大牌）',
    ],
    lipColors: [
      'Charlotte Tilbury Pillow Talk 暖裸粉（大牌经典）',
      'YSL 小金条 #13 暖橘色（大牌）',
      'Rom&nd Juicy Lasting Tint #06 Figfig 暖无花果色（韩牌）',
      'INTO YOU 唇泥 EM01 土豆泥裸棕（国牌小红书爆款）',
      '酵色 琥珀唇釉 S11 焦糖奶茶（国牌）',
      'KATE 唇膏 #05 焦糖棕红（日牌平价）',
      '毛戈平 柔雾唇膏 #L203 暖调红棕（国牌高端）',
      'Dior 614 Jungle 暖调棕红（大牌）',
    ],
    contactLens: [
      'Olens Glowy 棕色系列（韩牌热门）',
      'Moody 少女棕 自然大直径（国牌小红书爆款）',
      'CoFANCY 可糖 栗棕色日抛（国牌）',
      'LILMOON 蜂蜜棕月抛（日牌）',
      '避免蓝色或灰色系美瞳',
    ],
    eyeshadow: [
      '3CE Smooth Like Butter 暖棕盘（韩牌经典）',
      'Dasique #03 Nude Potion 奶茶盘（韩牌小红书热门）',
      'Lunasol 日月晶采眼影 #02 经典四色（日牌高端）',
      '橘朵 七色眼影盘 焦糖可可盘（国牌平价）',
      '完美日记 动物盘 小鹿盘 暖棕色（国牌）',
      'Charlotte Tilbury Pillow Talk 四色盘（大牌）',
      'Tom Ford Cocoa Mirage 四色盘（大牌高端）',
    ],
    celebsFemale: ['TWICE 定延', 'aespa Karina', '杨幂', '宋祖儿', 'IVE 张元英'],
    celebsMale: ['EXO 朴灿烈', 'Stray Kids 黄铉辰', '肖战', 'TXT 崔秀彬', '邓伦'],
  },

  lightSpring: {
    type: 'lightSpring',
    label: '浅淡春季型',
    season: '春',
    seasonEn: 'Light Spring',
    subtitle: '轻盈 / 清新 / 淡雅',
    description: '你属于浅淡春季型，拥有清新脱俗的独特气质。你的整体色彩感觉都比较浅淡——肤色较浅且通透，发色和瞳色也偏浅。自带一种轻盈柔美的光感，像初春的暖阳一样明亮而温柔。最适合你的是那些浅淡而带有暖调的柔和粉彩色系。',
    keywords: ['轻盈', '淡雅', '清新', '柔美'],
    bestColors: [
      { name: '浅粉色', hex: '#FFB6C1' }, { name: '淡杏色', hex: '#FFDEAD' },
      { name: '薄荷绿', hex: '#98FB98' }, { name: '淡蓝色', hex: '#87CEEB' },
      { name: '奶油白', hex: '#FFFDD0' }, { name: '浅鹅黄', hex: '#FFF8DC' },
      { name: '嫩绿色', hex: '#C5E1A5' }, { name: '浅丁香', hex: '#E1BEE7' },
      { name: '蜜桃粉', hex: '#FFE0B2' }, { name: '浅珊瑚', hex: '#FFCCBC' },
      { name: '淡紫藤', hex: '#D1C4E9' }, { name: '浅天蓝', hex: '#B3E5FC' },
    ],
    avoidColors: [
      { name: '纯黑色', hex: '#212121' }, { name: '浓酒红', hex: '#6B0F1A' },
      { name: '墨绿色', hex: '#1B5E20' }, { name: '深灰色', hex: '#424242' },
      { name: '暗紫色', hex: '#311B92' }, { name: '深棕色', hex: '#3E2723' },
    ],
    neutralColors: [
      { name: '米白色', hex: '#FAF3E0' }, { name: '淡驼色', hex: '#E8D5C4' },
      { name: '浅灰粉', hex: '#F0E0D6' }, { name: '燕麦奶色', hex: '#F5ECD7' },
    ],
    metalColor: '浅金色 / 珍珠色',
    outfitTipsFemale: [
      '粉彩色系的裙装是你的最佳选择，浅粉连衣裙、淡蓝半裙',
      '面料选择轻盈通透的雪纺、蕾丝、薄纱',
      '避免颜色过深过重的单品压制你的轻盈感',
      '同色系深浅叠穿效果很好，如浅粉+奶油白',
      '小面积亮色点缀（如围巾、手包）很加分',
    ],
    outfitTipsMale: [
      '浅色系衬衫（淡蓝、浅粉、奶油白）是最佳选择',
      '浅卡其色或米色休闲裤搭配淡色上衣',
      '夏天可以选择浅色亚麻衬衫，清爽感十足',
      '深色只作为小面积点缀使用',
      '运动风选择淡色系运动鞋和外套',
    ],
    accessoryFemale: ['珍珠项链或耳环', '浅金色细链饰品', '淡色系小手包', '透明或淡色框眼镜'],
    accessoryMale: ['银白色或淡金色手表', '浅色帆布腰带', '米色或淡色系围巾', '浅色框太阳镜'],
    hairstyleFemale: ['浅棕色或奶茶色染发', '蜂蜜金色挑染', '柔和大波浪卷发', '公主半扎发搭配发带'],
    hairstyleMale: ['浅棕色或亚麻色', '柔软纹理感', '微卷蓬松', '避免过深的黑色'],
    foundationShades: [
      'MAC NW13-NW20 / NC13-NC20',
      'Armani 权力粉底 #2-#3',
      'Nars 自然奇迹 Mont Blanc / Fiji',
      'Dior 锁妆粉底 1N / 1.5N',
    ],
    blushColors: [
      'Canmake 花瓣腮红 #01 淡粉色（日牌平价经典）',
      'Clinique 小雏菊腮红 Pansy Pop（大牌）',
      'CLIO 气垫腮红 #01 淡珊瑚粉（韩牌）',
      '橘朵 腮红 #01 淡粉色（国牌平价）',
      '花西子 并蒂同心腮红 浅樱粉（国牌）',
      'SUQQU 渐变腮红 #01 淡粉色（日牌高端）',
    ],
    lipColors: [
      'Dior 521 淡粉色（大牌经典）',
      'Rom&nd Glasting Melting Balm #02 Lovey Dovey 淡玫瑰（韩牌）',
      '3CE Velvet Lip Tint Childlike 奶茶裸粉（韩牌经典）',
      'INTO YOU 唇泥 EM04 水蜜桃色（国牌小红书爆款）',
      '酵色 琉光唇釉 L01 裸粉色（国牌）',
      'Peripera 墨水唇釉 #19 淡裸粉（韩牌平价）',
      'THREE 魅光唇膏 #07 柔粉色（日牌）',
      'MAC Creme Cup 浅粉裸色（大牌经典）',
    ],
    contactLens: [
      'Olens Spanish Real Olive 橄榄棕（韩牌）',
      'Moody 奶茶棕日抛 小直径自然（国牌小红书爆款）',
      'CoFANCY 可糖 浅棕色日抛（国牌）',
      'LILMOON Water Water 浅棕色（日牌）',
      '浅灰绿色增加透明感',
    ],
    eyeshadow: [
      'Rom&nd Better Than Eyes #02 Dry Rose 干枯玫瑰盘（韩牌经典）',
      'Dasique #05 Sunset Muhly 日落盘（韩牌小红书热门）',
      'SUQQU 晶采眼影 #01 优芍药 淡粉盘（日牌高端）',
      '橘朵 七色眼影盘 樱花盘（国牌平价）',
      '花西子 百鸟朝凤眼影盘 淡粉色系（国牌）',
      'Etude House Play Color Eyes 樱花盘（韩牌）',
      'Lunasol 日月晶采眼影 Geminate Eyes #05（日牌）',
    ],
    celebsFemale: ['IVE 李瑞', 'NewJeans Minji', '鞠婧祎', 'LE SSERAFIM 洪恩彩', '关晓彤'],
    celebsMale: ['NCT 渽民', 'ENHYPEN 朴成训', '成毅', 'TXT 休宁凯', '白敬亭'],
  },

  lightSummer: {
    type: 'lightSummer',
    label: '浅淡夏季型',
    season: '夏',
    seasonEn: 'Light Summer',
    subtitle: '柔美 / 清透 / 优雅',
    description: '你属于浅淡夏季型，拥有如水彩画般优雅清透的气质。你的肤色带有柔和的粉色底调，整体给人温柔恬静的印象。最适合你的是那些浅淡而偏冷的柔和色调——像薰衣草田的紫、清晨雾霭的蓝，这些色彩能让你看起来更加精致动人。',
    keywords: ['清透', '优雅', '柔美', '恬静'],
    bestColors: [
      { name: '薰衣草', hex: '#B39DDB' }, { name: '粉蓝色', hex: '#B0C4DE' },
      { name: '玫瑰粉', hex: '#E8B4B8' }, { name: '浅灰蓝', hex: '#A4B8C4' },
      { name: '柔粉色', hex: '#F4C2C2' }, { name: '淡紫色', hex: '#CE93D8' },
      { name: '冰蓝色', hex: '#B3E5FC' }, { name: '灰玫瑰', hex: '#D4A5A5' },
      { name: '淡薄荷', hex: '#B2DFDB' }, { name: '浅藤紫', hex: '#C5CAE9' },
      { name: '柔灰绿', hex: '#A5C9B8' }, { name: '淡粉紫', hex: '#E1BEE7' },
    ],
    avoidColors: [
      { name: '明亮橘', hex: '#FF6D00' }, { name: '浓烈红', hex: '#D50000' },
      { name: '金黄色', hex: '#FFD600' }, { name: '暖棕色', hex: '#795548' },
      { name: '芥末黄', hex: '#F9A825' }, { name: '铁锈红', hex: '#BF360C' },
    ],
    neutralColors: [
      { name: '雾灰白', hex: '#F0EDF0' }, { name: '浅灰色', hex: '#D6D2D6' },
      { name: '淡蓝灰', hex: '#CCD5DB' }, { name: '银灰色', hex: '#C0C0C0' },
    ],
    metalColor: '银色 / 白金色',
    outfitTipsFemale: [
      '薰衣草色或柔粉色的连衣裙最能展现你的气质',
      '面料选择柔软垂坠感的真丝、缎面、雪纺',
      '灰蓝色系大衣或风衣非常适合秋冬',
      '可以尝试莫兰迪色系叠穿，柔和又高级',
      '小碎花选冷色调的，避免大面积暖色碎花',
    ],
    outfitTipsMale: [
      '浅蓝色或灰蓝色衬衫是最佳选择',
      '灰色系西装或休闲外套很贴合气质',
      '夏天可选浅紫色、淡蓝色Polo衫',
      '牛仔裤选浅色水洗或灰调蓝',
      '避免大面积暖色调和深棕色',
    ],
    accessoryFemale: ['银色或白金饰品', '珍珠耳环和项链', '淡紫色或灰蓝色围巾', '浅色系小手包'],
    accessoryMale: ['银色手表', '灰蓝色领带', '浅色皮质手环', '银框太阳镜'],
    hairstyleFemale: ['灰棕色或冷调浅棕', '薰衣草灰挑染', '柔和大波浪', '低丸子头配珍珠发夹'],
    hairstyleMale: ['冷调棕色或灰棕色', '柔软层次感剪裁', '自然直发或微卷', '避免暖棕色染发'],
    foundationShades: [
      'MAC NW15-NW25（冷调浅色系）',
      'Armani 权力粉底 #2-#3.5',
      'Nars 自然奇迹 Gobi / Fiji',
      'Dior 锁妆粉底 1CR / 2CR',
    ],
    blushColors: [
      'Clinique 小雏菊腮红 Berry Pop（大牌）',
      'Canmake 花瓣腮红 #08 紫丁香（日牌平价经典）',
      'AMUSE 软糯腮红膏 #01 冷调淡粉（韩牌）',
      '橘朵 腮红 #04 冷调玫瑰粉（国牌平价）',
      '花西子 同心锁腮红 浅紫藤色（国牌）',
      'Nars Douceur 灰调玫瑰（大牌经典）',
    ],
    lipColors: [
      'Dior 388 Rose Bands 玫瑰粉（大牌经典）',
      'Rom&nd Glasting Water Tint #08 Pear Sequence 梨粉色（韩牌）',
      '3CE Velvet Lip Tint Mellow Flower 柔粉色（韩牌经典）',
      'INTO YOU 唇泥 EM05 冷调玫瑰裸（国牌小红书爆款）',
      '酵色 琉光唇釉 L04 灰调玫瑰（国牌）',
      'Peripera 墨水唇釉 #33 冷调粉紫（韩牌平价）',
      'SUQQU 晶采唇膏 #08 紫调玫瑰（日牌高端）',
      'YSL 小金条 #52 玫瑰裸粉（大牌）',
    ],
    contactLens: [
      'Olens Glowy 灰色系列（韩牌热门）',
      'Moody 少女灰棕 冷调日抛（国牌小红书爆款）',
      'CoFANCY 可糖 灰紫色日抛（国牌）',
      'LILMOON Cream Grege 灰棕色（日牌）',
      '紫灰色增加透明感和神秘感',
    ],
    eyeshadow: [
      'Rom&nd Better Than Eyes #03 Dry Ragras 干枯薰衣草盘（韩牌经典）',
      'Dasique #09 Ice Cream 冰淇淋盘 冷粉紫（韩牌小红书热门）',
      'SUQQU 晶采眼影 #02 光橙花 灰粉调（日牌高端）',
      '橘朵 七色眼影盘 紫丁香盘（国牌平价）',
      '完美日记 光影星河眼影盘 薰衣草色系（国牌）',
      'Dior 五色眼影 #849 Pink Sakura 樱花盘（大牌）',
      'Lunasol 日月晶采眼影 #EX15 淡紫盘（日牌）',
    ],
    celebsFemale: ['NewJeans Hanni', 'IVE 裴柱现', '刘亦菲', 'aespa 宁艺卓', 'LE SSERAFIM 金采源'],
    celebsMale: ['BTS 朴智旻', 'SEVENTEEN 尹净汉', '许凯', 'Stray Kids 李知', 'NCT 道英'],
  },

  coolSummer: {
    type: 'coolSummer',
    label: '冷调夏季型',
    season: '夏',
    seasonEn: 'Cool Summer',
    subtitle: '清冷 / 高雅 / 恬静',
    description: '你属于冷调夏季型，拥有清冷高雅的独特气质。你的肤色偏冷白或带有粉色底调，给人宁静淡然的高级感。最适合你的���那些中等饱和度的冷色调——蓝灰、玫瑰紫、薄荷灰，这些颜色能让你的优雅气质发挥到极致。',
    keywords: ['清冷', '高雅', '宁静', '知性'],
    bestColors: [
      { name: '蓝灰色', hex: '#708090' }, { name: '玫瑰紫', hex: '#C48A9F' },
      { name: '冰蓝色', hex: '#B0E0E6' }, { name: '薄荷灰', hex: '#98AFA8' },
      { name: '莓果色', hex: '#8E4585' }, { name: '钢蓝色', hex: '#4682B4' },
      { name: '灰紫色', hex: '#9575CD' }, { name: '冰薰衣草', hex: '#9FA8DA' },
      { name: '暗玫瑰', hex: '#AD6A7B' }, { name: '蓝绿色', hex: '#5F9EA0' },
      { name: '石板灰', hex: '#78909C' }, { name: '冷灰粉', hex: '#C9A5A5' },
    ],
    avoidColors: [
      { name: '暖橘色', hex: '#F57F17' }, { name: '金黄色', hex: '#FBC02D' },
      { name: '棕褐色', hex: '#795548' }, { name: '珊瑚色', hex: '#FF8A65' },
      { name: '焦糖色', hex: '#D4A373' }, { name: '暖红色', hex: '#E53935' },
    ],
    neutralColors: [
      { name: '冷灰白', hex: '#ECEFF1' }, { name: '银灰色', hex: '#B0BEC5' },
      { name: '蓝灰色', hex: '#90A4AE' }, { name: '冷米色', hex: '#E0D8D0' },
    ],
    metalColor: '银色 / 铂金色',
    outfitTipsFemale: [
      '蓝灰色系的大衣、风衣是你的高级感密码',
      '玫瑰紫色连衣裙或半裙非常衬你的冷调肤色',
      '缎面、真丝面料最能展现你的高雅气质',
      '冷色系花纹如蓝白条纹、冷调格纹很加分',
      '全身同色系搭配会让你看起来非常高级',
    ],
    outfitTipsMale: [
      '蓝灰色西装是你最佳正装选择',
      '蓝白条纹衬衫搭配灰色裤装非常和谐',
      '海军蓝、钢蓝色外套都很适合',
      '避免暖棕色和驼色系',
      '深蓝色牛仔搭配灰色系上衣很出彩',
    ],
    accessoryFemale: ['银色或铂金饰品', '蓝宝石或紫水晶耳环', '灰蓝色围巾', '冷色调链条包'],
    accessoryMale: ['银色手表', '蓝灰色领带', '深蓝色皮带', '银框眼镜'],
    hairstyleFemale: ['冷棕色或灰棕色', '蓝灰色挑染（个性款）', '顺直长发显气质', '低盘发优雅大方'],
    hairstyleMale: ['冷调深棕或自然黑', '干净利落短发', '侧分背头显气质', '避免暖棕色染发'],
    foundationShades: [
      'MAC NW20-NW30（冷调中间色）',
      'Armani 权力粉底 #3.5-#5.5',
      'Nars 自然奇迹 Vallauris / Barcelona',
      'YSL 超模粉底 BR20-BR30',
    ],
    blushColors: [
      'Nars Sin 冷调莓果色（大牌经典）',
      'Canmake 花瓣腮红 #10 灰粉色（日牌平价）',
      'CLIO 气垫腮红 #03 冷调莓粉（韩牌）',
      '橘朵 腮红 #10 冷调灰玫瑰（国牌平价）',
      '彩棠 高光腮红一体盘 冷调粉紫色（国牌）',
      'Clinique 小雏菊 Plum Pop 灰紫色（大牌）',
    ],
    lipColors: [
      'MAC Mehr 灰调玫瑰（大牌经典）',
      'Chanel 58 Rouge Vie 冷调红（大牌）',
      'Rom&nd Blur Fudge Tint #11 Neon Moonlight 冷调莓色（韩牌）',
      'INTO YOU 唇泥 EM08 灰调玫瑰棕（国牌小红书爆款）',
      '酵色 琥珀唇釉 S15 冷调梅子色（国牌）',
      'AMUSE Dew Tint #06 冷调莓粉（韩牌）',
      'SUQQU 晶采唇膏 #04 冷调红棕（日牌高端）',
      'YSL 小金条 #204 冷调玫瑰棕（大牌）',
    ],
    contactLens: [
      'Olens Secriss 灰色系列（韩牌热门）',
      'Moody 冷灰棕日抛（国牌小红书爆款）',
      'CoFANCY 可糖 灰蓝色日抛（国牌）',
      'LILMOON Smoky 深灰色（日牌）',
      '深灰色增加神秘感和清冷感',
    ],
    eyeshadow: [
      'Rom&nd Better Than Eyes #04 Dusty Fog Garden 雾调盘（韩牌经典）',
      'Dasique #18 Chocolate Fudge 冷棕调（韩牌小红书热门）',
      'SUQQU 晶采眼影 #06 紬 灰紫调（日牌高端）',
      '橘朵 七色眼影盘 灰紫玫瑰盘（国牌平价）',
      '酵色 琥珀九色眼影盘 冷调灰棕（国牌）',
      'Tom Ford Seductive Rose 四色盘（大牌高端）',
      'KATE 骨干重塑眼影 #BR-7 灰棕调（日牌平价）',
    ],
    celebsFemale: ['BLACKPINK Jennie', 'Red Velvet Irene', '倪妮', 'aespa Winter', '周也'],
    celebsMale: ['EXO 吴世勋', 'SEVENTEEN 崔胜澈', '陈飞宇', 'Stray Kids 李旻浩', '蔡徐坤'],
  },

  softSummer: {
    type: 'softSummer',
    label: '柔和夏季型',
    season: '夏',
    seasonEn: 'Soft Summer',
    subtitle: '温柔 / 含蓄 / 和谐',
    description: '你属于柔和夏季型，拥有温柔含蓄的迷人气质。你的肤色柔和均匀，既不过暖也不过冷，整体色彩感觉都是低饱和度的、带有灰调的。你就像一幅莫兰迪色调的画作，不张扬却有着让人无法忽视的和谐之美。最适合你的是柔和的灰调色彩。',
    keywords: ['柔和', '含蓄', '和谐', '温柔'],
    bestColors: [
      { name: '灰粉色', hex: '#C9A9A6' }, { name: '灰蓝色', hex: '#8DA0AA' },
      { name: '灰绿色', hex: '#8DAA8D' }, { name: '灰紫色', hex: '#9E8DAA' },
      { name: '米灰色', hex: '#C4B6A8' }, { name: '烟灰粉', hex: '#D4B5B5' },
      { name: '雾蓝色', hex: '#A5B8C9' }, { name: '灰薰衣草', hex: '#B8A9C9' },
      { name: '灰橄榄', hex: '#A0AA8D' }, { name: '浅灰棕', hex: '#BFB0A0' },
      { name: '雾玫瑰', hex: '#C4A5A5' }, { name: '灰天蓝', hex: '#9EB0C9' },
    ],
    avoidColors: [
      { name: '高饱和橘', hex: '#FF6D00' }, { name: '鲜艳黄', hex: '#FFEB3B' },
      { name: '纯黑色', hex: '#212121' }, { name: '纯白色', hex: '#FFFFFF' },
      { name: '荧光色', hex: '#76FF03' }, { name: '正红色', hex: '#F44336' },
    ],
    neutralColors: [
      { name: '灰米色', hex: '#D8CFC4' }, { name: '中灰色', hex: '#AEAAA5' },
      { name: '浅灰棕', hex: '#C9C0B6' }, { name: '暖灰白', hex: '#EDE8E3' },
    ],
    metalColor: '玫瑰金 / 哑光银色',
    outfitTipsFemale: [
      '莫兰迪色系是你的专属色板，灰粉色连衣裙、灰蓝色大衣都很出彩',
      '面料选择柔软的羊绒、针织、棉质，贴合你的柔和气质',
      '全身同色系不同深浅的搭配最高级',
      '避免高饱和度撞色搭配，整体保持柔和统一',
      '叠穿和层次感搭配是你的强项',
    ],
    outfitTipsMale: [
      '灰色系是你的安全色，浅灰衬衫+深灰裤子很高级',
      '莫兰迪蓝色或灰绿色外套很贴合气质',
      '针织衫和卫衣选灰调色系',
      '避免过于鲜艳刺眼的颜色',
      '低调的同色系搭配最适合你',
    ],
    accessoryFemale: ['玫瑰金饰品', '灰粉色或灰蓝色围巾', '莫兰迪色手包', '圆框或透明框眼镜'],
    accessoryMale: ['玫瑰金或哑光银手表', '灰色系领带', '低调编织手链', '灰调太阳镜'],
    hairstyleFemale: ['灰棕色或雾面棕', '灰紫色挑染', '自然微卷', '低马尾或编发'],
    hairstyleMale: ['灰棕色或中性棕', '柔和层次剪裁', '自然蓬松感', '避免过于鲜明的染发'],
    foundationShades: [
      'MAC NC20-NC25 或 NW20-NW25',
      'Armani 权力粉底 #3-#5',
      'Nars 自然奇迹 Punjab / Vallauris',
      'Dior 锁妆粉底 2N / 2.5N',
    ],
    blushColors: [
      'Nars Douceur 灰玫瑰色（大牌经典）',
      'Canmake 花瓣腮红 #06 灰粉色（日牌平价经典）',
      'AMUSE 软糯腮红膏 #03 灰调粉色（韩牌）',
      '橘朵 腮红 #12 灰调裸粉（国牌平价）',
      '彩棠 三色腮红盘 莫兰迪粉色（国牌）',
      'MAC Mocha 灰调棕粉（大牌）',
    ],
    lipColors: [
      'MAC Velvet Teddy 灰调裸色（大牌经典）',
      'Dior 100 Nude Look 裸色（大牌）',
      'Rom&nd Blur Fudge Tint #19 Almond Rose 杏仁玫瑰（韩牌）',
      '3CE Velvet Lip Tint Taupe 灰调MLBB（韩牌经典）',
      'INTO YOU 唇泥 EM02 灰调豆沙色（国牌小红书爆款）',
      '酵色 琥珀唇釉 S06 灰调裸棕（国牌）',
      'KATE 唇膏 #01 灰调玫瑰裸色（日牌平价）',
      '毛戈平 柔雾唇膏 #L201 灰调裸粉（国牌高端）',
    ],
    contactLens: [
      'i-DOL Canna Roze 灰棕色（韩牌热门）',
      'Moody 雾面灰棕日抛（国牌小红书爆款）',
      'CoFANCY 可糖 低饱和灰棕（国牌）',
      'LILMOON Cream Beige 雾面棕（日牌）',
      '避免过于鲜明的彩色美瞳',
    ],
    eyeshadow: [
      'Rom&nd Better Than Eyes #05 Shade & Shadow Garden 灰调盘（韩牌经典）',
      'Dasique #04 Pastel Dream 柔雾盘（韩牌小红书热门）',
      'SUQQU 晶采眼影 #03 紫�的 灰粉盘（日牌高端）',
      '橘朵 七色眼影盘 莫兰迪灰调盘（国牌平价）',
      '酵色 琥珀九色眼影盘 灰棕调（国牌）',
      'Tom Ford Mink Mirage 四色盘（大牌高端）',
      'KATE 骨干重塑眼影 #BR-6 灰粉调（日牌平价）',
    ],
    celebsFemale: ['BLACKPINK Lisa', 'Red Velvet Joy', '高圆圆', '(G)I-DLE 舒华', '谭松韵'],
    celebsMale: ['BTS 金泰亨 V', 'SEVENTEEN 文俊辉', '朱一龙', 'NCT 金廷祐', 'TXT 崔连准'],
  },

  softAutumn: {
    type: 'softAutumn',
    label: '柔和秋季型',
    season: '秋',
    seasonEn: 'Soft Autumn',
    subtitle: '沉稳 / 柔和 / 温润',
    description: '你属于柔和秋季型，拥有沉稳温润的独特气质。你的肤色带有柔和的暖色调，呈现出低调而有质感的美。你就像秋日��后的暖阳，温柔而不刺眼。最适合你的是那些带有灰调的柔和暖色——驼色、灰棕、橄榄绿，这些颜色能完美融入你的自然色彩。',
    keywords: ['沉稳', '温润', '低调', '质感'],
    bestColors: [
      { name: '驼色', hex: '#C19A6B' }, { name: '灰棕色', hex: '#A89078' },
      { name: '橄榄绿', hex: '#6B8E23' }, { name: '暗粉色', hex: '#C9A0A0' },
      { name: '燕麦色', hex: '#D4C5A9' }, { name: '暖灰色', hex: '#B0A090' },
      { name: '灰橄榄', hex: '#808060' }, { name: '暖米色', hex: '#D2C4B0' },
      { name: '灰杏色', hex: '#CDB69E' }, { name: '灰咖色', hex: '#9E8E7E' },
      { name: '暗松绿', hex: '#5E7E6E' }, { name: '褐玫瑰', hex: '#B89A8A' },
    ],
    avoidColors: [
      { name: '荧光色', hex: '#76FF03' }, { name: '鲜艳蓝', hex: '#2196F3' },
      { name: '亮红色', hex: '#F44336' }, { name: '电光紫', hex: '#7C4DFF' },
      { name: '纯黑色', hex: '#212121' }, { name: '冰白色', hex: '#F5F5F5' },
    ],
    neutralColors: [
      { name: '暖米白', hex: '#F5ECD7' }, { name: '灰驼色', hex: '#C4B5A0' },
      { name: '浅棕灰', hex: '#B5A898' }, { name: '暖灰白', hex: '#EDE5DA' },
    ],
    metalColor: '哑光金色 / 玫瑰金',
    outfitTipsFemale: [
      '大地色系和莫兰迪暖色是你的专属色板',
      '驼色大衣、灰棕色针织衫是衣橱必备',
      '棉麻、羊绒等有质感的天然面料最适合',
      '同色系深浅叠穿营造高级质感',
      '碎花选大地色调的复古碎花，避免鲜艳碎花',
    ],
    outfitTipsMale: [
      '驼色或灰棕色外套是你的高级感单品',
      '橄榄绿工装风格也很适合',
      '针织衫选灰调暖色系',
      '牛仔裤选深色或复古水洗色',
      '整体搭配追求质感而非鲜艳',
    ],
    accessoryFemale: ['哑光金色或玫瑰金饰品', '棕色皮革包', '驼色或暖灰围巾', '木质或琥珀配饰'],
    accessoryMale: ['玫瑰金或哑光金手表', '棕色皮带', '橄榄绿帆布包', '复古框太阳镜'],
    hairstyleFemale: ['灰棕色或冷茶色', '深亚麻色挑染', '自然大波浪', '低丸子头或编发'],
    hairstyleMale: ['灰棕色或深亚麻色', '自然纹理感', '柔和蓬松', '不建议过于鲜明的染色'],
    foundationShades: [
      'MAC NC25-NC35（暖调中间色）',
      'Armani 权力粉底 #4.5-#6',
      'Nars 自然奇迹 Barcelona / Syracuse',
      'Dior 锁妆粉底 3WO / 3.5N',
    ],
    blushColors: [
      'MAC Harmony 灰调棕色修容（大牌经典）',
      'Canmake 花瓣腮红 #04 灰杏色（日牌平价经典）',
      'CLIO 气垫腮红 #05 暖灰棕（韩牌）',
      '橘朵 腮红 #18 灰调杏棕（国牌平价）',
      '彩棠 三色修容腮红盘 暖灰色（国牌）',
      'Nars Madly 暖灰粉（大牌）',
    ],
    lipColors: [
      'Charlotte Tilbury Pillow Talk Medium 暖裸棕粉（大牌经典）',
      'MAC Whirl 灰调棕粉（大牌经典）',
      'Rom&nd Blur Fudge Tint #15 Fudge Red 灰调红棕（韩牌）',
      '3CE Velvet Lip Tint Near and Dear 灰调棕裸（韩牌经典）',
      'INTO YOU 唇泥 EM06 灰调棕裸色（国牌小红书爆款）',
      '酵色 琥珀唇釉 S08 灰调奶茶棕（国牌）',
      'KATE 唇膏 #03 灰调红棕色（日牌平价）',
      '毛戈平 柔雾唇膏 #L205 灰调豆沙棕（国牌高端）',
    ],
    contactLens: [
      'Olens Russian Smoky 棕色系列（韩牌热门）',
      'Moody 灰棕色日抛 低饱和度（国牌小红书爆款）',
      'CoFANCY 可糖 橄榄棕日抛（国牌）',
      'LILMOON Chocolate 深棕色（日牌）',
      '避免过于鲜明的彩色美瞳',
    ],
    eyeshadow: [
      '3CE Overtake 暖灰色9色盘（韩牌经典）',
      'Dasique #06 Snow Blossom 雪花盘 灰暖调（韩牌小红书热门）',
      'SUQQU 晶采眼影 #08 耀夜 暖灰盘（日牌高端）',
      '橘朵 七色眼影盘 大地色灰调盘（国牌平价）',
      '酵色 琥珀九色眼影盘 橄榄灰棕（国牌）',
      'Tom Ford Cocoa Mirage 四色盘（大牌高端）',
      'Lunasol 日月晶采眼影 Macaron Glow Eyes（日牌）',
    ],
    celebsFemale: ['TWICE 平井桃', '(G)I-DLE 小娟', '唐嫣', 'ITZY 有娜', '刘诗诗'],
    celebsMale: ['BTS 金南俊 RM', 'SEVENTEEN 金珉奎', '朱正廷', 'Stray Kids 昌彬', '任嘉伦'],
  },

  warmAutumn: {
    type: 'warmAutumn',
    label: '暖调秋季型',
    season: '秋',
    seasonEn: 'Warm Autumn',
    subtitle: '浓郁 / 温暖 / 丰盛',
    description: '你属于暖调秋季型，拥有浓郁温暖的独特魅力。你的肤色带有明显的暖黄调，给人成熟稳重的感觉。最适合你的是浓郁而温暖的大地色系——铁锈红、芥末黄、深焦糖，这些如同秋日森林般温暖浓郁的色彩能完美提亮你的肤色。',
    keywords: ['浓郁', '温暖', '成熟', '丰盛'],
    bestColors: [
      { name: '铁锈红', hex: '#B7410E' }, { name: '芥末黄', hex: '#DFBA35' },
      { name: '焦糖色', hex: '#8B4513' }, { name: '暖棕色', hex: '#964B00' },
      { name: '墨绿色', hex: '#004D40' }, { name: '赤陶色', hex: '#CC5533' },
      { name: '金棕色', hex: '#996515' }, { name: '深橄榄', hex: '#556B2F' },
      { name: '暖酒红', hex: '#8B2252' }, { name: '南瓜色', hex: '#C85A17' },
      { name: '琥珀色', hex: '#CF7F18' }, { name: '深金色', hex: '#B8860B' },
    ],
    avoidColors: [
      { name: '冰蓝色', hex: '#B3E5FC' }, { name: '粉紫色', hex: '#CE93D8' },
      { name: '纯白色', hex: '#FFFFFF' }, { name: '冷灰色', hex: '#78909C' },
      { name: '品红色', hex: '#E91E63' }, { name: '宝蓝色', hex: '#1565C0' },
    ],
    neutralColors: [
      { name: '象牙白', hex: '#FFFFF0' }, { name: '深驼色', hex: '#A67B5B' },
      { name: '暖灰棕', hex: '#8B7D6B' }, { name: '米棕色', hex: '#C4A76C' },
    ],
    metalColor: '黄金色 / 古铜色',
    outfitTipsFemale: [
      '铁锈红和焦糖色是你的王牌颜色',
      '秋冬穿驼色大衣配酒红色围巾非常出彩',
      '绒面、灯芯绒、粗花呢等有质感面料最适合',
      '大胆使用浓郁暖色，如酒红、深橘、焦糖',
      '民族风、波西米亚风格也很贴合',
    ],
    outfitTipsMale: [
      '焦糖色或棕色皮夹克是秋冬首选',
      '芥末黄或铁锈红的针织衫很出彩',
      '深色工装裤搭配暖色上衣',
      '格纹衬衫选暖色调格纹',
      '皮靴配大地色系穿搭效果极佳',
    ],
    accessoryFemale: ['黄金色饰品', '琥珀或虎眼石配饰', '棕色或酒红色包', '暖色调围巾'],
    accessoryMale: ['金色手表', '棕色皮革手环', '暖色围巾', '棕色皮靴'],
    hairstyleFemale: ['深棕色或红棕色', '铜色挑染', '复古大波浪', '蓬松感长发'],
    hairstyleMale: ['深棕色或栗色', '复古油头', '纹理感短发', '可以尝试微微棕红色'],
    foundationShades: [
      'MAC NC30-NC42（暖调中深色）',
      'Armani 权力粉底 #6-#7.5',
      'Nars 自然奇迹 Syracuse / Macao',
      'YSL 超模粉底 B40-B50',
    ],
    blushColors: [
      'Nars Taos 暖棕橘色（大牌经典）',
      'Canmake 花瓣腮红 #03 蜜桃棕（日牌平价）',
      'CLIO 气垫腮红 #02 暖调蜜桃棕（韩牌）',
      '橘朵 腮红 #19 暖棕橘色（国牌平价）',
      '花西子 同心锁腮红 赤陶棕色（国牌）',
      'Benefit Hoola 修容 暖棕色（大牌）',
    ],
    lipColors: [
      'MAC Chili 暖调正红棕（大牌经典）',
      'Charlotte Tilbury Walk of Shame 暖酒红（大牌）',
      'Rom&nd Juicy Lasting Tint #04 Before Sunset 暖棕色（韩牌）',
      '3CE Mood Recipe Lip Color #909 红棕色（韩牌经典）',
      'INTO YOU 唇泥 EM07 暖调红棕（国牌小红书爆款）',
      '酵色 琥珀唇釉 S12 暖调铁锈红（国牌）',
      'KATE 唇膏 #06 暖调酒红色（日牌平价）',
      '毛戈平 柔雾唇膏 #L206 暖调红棕（国牌高端）',
    ],
    contactLens: [
      'Olens Secriss 琥珀棕系列（韩牌热门）',
      'Moody 深棕色日抛 琥珀色（国牌小红书爆款）',
      'CoFANCY 可糖 深棕色日抛（国牌）',
      'LILMOON Rusty Brown 铁锈棕（日牌）',
      '避免灰色或冷色系美瞳',
    ],
    eyeshadow: [
      '3CE Mood Recipe Multi Eye Color Palette 红棕盘（韩牌经典）',
      'Dasique #02 Rose Petal 玫瑰红棕盘（韩牌小红书热门）',
      'SUQQU 晶采眼影 #07 暖红棕盘（日牌高端）',
      '橘朵 七色眼影盘 红棕铁锈色盘（国牌平价）',
      '完美日记 动物盘 小狗盘 红棕色（国牌）',
      'Charlotte Tilbury The Vintage Vamp 四色盘（大牌）',
      'KATE 骨干重塑眼影 #BR-1 暖棕红调（日牌平价）',
    ],
    celebsFemale: ['MAMAMOO 华莎', 'Red Velvet Seulgi', '舒淇', 'ITZY 申留真', '迪丽热巴'],
    celebsMale: ['EXO 金钟仁 KAI', 'Stray Kids 方灿', '黄景瑜', 'ATEEZ 宋旻浩', '张若昀'],
  },

  deepAutumn: {
    type: 'deepAutumn',
    label: '浓郁秋季型',
    season: '秋',
    seasonEn: 'Deep Autumn',
    subtitle: '深邃 / 浓烈 / 沉稳',
    description: '你属于浓郁秋季型，拥有深邃沉稳的独特魅力。你的发色深、肤色带有浓郁暖调，自带一种成熟大气的美感。最适合你的是那些深沉浓郁的暖色调——深棕、酒红、墨绿、琥珀色，这些色彩能完美衬托出你的气场和质感。',
    keywords: ['深邃', '浓烈', '大气', '质感'],
    bestColors: [
      { name: '深棕色', hex: '#5D3A1A' }, { name: '酒红色', hex: '#722F37' },
      { name: '墨绿色', hex: '#1B4D3E' }, { name: '琥珀色', hex: '#CF7F18' },
      { name: '深橘色', hex: '#CC5500' }, { name: '巧克力棕', hex: '#7B3F00' },
      { name: '深酒红', hex: '#800020' }, { name: '深橄榄', hex: '#3B5323' },
      { name: '深金色', hex: '#8B6914' }, { name: '赭石色', hex: '#A0522D' },
      { name: '暗铜色', hex: '#7A4419' }, { name: '深红棕', hex: '#6B2D2D' },
    ],
    avoidColors: [
      { name: '浅粉色', hex: '#FFB6C1' }, { name: '冰蓝色', hex: '#B3E5FC' },
      { name: '淡紫色', hex: '#CE93D8' }, { name: '浅黄色', hex: '#FFF9C4' },
      { name: '薄荷绿', hex: '#B2DFDB' }, { name: '淡灰色', hex: '#E0E0E0' },
    ],
    neutralColors: [
      { name: '暖象牙', hex: '#FAEBD7' }, { name: '深驼色', hex: '#8B7355' },
      { name: '深灰棕', hex: '#6B5B4E' }, { name: '暖深灰', hex: '#5D5348' },
    ],
    metalColor: '古铜色 / 哑光金色',
    outfitTipsFemale: [
      '深色系是你的主场，酒红、墨绿、深棕都很出彩',
      '皮革、天鹅绒等有质感的面料最适合',
      '用琥珀色或深金色点缀提亮面部',
      '深色+暖色点缀的搭配方式最佳',
      '复古风格和知性风格都很适合',
    ],
    outfitTipsMale: [
      '深棕色皮革外套或大衣是最佳选择',
      '酒红色或墨绿色针织衫很出彩',
      '深色西装搭配暖色调领带',
      '可以大胆穿深色系',
      '质感面料比颜色更重要',
    ],
    accessoryFemale: ['古铜色或深金饰品', '虎眼石或玛瑙配饰', '深酒红色包包', '复古琥珀耳环'],
    accessoryMale: ['古铜色手表', '深棕皮革手环', '深色围巾', '复古风格饰品'],
    hairstyleFemale: ['深棕色或暗红棕', '深巧克力色', '复古大卷发', '中分长发显气场'],
    hairstyleMale: ['深棕色或自然黑', '干净利落短发', '侧分显成熟', '复古油头'],
    foundationShades: [
      'MAC NC35-NC45（暖调中深色）',
      'Armani 权力粉底 #6.5-#8',
      'Nars 自然奇迹 Macao / New Guinea',
      'Dior 锁妆粉底 4WO / 5N',
    ],
    blushColors: [
      'Nars Gina 深棕调腮红（大牌经典）',
      'Canmake 花瓣腮红 #15 深棕蜜桃（日牌平价）',
      'CLIO 气垫腮红 #06 深棕调（韩牌）',
      '橘朵 腮红 #20 深棕玫瑰（国牌平价）',
      '彩棠 三色修容腮红盘 深棕色（国牌）',
      'Benefit Hoola 修容 深棕色（大牌）',
    ],
    lipColors: [
      'MAC Diva 深酒红（大牌经典）',
      'Charlotte Tilbury Scarlet Spell 深红色（大牌）',
      'Rom&nd Blur Fudge Tint #07 Jujube 深枣红（韩牌）',
      '3CE Velvet Lip Tint #Taupe 深棕裸（韩牌经典）',
      'INTO YOU 唇泥 EM09 深调酒红（国牌小红书爆款）',
      '酵色 琥珀唇釉 S16 深酒红棕（国牌）',
      'SUQQU 晶采唇膏 #10 深调红棕（日牌高端）',
      'YSL 小金条 #1966 深红色（大牌）',
    ],
    contactLens: [
      'Olens Secriss 深棕系列（韩牌热门）',
      'Moody 深棕色日抛 大直径（国牌小红书爆款）',
      'CoFANCY 可糖 黑棕色日抛（国牌）',
      'LILMOON Chocolate 深巧克力色（日牌）',
      '避免浅色或灰色系美瞳',
    ],
    eyeshadow: [
      '3CE Red Brown 红棕色盘（韩牌经典）',
      'Dasique #08 Burgundy Chili 酒红辣椒盘（韩牌小红书热门）',
      'SUQQU 晶采眼影 #10 深调红棕盘（日牌高端）',
      '橘朵 七色眼影盘 酒红深棕盘（国牌平价）',
      '完美日记 动物盘 小熊盘 深棕酒红（国牌）',
      'Tom Ford Cocoa Mirage 四色盘（大牌高端）',
      'KATE 骨干重塑眼影 #BR-2 深酒红调（日牌平价）',
    ],
    celebsFemale: ['MAMAMOO 颂乐', '(G)I-DLE 田小娟', '姚晨', 'TWICE 凑崎纱夏', '景甜'],
    celebsMale: ['BTS 闵玧其 SUGA', 'EXO 边伯贤', '魏大勋', 'SEVENTEEN 李硕珉', '张艺兴'],
  },

  deepWinter: {
    type: 'deepWinter',
    label: '浓郁冬季型',
    season: '冬',
    seasonEn: 'Deep Winter',
    subtitle: '深邃 / 对比 / 戏剧性',
    description: '你属于浓郁冬季型，拥有强烈的存在感和高对比度。深色的发色、明确的肤色、分明的五官轮廓，让你自带一种戏剧性的美感。最适合你的是那些深沉而有力量感的色调——深宝蓝、暗红、翡翠绿，这些颜色能完美匹配你的高气场。',
    keywords: ['深邃', '戏剧性', '力量感', '高对比'],
    bestColors: [
      { name: '深宝蓝', hex: '#003366' }, { name: '暗红色', hex: '#8B0000' },
      { name: '翡翠绿', hex: '#004D40' }, { name: '深紫色', hex: '#301934' },
      { name: '炭黑色', hex: '#1C1C1C' }, { name: '深酒红', hex: '#4A0E0E' },
      { name: '墨蓝色', hex: '#0D1B2A' }, { name: '深松绿', hex: '#004B49' },
      { name: '深品红', hex: '#8B008B' }, { name: '黑巧克力', hex: '#3B1F1C' },
      { name: '午夜蓝', hex: '#191970' }, { name: '深橄榄', hex: '#2F4F2F' },
    ],
    avoidColors: [
      { name: '浅黄色', hex: '#FFF9C4' }, { name: '淡橘色', hex: '#FFCC80' },
      { name: '米色', hex: '#F5F5DC' }, { name: '浅粉色', hex: '#F8BBD0' },
      { name: '淡绿色', hex: '#C8E6C9' }, { name: '暖棕色', hex: '#A1887F' },
    ],
    neutralColors: [
      { name: '纯黑色', hex: '#1A1A1A' }, { name: '深灰色', hex: '#424242' },
      { name: '冷白色', hex: '#F5F5F5' }, { name: '炭灰色', hex: '#616161' },
    ],
    metalColor: '铂金色 / 深银��',
    outfitTipsFemale: [
      '深色系是你的绝对优势，黑色、深宝蓝都很出彩',
      '高对比度搭配最适合你——深色+亮色点缀',
      '缎面、天鹅绒、皮革等有光泽质感的面料',
      '红唇+黑色系穿搭是你的经典组合',
      '可以驾驭大面积深色而不显沉闷',
    ],
    outfitTipsMale: [
      '黑色西装或深蓝大衣是你的标志性单品',
      '深色系穿搭搭配亮色配饰点缀',
      '可以驾驭纯黑色全身搭配',
      '深色皮革外套非常衬气质',
      '白衬衫+深色西装的高对比很出彩',
    ],
    accessoryFemale: ['铂金或深银饰品', '黑曜石或深色宝石', '黑色或深蓝色包', '金属框太阳镜'],
    accessoryMale: ['铂金色手表', '黑色皮带', '深色围巾', '银色袖扣'],
    hairstyleFemale: ['纯黑色最出彩', '深紫色或深蓝黑色', '顺直长发显气场', '高马尾利落大气'],
    hairstyleMale: ['自然黑色', '干净利落短发', '背头显气场', '避免浅色染发'],
    foundationShades: [
      'MAC NW25-NW40（冷调中深色）',
      'Armani 权力粉底 #5-#7',
      'Nars 自然奇迹 Barcelona / New Guinea',
      'YSL 超模粉底 BR30-BR40',
    ],
    blushColors: [
      'Nars Sin 深莓果色（大牌经典）',
      'Canmake 花瓣腮红 #17 深梅子色（日牌平价）',
      'CLIO 气垫腮红 #07 深莓果色（韩牌）',
      '橘朵 腮红 #22 深调梅子色（国牌平价）',
      '花西子 同心锁腮红 深玫瑰色（国牌）',
      'MAC Fever 深红色（大牌）',
    ],
    lipColors: [
      'Dior 999 经典正红（大牌经典）',
      'MAC Ruby Woo 正红色（大牌经典）',
      'Rom&nd Blur Fudge Tint #01 Pomeloco 正红色（韩牌）',
      '3CE Velvet Lip Tint #Daffodil 深调红（韩牌经典）',
      'INTO YOU 唇泥 EM10 正红色（国牌小红书爆款）',
      '酵色 琥珀唇釉 S01 经典正红（国牌）',
      'SUQQU 晶采唇膏 #02 正红色（日牌高端）',
      'Chanel 99 Pirate 经典红（大牌）',
    ],
    contactLens: [
      'Olens Secriss 黑色系列（韩牌热门）',
      'Moody 纯黑色日抛 大直径（国牌小红书爆款）',
      'CoFANCY 可糖 黑色日抛（国牌）',
      'LILMOON Jet Black 纯黑色（日牌）',
      '避免任何浅色或暖调美瞳',
    ],
    eyeshadow: [
      'CLIO Pro Eye Palette #01 Simply Pink 深色烟熏盘（韩牌经典）',
      'Dasique #11 Chocolate Fudge 深调盘（韩牌小红书热门）',
      'SUQQU 晶采眼影 #09 深调烟熏盘（日牌高端）',
      '橘朵 七色眼影盘 深色烟熏盘（国牌平价）',
      '完美日记 光影星河眼影盘 深紫烟熏（国牌）',
      'Pat McGrath Mothership V Bronze Seduction（大牌高端）',
      'KATE 骨干重塑眼影 #BK-1 黑色烟熏调（日牌平价）',
    ],
    celebsFemale: ['BLACKPINK Jisoo', 'Red Velvet Irene', '范冰冰', 'aespa Karina', '赵丽颖'],
    celebsMale: ['BTS 金硕珍 JIN', 'EXO 吴世勋', '王鹤棣', 'SEVENTEEN 崔胜澈', '张新成'],
  },

  coolWinter: {
    type: 'coolWinter',
    label: '冷调冬季型',
    season: '冬',
    seasonEn: 'Cool Winter',
    subtitle: '清冷 / 锐利 / 高贵',
    description: '你属于冷调冬季型，拥有清冷高贵的绝佳气质。你的肤色偏冷白，发色乌黑，发色与肤色对比度较高。最适合你的是那些纯正的冷色调——宝蓝、正红、翡翠绿等高饱和度的冰感色彩，它们能让你看起来更加璀璨夺目。',
    keywords: ['清冷', '锐利', '高贵', '纯正'],
    bestColors: [
      { name: '纯白色', hex: '#FFFFFF' }, { name: '宝蓝色', hex: '#0047AB' },
      { name: '正红色', hex: '#DC143C' }, { name: '翡翠绿', hex: '#00A86B' },
      { name: '冰粉色', hex: '#FFB6C1' }, { name: '深紫色', hex: '#6A0DAD' },
      { name: '纯黑色', hex: '#1A1A1A' }, { name: '皇家蓝', hex: '#002366' },
      { name: '品红色', hex: '#FF0090' }, { name: '冰薰衣草', hex: '#B57EDC' },
      { name: '深翠绿', hex: '#006B3C' }, { name: '冰蓝色', hex: '#A5F2F3' },
    ],
    avoidColors: [
      { name: '暖棕色', hex: '#795548' }, { name: '焦糖色', hex: '#D4A373' },
      { name: '暖黄色', hex: '#FFD54F' }, { name: '橘色', hex: '#FF9800' },
      { name: '暖米色', hex: '#F5E6D3' }, { name: '橄榄绿', hex: '#6B8E23' },
    ],
    neutralColors: [
      { name: '纯白色', hex: '#FFFFFF' }, { name: '纯黑色', hex: '#1A1A1A' },
      { name: '冷灰色', hex: '#9E9E9E' }, { name: '银灰色', hex: '#C0C0C0' },
    ],
    metalColor: '银色 / 铂金色 / 白金色',
    outfitTipsFemale: [
      '黑白配是你的经典百搭组合',
      '高饱和度的纯色最能衬托你——宝蓝色连衣裙、正红色大衣',
      '简洁利落的剪裁比复杂装饰更适合',
      '正式场合选深色系+亮色点缀',
      '冷色调的花纹（如蓝白、黑白格纹）很加分',
    ],
    outfitTipsMale: [
      '黑色西装+白衬衫的经典组合非常衬你',
      '宝蓝色或深灰色外套很出彩',
      '高对比度的穿搭最佳',
      '领带选正红色或宝蓝色',
      '简洁利落的风格最适合',
    ],
    accessoryFemale: ['银色或铂金饰品', '钻石或蓝宝石配饰', '黑色或红色包', '金属框太阳镜'],
    accessoryMale: ['银色或铂金手表', '黑色皮带', '银色袖扣', '深色围巾'],
    hairstyleFemale: ['乌黑亮发最出彩', '冷调黑色染发', '顺直长发或利落短发', '高马尾干练大气'],
    hairstyleMale: ['自然黑色', '利落短发', '清爽侧分', '避免任何暖色调染发'],
    foundationShades: [
      'MAC NW15-NW30（冷调偏浅色）',
      'Armani 权力粉底 #2-#4.5',
      'Nars 自然奇迹 Mont Blanc / Deauville',
      'Dior 锁妆粉底 1CR / 2CR / 3CR',
    ],
    blushColors: [
      'MAC Pink Swoon（冷调粉色）', 'Nars Exhibit A（冷调正红）',
      'Clinique Berry Pop', 'Canmake #PW38 冰粉色',
    ],
    lipColors: [
      'MAC Russian Red（经典冷调红）', 'Dior 999 经典正红',
      'YSL #1 正红色', 'Chanel 99 Pirate',
      'Armani 红管 #400 纯正红',
    ],
    contactLens: [
      '黑色美瞳增加对比度', 'Olens Secriss 黑色',
      '深灰色或黑色', '避免任何暖色调',
    ],
    eyeshadow: [
      '银色+黑色烟熏', '冰蓝色+深紫色组合',
      'Dior 五色眼影 #089 Black Night',
      'MAC 眼影 Carbon 黑色', 'Urban Decay Naked Heat 反转冷调用法',
    ],
    celebsFemale: ['NewJeans Danielle', 'BLACKPINK Jennie', '周冬雨', 'aespa Winter', '章子怡'],
    celebsMale: ['BTS 金泰亨 V', 'SEVENTEEN 权顺荣 Hoshi', '易烊千玺', 'NCT 李泰容', '吴磊'],
  },

  brightWinter: {
    type: 'brightWinter',
    label: '明亮冬季型',
    season: '冬',
    seasonEn: 'Bright Winter',
    subtitle: '鲜明 / 清冽 / 璀璨',
    description: '你属于明亮冬季型，拥有鲜明璀璨的绝佳气质。你的肤色清澈透亮，发色乌黑有光泽，瞳孔明亮有神。你就像一颗闪耀的宝石，自带光芒。最适合你的是那些高饱和度、鲜明而有冲击力的宝石色调——电光蓝、宝石红、翡翠绿。',
    keywords: ['鲜明', '璀璨', '清冽', '闪耀'],
    bestColors: [
      { name: '电光蓝', hex: '#007FFF' }, { name: '宝石红', hex: '#E0115F' },
      { name: '翡翠绿', hex: '#50C878' }, { name: '明黄色', hex: '#FFD700' },
      { name: '紫罗兰', hex: '#8A2BE2' }, { name: '品红色', hex: '#FF00FF' },
      { name: '宝石蓝', hex: '#0F52BA' }, { name: '鲜红色', hex: '#FF2400' },
      { name: '孔雀绿', hex: '#00A693' }, { name: '亮紫色', hex: '#9C27B0' },
      { name: '钴蓝色', hex: '#0047AB' }, { name: '纯白色', hex: '#FFFFFF' },
    ],
    avoidColors: [
      { name: '灰调色', hex: '#9E9E9E' }, { name: '暗棕色', hex: '#5D4037' },
      { name: '卡其色', hex: '#BDB76B' }, { name: '暖米色', hex: '#F5E6D3' },
      { name: '灰绿色', hex: '#8DAA8D' }, { name: '暗橄榄', hex: '#556B2F' },
    ],
    neutralColors: [
      { name: '纯白色', hex: '#FFFFFF' }, { name: '纯黑色', hex: '#1A1A1A' },
      { name: '明灰色', hex: '#BDBDBD' }, { name: '冰灰色', hex: '#E0E0E0' },
    ],
    metalColor: '亮银色 / 白金色',
    outfitTipsFemale: [
      '大胆选择最鲜明的宝石色调——宝石红连衣裙、电光蓝上衣',
      '撞色搭配是你的强项——红+蓝、紫+绿都能驾驭',
      '有光泽感的面料如缎面、亮面料更适合',
      '黑白+一个亮色的三色搭配法则非常实用',
      '派对和正式场合穿宝石色调绝对是全场焦点',
    ],
    outfitTipsMale: [
      '宝蓝色西装或外套非常出彩',
      '可以大胆使用亮色——电光蓝、翡翠绿的单品',
      '黑色打底+亮色外套或配饰',
      '高饱和度领带或口袋巾是点睛之笔',
      '白衬衫+鲜明色系外套效果极佳',
    ],
    accessoryFemale: ['亮银色或白金饰品', '彩色宝石耳环和项链', '亮色系手包', '闪钻或金属配饰'],
    accessoryMale: ['亮银色手表', '彩色口袋巾', '鲜明色系领带', '金属框太阳镜'],
    hairstyleFemale: ['乌黑亮发有光泽', '可以尝试挑染一缕亮色', '顺直长发或利落波波头', '高马尾活力四射'],
    hairstyleMale: ['黑色有光泽', '利落短发', '造型感强的发型', '避免暖色调染发'],
    foundationShades: [
      'MAC NW15-NW25 / NC15-NC25',
      'Armani 权力粉底 #2-#4',
      'Nars 自然奇迹 Gobi / Barcelona',
      'Dior 锁妆粉底 2N / 2CR',
    ],
    blushColors: [
      'Nars Exhibit A（冷调亮红）', 'MAC Fleur Power（亮粉色）',
      'Benefit Bella Bamba（亮粉色）', 'Canmake #PW38 亮粉色',
    ],
    lipColors: [
      'MAC Lady Danger（亮橘红）', 'Dior 999 Matte 哑光正红',
      'YSL #401 亮红色', 'Chanel 56 Rouge Charnel',
      'Armani 红管 #405 宝石红',
    ],
    contactLens: [
      '黑色大直径增加闪亮感', 'Olens Secriss 黑色',
      '可以尝试深色带闪款', '避免灰调或暖色调',
    ],
    eyeshadow: [
      '宝石蓝+银色组合', '亮紫色+翡翠绿大胆撞色',
      'Pat McGrath Mothership VI Midnight Sun',
      'Urban Decay Naked Ultraviolet',
      'Dior 五色眼影 #689 Mitzah',
    ],
    celebsFemale: ['IVE 安宥真', 'NewJeans Hyein', '杨紫琼', '(G)I-DLE 叶舒华', '赵丽颖'],
    celebsMale: ['Stray Kids 方灿', 'SEVENTEEN 李知勋 Woozi', '王一博', 'ENHYPEN 金善旴', '龚俊'],
  },
}
