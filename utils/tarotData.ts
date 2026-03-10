export interface SpreadType {
  id: string;
  name: string;
  description: string;
  cardCount: number;
  positions: { x: number; y: number; rotation: number }[];
}

export interface TarotCard {
  id: string;
  number: string;
  name: string;
  suit?: string;
  symbol: string;
  keywords: string[];
  uprightMeaning: string;
  reversedMeaning: string;
}

// Major Arcana (22 cards)
const majorArcana: TarotCard[] = [
  {
    id: 'major-0',
    number: '0',
    name: '愚者',
    symbol: '🃏',
    keywords: ['新开始', '纯真', '冒险', '自发性'],
    uprightMeaning: '愚者代表新的开始、无限的潜力和勇于冒险的信心。以开放的心态拥抱机会。',
    reversedMeaning: '鲁莽、愚昧或对未知的恐惧。在投入情况之前花时间计划。',
  },
  {
    id: 'major-1',
    number: 'I',
    name: '魔术师',
    symbol: '🎩',
    keywords: ['显化', '力量', '技能', '足智多谋'],
    uprightMeaning: '你拥有实现愿望所需的所有工具。引导你的意志力并采取行动。',
    reversedMeaning: '操纵、未使用的才能或缺乏专注。小心欺骗或自我欺骗。',
  },
  {
    id: 'major-2',
    number: 'II',
    name: '女祭司',
    symbol: '🌙',
    keywords: ['直觉', '神秘', '智慧', '内在声音'],
    uprightMeaning: '相信你的直觉和内在智慧。隐藏的知识将通过安静的沉思显现。',
    reversedMeaning: '秘密、与直觉脱节或压抑的感觉。倾听你的内在声音。',
  },
  {
    id: 'major-3',
    number: 'III',
    name: '皇后',
    symbol: '👑',
    keywords: ['丰盛', '养育', '生育', '美丽'],
    uprightMeaning: '成长、丰盛和养育的时期。与自然联结，拥抱你的创造力。',
    reversedMeaning: '依赖、创造力受阻或忽视自我照顾。专注于恢复平衡。',
  },
  {
    id: 'major-4',
    number: 'IV',
    name: '皇帝',
    symbol: '⚜️',
    keywords: ['权威', '结构', '控制', '领导力'],
    uprightMeaning: '自信地掌控并建立秩序。你的领导力将带来稳定。',
    reversedMeaning: '专制、僵化或缺乏纪律。平衡控制与灵活性。',
  },
  {
    id: 'major-5',
    number: 'V',
    name: '教皇',
    symbol: '🕊️',
    keywords: ['传统', '灵性智慧', '遵从', '教导'],
    uprightMeaning: '从既定传统或导师那里寻求指导。灵性学习受到强调。',
    reversedMeaning: '反叛、非传统信仰或打破传统。找到你自己的道路。',
  },
  {
    id: 'major-6',
    number: 'VI',
    name: '恋人',
    symbol: '💕',
    keywords: ['爱情', '结合', '选择', '和谐'],
    uprightMeaning: '深层联系、关系中的重要选择和价值观的一致。',
    reversedMeaning: '不和谐、不一致或艰难的关系决定。需要自爱。',
  },
  {
    id: 'major-7',
    number: 'VII',
    name: '战车',
    symbol: '🏇',
    keywords: ['胜利', '决心', '意志力', '控制'],
    uprightMeaning: '通过决心和专注的意志取得成功。你正带着目标前进。',
    reversedMeaning: '缺乏方向、攻击性或失去控制。重新评估你的道路。',
  },
  {
    id: 'major-8',
    number: 'VIII',
    name: '力量',
    symbol: '🦁',
    keywords: ['勇气', '内在力量', '同情', '耐心'],
    uprightMeaning: '以安静的勇气和同情面对挑战。你的内在力量将占上风。',
    reversedMeaning: '自我怀疑、软弱或缺乏信心。汲取你的内在储备。',
  },
  {
    id: 'major-9',
    number: 'IX',
    name: '隐士',
    symbol: '🏮',
    keywords: ['内省', '独处', '智慧', '指引'],
    uprightMeaning: '内在反思和灵魂探索的时期。智慧来自独处。',
    reversedMeaning: '孤立、孤独或退缩。平衡独处与联系。',
  },
  {
    id: 'major-10',
    number: 'X',
    name: '命运之轮',
    symbol: '🎡',
    keywords: ['命运', '变化', '周期', '运气'],
    uprightMeaning: '命运之轮正转向有利于你。拥抱变化并相信命运。',
    reversedMeaning: '厄运、抗拒变化或打破循环。接受生活的起伏。',
  },
  {
    id: 'major-11',
    number: 'XI',
    name: '正义',
    symbol: '⚖️',
    keywords: ['公平', '真理', '法律', '平衡'],
    uprightMeaning: '真理和公平将占上风。以正直和清晰做出决定。',
    reversedMeaning: '不公、不诚实或缺乏问责。寻求平衡和真理。',
  },
  {
    id: 'major-12',
    number: 'XII',
    name: '倒吊人',
    symbol: '🔄',
    keywords: ['臣服', '视角', '牺牲', '放手'],
    uprightMeaning: '放开控制，从新的视角看事物。臣服带来智慧。',
    reversedMeaning: '停滞、抗拒或殉道。停止等待并采取行动。',
  },
  {
    id: 'major-13',
    number: 'XIII',
    name: '死神',
    symbol: '🦋',
    keywords: ['转化', '结束', '新开始', '变化'],
    uprightMeaning: '重大转变正在发生。释放旧的以迎接新的。',
    reversedMeaning: '抗拒变化、害怕结束或停滞。拥抱转化。',
  },
  {
    id: 'major-14',
    number: 'XIV',
    name: '节制',
    symbol: '🕊️',
    keywords: ['平衡', '节制', '和谐', '耐心'],
    uprightMeaning: '找到平衡并实践节制。耐心和和谐带来成功。',
    reversedMeaning: '失衡、过度或缺乏和谐。恢复生活中的平衡。',
  },
  {
    id: 'major-15',
    number: 'XV',
    name: '恶魔',
    symbol: '😈',
    keywords: ['束缚', '物质主义', '诱惑', '阴影自我'],
    uprightMeaning: '审视不健康的依恋或限制性信念。打破自我施加的枷锁。',
    reversedMeaning: '解放、挣脱或克服成瘾。释放束缚你的东西。',
  },
  {
    id: 'major-16',
    number: 'XVI',
    name: '高塔',
    symbol: '⚡',
    keywords: ['剧变', '启示', '混乱', '解放'],
    uprightMeaning: '突然的变化或启示打破幻觉。必要的破坏先于重建。',
    reversedMeaning: '避免灾难、害怕变化或延迟的剧变。接受必要的变化。',
  },
  {
    id: 'major-17',
    number: 'XVII',
    name: '星星',
    symbol: '⭐',
    keywords: ['希望', '灵感', '更新', '宁静'],
    uprightMeaning: '重新焕发的希望和灵感照亮你的道路。相信宇宙的指引。',
    reversedMeaning: '绝望、缺乏信念或脱节。重新连接希望和目标。',
  },
  {
    id: 'major-18',
    number: 'XVIII',
    name: '月亮',
    symbol: '🌕',
    keywords: ['幻觉', '直觉', '潜意识', '神秘'],
    uprightMeaning: '在不确定的时期相信你的直觉。事情并非表面看起来的样子。',
    reversedMeaning: '困惑消散、真相显露或克服恐惧。清晰即将到来。',
  },
  {
    id: 'major-19',
    number: 'XIX',
    name: '太阳',
    symbol: '☀️',
    keywords: ['喜悦', '成功', '活力', '积极'],
    uprightMeaning: '灿烂的成功、喜悦和活力照耀着你。庆祝你的成就。',
    reversedMeaning: '暂时的挫折、缺乏热情或能量受阻。喜悦将回归。',
  },
  {
    id: 'major-20',
    number: 'XX',
    name: '审判',
    symbol: '📯',
    keywords: ['重生', '觉醒', '审判', '更新'],
    uprightMeaning: '清算和灵性觉醒的时刻。过去的行为画上句号。',
    reversedMeaning: '自我怀疑、严厉的审判或无法原谅。释放过去。',
  },
  {
    id: 'major-21',
    number: 'XXI',
    name: '世界',
    symbol: '🌍',
    keywords: ['完成', '成就', '圆满', '统一'],
    uprightMeaning: '一个重要人生周期的完成。你已达到完整和成功。',
    reversedMeaning: '缺乏结束、未完成的目标或寻求更多。完成你开始的事情。',
  },
];

// Minor Arcana - Wands
const wands: TarotCard[] = [
  { id: 'wands-ace', number: 'A', name: '权杖王牌', suit: 'Wands', symbol: '🔥', keywords: ['灵感', '新机会', '成长'], uprightMeaning: '灵感的火花和新的创造机会。', reversedMeaning: '项目延迟或缺乏方向。' },
  { id: 'wands-2', number: '2', name: '权杖二', suit: 'Wands', symbol: '🌋', keywords: ['规划', '进展', '决定'], uprightMeaning: '自信地为未来制定计划。', reversedMeaning: '对未知的恐惧或糟糕的计划。' },
  { id: 'wands-3', number: '3', name: '权杖三', suit: 'Wands', symbol: '🏔️', keywords: ['扩张', '远见', '成长'], uprightMeaning: '你的努力正在扩展，结果令人鼓舞。', reversedMeaning: '阻碍进展的障碍。' },
  { id: 'wands-4', number: '4', name: '权杖四', suit: 'Wands', symbol: '🎊', keywords: ['庆祝', '和谐', '社区'], uprightMeaning: '庆祝和和谐的时刻。', reversedMeaning: '不稳定或缺乏支持。' },
  { id: 'wands-5', number: '5', name: '权杖五', suit: 'Wands', symbol: '⚔️', keywords: ['冲突', '竞争', '紧张'], uprightMeaning: '健康的竞争或小冲突。', reversedMeaning: '避免冲突或内心动荡。' },
  { id: 'wands-6', number: '6', name: '权杖六', suit: 'Wands', symbol: '🏆', keywords: ['胜利', '成功', '认可'], uprightMeaning: '公众认可和当之无愧的成功。', reversedMeaning: '缺乏认可或自我怀疑。' },
  { id: 'wands-7', number: '7', name: '权杖七', suit: 'Wands', symbol: '🛡️', keywords: ['防御', '毅力', '勇气'], uprightMeaning: '面对挑战坚守阵地。', reversedMeaning: '感到不堪重负或放弃。' },
  { id: 'wands-8', number: '8', name: '权杖八', suit: 'Wands', symbol: '💨', keywords: ['速度', '行动', '沟通'], uprightMeaning: '快速进展和向前的动力。', reversedMeaning: '延迟或仓促的决定。' },
  { id: 'wands-9', number: '9', name: '权杖九', suit: 'Wands', symbol: '💪', keywords: ['韧性', '坚持', '界限'], uprightMeaning: '快要成功了——坚持度过最后的挑战。', reversedMeaning: '疲惫或偏执。' },
  { id: 'wands-10', number: '10', name: '权杖十', suit: 'Wands', symbol: '⚡', keywords: ['负担', '责任', '压力'], uprightMeaning: '承担沉重的责任或负担。', reversedMeaning: '释放负担或委派任务。' },
  { id: 'wands-page', number: 'P', name: '权杖侍从', suit: 'Wands', symbol: '🎯', keywords: ['热情', '发现', '消息'], uprightMeaning: '令人兴奋的消息和新的冒险。', reversedMeaning: '缺乏方向或挫折。' },
  { id: 'wands-knight', number: 'Kn', name: '权杖骑士', suit: 'Wands', symbol: '🐎', keywords: ['行动', '冒险', '激情'], uprightMeaning: '大胆的行动和充满激情的追求。', reversedMeaning: '鲁莽或挫败感。' },
  { id: 'wands-queen', number: 'Q', name: '权杖王后', suit: 'Wands', symbol: '👸', keywords: ['自信', '独立', '魅力'], uprightMeaning: '自信的自我表达和领导力。', reversedMeaning: '不安全感或苛刻的行为。' },
  { id: 'wands-king', number: 'K', name: '权杖国王', suit: 'Wands', symbol: '👑', keywords: ['领导力', '远见', '企业家精神'], uprightMeaning: '具有清晰愿景的天生领导者。', reversedMeaning: '傲慢或无情。' },
];

// Minor Arcana - Cups
const cups: TarotCard[] = [
  { id: 'cups-ace', number: 'A', name: '圣杯王牌', suit: 'Cups', symbol: '💧', keywords: ['爱', '新情感', '直觉'], uprightMeaning: '新的爱或情感的开始。', reversedMeaning: '情感损失或感觉受阻。' },
  { id: 'cups-2', number: '2', name: '圣杯二', suit: 'Cups', symbol: '💑', keywords: ['伙伴关系', '结合', '连接'], uprightMeaning: '相互吸引和和谐的伙伴关系。', reversedMeaning: '关系中的不平衡。' },
  { id: 'cups-3', number: '3', name: '圣杯三', suit: 'Cups', symbol: '🍾', keywords: ['庆祝', '友谊', '喜悦'], uprightMeaning: '与所爱之人的庆祝。', reversedMeaning: '过度放纵或八卦。' },
  { id: 'cups-4', number: '4', name: '圣杯四', suit: 'Cups', symbol: '🤔', keywords: ['沉思', '冷漠', '重新评估'], uprightMeaning: '冥想和重新评估选择。', reversedMeaning: '新视角或动力。' },
  { id: 'cups-5', number: '5', name: '圣杯五', suit: 'Cups', symbol: '😢', keywords: ['失落', '悲伤', '失望'], uprightMeaning: '情感损失但希望仍在。', reversedMeaning: '恢复和接受。' },
  { id: 'cups-6', number: '6', name: '圣杯六', suit: 'Cups', symbol: '🎁', keywords: ['怀旧', '童年', '回忆'], uprightMeaning: '甜蜜的回忆和纯真。', reversedMeaning: '活在过去。' },
  { id: 'cups-7', number: '7', name: '圣杯七', suit: 'Cups', symbol: '☁️', keywords: ['选择', '幻觉', '幻想'], uprightMeaning: '许多选择但要小心幻觉。', reversedMeaning: '清晰或果断。' },
  { id: 'cups-8', number: '8', name: '圣杯八', suit: 'Cups', symbol: '🚶', keywords: ['撤退', '寻求', '过渡'], uprightMeaning: '离开不再服务你的东西。', reversedMeaning: '害怕继续前进。' },
  { id: 'cups-9', number: '9', name: '圣杯九', suit: 'Cups', symbol: '🥂', keywords: ['满足', '满意', '愿望'], uprightMeaning: '情感满足和愿望实现。', reversedMeaning: '自鸣得意或未实现的愿望。' },
  { id: 'cups-10', number: '10', name: '圣杯十', suit: 'Cups', symbol: '🌈', keywords: ['和谐', '家庭', '幸福'], uprightMeaning: '完美的情感满足和和谐。', reversedMeaning: '破裂的关系或不一致。' },
  { id: 'cups-page', number: 'P', name: '圣杯侍从', suit: 'Cups', symbol: '🐠', keywords: ['创造力', '直觉', '消息'], uprightMeaning: '创意灵感或情感消息。', reversedMeaning: '情感不成熟。' },
  { id: 'cups-knight', number: 'Kn', name: '圣杯骑士', suit: 'Cups', symbol: '🎭', keywords: ['浪漫', '魅力', '理想主义'], uprightMeaning: '浪漫的求婚和艺术追求。', reversedMeaning: '情绪化或不切实际的期望。' },
  { id: 'cups-queen', number: 'Q', name: '圣杯王后', suit: 'Cups', symbol: '🧜', keywords: ['同情', '直觉', '养育'], uprightMeaning: '深具直觉和同情的本性。', reversedMeaning: '情绪不稳定。' },
  { id: 'cups-king', number: 'K', name: '圣杯王', suit: 'Cups', symbol: '🔱', keywords: ['情感平衡', '智慧', '外交'], uprightMeaning: '情感成熟和明智的建议。', reversedMeaning: '情感操纵。' },
];

// Minor Arcana - Swords
const swords: TarotCard[] = [
  { id: 'swords-ace', number: 'A', name: '宝剑王牌', suit: 'Swords', symbol: '⚔️', keywords: ['清晰', '突破', '真理'], uprightMeaning: '心智清晰和突破的时刻。', reversedMeaning: '困惑或判断力模糊。' },
  { id: 'swords-2', number: '2', name: '宝剑二', suit: 'Swords', symbol: '🤐', keywords: ['犹豫', '僵局', '回避'], uprightMeaning: '艰难的决定或否认。', reversedMeaning: '做出决定或真相揭示。' },
  { id: 'swords-3', number: '3', name: '宝剑三', suit: 'Swords', symbol: '💔', keywords: ['心碎', '悲伤', '痛苦'], uprightMeaning: '心碎和情感痛苦。', reversedMeaning: '恢复和宽恕。' },
  { id: 'swords-4', number: '4', name: '宝剑四', suit: 'Swords', symbol: '🛌', keywords: ['休息', '恢复', '沉思'], uprightMeaning: '急需的休息和恢复。', reversedMeaning: '不安或倦怠。' },
  { id: 'swords-5', number: '5', name: '宝剑五', suit: 'Swords', symbol: '⚔️', keywords: ['冲突', '失败', '背叛'], uprightMeaning: '空洞胜利的冲突。', reversedMeaning: '弥补或继续前进。' },
  { id: 'swords-6', number: '6', name: '宝剑六', suit: 'Swords', symbol: '⛵', keywords: ['过渡', '继续前进', '旅行'], uprightMeaning: '向更平静的水域前进。', reversedMeaning: '抗拒变化。' },
  { id: 'swords-7', number: '7', name: '宝剑七', suit: 'Swords', symbol: '🥷', keywords: ['欺骗', '策略', '逃避'], uprightMeaning: '战略行动或欺骗。', reversedMeaning: '真相揭露或良心。' },
  { id: 'swords-8', number: '8', name: '宝剑八', suit: 'Swords', symbol: '🔗', keywords: ['限制', '困惑', '无力'], uprightMeaning: '自我施加的限制和恐惧。', reversedMeaning: '解放和新视角。' },
  { id: 'swords-9', number: '9', name: '宝剑九', suit: 'Swords', symbol: '😰', keywords: ['焦虑', '担忧', '噩梦'], uprightMeaning: '焦虑和精神痛苦。', reversedMeaning: '从焦虑中恢复。' },
  { id: 'swords-10', number: '10', name: '宝剑十', suit: 'Swords', symbol: '🗡️', keywords: ['谷底', '结束', '背叛'], uprightMeaning: '痛苦的结束但新开始在前。', reversedMeaning: '恢复和韧性。' },
  { id: 'swords-page', number: 'P', name: '宝剑侍从', suit: 'Swords', symbol: '🔎', keywords: ['好奇心', '沟通', '警惕'], uprightMeaning: '好奇的头脑和新想法。', reversedMeaning: '八卦或伤人的话语。' },
  { id: 'swords-knight', number: 'Kn', name: '宝剑骑士', suit: 'Swords', symbol: '⚡', keywords: ['行动', '逻辑', '果断'], uprightMeaning: '迅速行动和果断沟通。', reversedMeaning: '冲动或攻击性。' },
  { id: 'swords-queen', number: 'Q', name: '宝剑王后', suit: 'Swords', symbol: '❄️', keywords: ['独立', '清晰思考', '诚实'], uprightMeaning: '思维清晰的独立思考者。', reversedMeaning: '冷漠或苦涩。' },
  { id: 'swords-king', number: 'K', name: '宝剑国王', suit: 'Swords', symbol: '⚖️', keywords: ['权威', '智力', '真理'], uprightMeaning: '智力权威和真理寻求者。', reversedMeaning: '操纵或滥用权力。' },
];

// Minor Arcana - Pentacles
const pentacles: TarotCard[] = [
  { id: 'pentacles-ace', number: 'A', name: '星币王牌', suit: 'Pentacles', symbol: '💎', keywords: ['机会', '繁荣', '显化'], uprightMeaning: '新的财务或物质机会。', reversedMeaning: '失去的机会或缺乏计划。' },
  { id: 'pentacles-2', number: '2', name: '星币二', suit: 'Pentacles', symbol: '🔄', keywords: ['平衡', '适应性', '优先事项'], uprightMeaning: '平衡多个优先事项。', reversedMeaning: '不堪重负或时间管理不善。' },
  { id: 'pentacles-3', number: '3', name: '星币三', suit: 'Pentacles', symbol: '🏗️', keywords: ['团队合作', '协作', '技能'], uprightMeaning: '成功的合作和技能培养。', reversedMeaning: '缺乏团队合作或混乱。' },
  { id: 'pentacles-4', number: '4', name: '星币四', suit: 'Pentacles', symbol: '💰', keywords: ['安全', '控制', '保守'], uprightMeaning: '财务安全但可能占有欲强。', reversedMeaning: '贪婪或物质损失。' },
  { id: 'pentacles-5', number: '5', name: '星币五', suit: 'Pentacles', symbol: '⛪', keywords: ['困难', '贫困', '孤立'], uprightMeaning: '财务或精神上的困难。', reversedMeaning: '从困境中恢复。' },
  { id: 'pentacles-6', number: '6', name: '星币六', suit: 'Pentacles', symbol: '🤲', keywords: ['慷慨', '慈善', '平衡'], uprightMeaning: '慷慨和平衡的给予/接受。', reversedMeaning: '附加条件或不平等。' },
  { id: 'pentacles-7', number: '7', name: '星币七', suit: 'Pentacles', symbol: '🌱', keywords: ['投资', '耐心', '评估'], uprightMeaning: '长期投资有回报。', reversedMeaning: '不耐烦或缺乏回报。' },
  { id: 'pentacles-8', number: '8', name: '星币八', suit: 'Pentacles', symbol: '🔨', keywords: ['技能', '勤奋', '精通'], uprightMeaning: '对工艺和精通的奉献。', reversedMeaning: '缺乏专注或完美主义。' },
  { id: 'pentacles-9', number: '9', name: '星币九', suit: 'Pentacles', symbol: '🦚', keywords: ['丰盛', '奢华', '自给自足'], uprightMeaning: '物质和精神的丰盛。', reversedMeaning: '财务挫折或过度工作。' },
  { id: 'pentacles-10', number: '10', name: '星币十', suit: 'Pentacles', symbol: '🏛️', keywords: ['产', '财富', '家庭'], uprightMeaning: '长期成功和家庭财富。', reversedMeaning: '财务失败或家庭冲突。' },
  { id: 'pentacles-page', number: 'P', name: '星币侍从', suit: 'Pentacles', symbol: '📚', keywords: ['学习', '机会', '雄心'], uprightMeaning: '新的财务机会或学习。', reversedMeaning: '缺乏进展或拖延。' },
  { id: 'pentacles-knight', number: 'Kn', name: '星币骑士', suit: 'Pentacles', symbol: '🐢', keywords: ['效率', '例行', '责任'], uprightMeaning: '有条不紊和负责任的方法。', reversedMeaning: '无聊或工作狂倾向。' },
  { id: 'pentacles-queen', number: 'Q', name: '星币王后', suit: 'Pentacles', symbol: '🌺', keywords: ['实用', '养育', '繁荣'], uprightMeaning: '实用和养育的丰盛。', reversedMeaning: '财务不安全或忽视。' },
  { id: 'pentacles-king', number: 'K', name: '星币国王', suit: 'Pentacles', symbol: '🦁', keywords: ['成功', '财富', '领导力'], uprightMeaning: '财务成功和丰盛。', reversedMeaning: '贪婪或财务失败。' },
];

export const tarotDeck: TarotCard[] = [...majorArcana, ...wands, ...cups, ...swords, ...pentacles];

// Generate professional tarot readings
export function getTarotReading(
  spread: SpreadType,
  drawnCards: { card: TarotCard; isReversed: boolean }[],
  userQuestion?: string
): string {
  // For single card spread with a question, provide simple direct interpretation
  if (spread.cardCount === 1 && userQuestion && userQuestion.trim()) {
    const card = drawnCards[0];
    const cardMeaning = card.isReversed ? card.card.reversedMeaning : card.card.uprightMeaning;
    const orientation = card.isReversed ? '（逆位）' : '';
    
    return `🔮 你的问题：\n\n"${userQuestion}"\n\n📖 你抽到的牌：${card.card.name} ${orientation}\n\n${cardMeaning}\n\n💫 针对你的问题：\n\n${getSimpleQuestionGuidance(card.card, card.isReversed, userQuestion)}`;
  }
  
  // For three card spread with a question
  if (spread.cardCount === 3 && userQuestion && userQuestion.trim()) {
    const cardDescriptions = drawnCards
      .map((dc, i) => {
        const position = getPositionName(spread, i);
        const orientation = dc.isReversed ? '（逆位）' : '';
        return `${position}：${dc.card.name} ${orientation}\n${dc.isReversed ? dc.card.reversedMeaning : dc.card.uprightMeaning}`;
      })
      .join('\n\n');

    return `🔮 你的问题：\n\n"${userQuestion}"\n\n📖 你的三卡解读：\n\n${cardDescriptions}\n\n💫 综合解读：\n\n${getThreeCardQuestionGuidance(drawnCards, userQuestion)}`;
  }

  // For spreads with questions (twoChoice, pentagram, yesNo, venus, jobInterview)
  if (userQuestion && userQuestion.trim() && ['twoChoice', 'pentagram', 'yesNo', 'venus', 'jobInterview'].includes(spread.id)) {
    const cardDescriptions = drawnCards
      .map((dc, i) => {
        const position = getPositionName(spread, i);
        const orientation = dc.isReversed ? '（逆位）' : '';
        return `${position}：${dc.card.name} ${orientation}\n${dc.isReversed ? dc.card.reversedMeaning : dc.card.uprightMeaning}`;
      })
      .join('\n\n');

    return `🔮 你的问题：\n\n"${userQuestion}"\n\n📖 ${spread.name}解读：\n\n${cardDescriptions}\n\n💫 深度解析：\n\n${getSpreadQuestionGuidance(spread, drawnCards, userQuestion)}`;
  }

  // Default reading for other spreads
  const cardDescriptions = drawnCards
    .map((dc, i) => {
      const position = getPositionName(spread, i);
      const orientation = dc.isReversed ? '（逆位）' : '';
      return `${position}：${dc.card.name} ${orientation}\n${dc.isReversed ? dc.card.reversedMeaning : dc.card.uprightMeaning}`;
    })
    .join('\n\n');

  let reading = `${getSpreadIntro(spread)}\n\n${cardDescriptions}\n\n${getSpreadConclusion(spread, drawnCards)}`;

  return reading;
}

function getSimpleQuestionGuidance(card: TarotCard, isReversed: boolean, question: string): string {
  const keywords = card.keywords.slice(0, 3).join('、');
  const allKeywords = card.keywords.join('、');
  const meaning = isReversed ? card.reversedMeaning : card.uprightMeaning;
  
  if (isReversed) {
    return `当${card.name}以逆位的姿态出现在你面前时，它如同一面镜子，映照出你内心深处那些尚未被看见的角落。这张牌的能量被翻转，提醒你此刻需要以全新的视角来审视你的处境。

关键词——${allKeywords}——像是宇宙为你编织的密语，它们在暗示某种需要被打破的模式，或是某个需要重新调整的方向。

针对你所提出的问题，${card.name}逆位传递着一个重要的讯息：现在或许不是强行推进的时刻，而是需要停下来、向内探索的时机。你可能会发现，问题的答案并非在外界，而是在你自己的内心深处。有些事物需要被释放，有些执念需要被放下，有些旧有的信念需要被重新检视。

这张牌邀请你以柔软而非强硬的方式前进。它提醒你，有时候后退一步、换个角度，反而能看清更多的真相。宇宙正在通过这张牌告诉你：耐心等待适当的时机，同时做好内在的准备工作，这将会是你当下最重要的功课。

允许自己暂时不知道答案，允许自己在不确定中摸索，这本身就是一种勇气。当时机成熟时，道路自会清晰显现。`;
  } else {
    return `${card.name}以正位的姿态向你展现，如同黎明的第一缕曙光，为你的问题带来希望与指引。这张牌蕴含着积极的能量，它的出现并非偶然，而是宇宙对你此刻状态的回应。

关键词——${allKeywords}——像是一串充满力量的咒语，它们揭示了你当前最需要拥抱的品质与能量。这些特质不仅存在于牌面之中，更深深地根植在你的灵魂深处，等待着被唤醒、被认领。

针对你的提问，${card.name}传递着一个明确而温暖的讯息：你正走在正确的道路上。这张牌肯定你内心的直觉和判断，鼓励你相信自己的感受。它告诉你，此刻的你拥有足够的智慧和力量来面对眼前的情况。

这是一个充满可能性的时刻。牌面所呈现的能量，就像是宇宙为你准备的礼物，只要你愿意伸手接住。你或许会感到一股暖流涌入心底，那是来自更高维度的支持和祝福。顺应这股能量，允许它引领你前行。

相信，此刻发生的一切都有其深层的意义。相信，你的每一个选择都在编织着属于你的独特故事。相信，最好的结果正在向你靠近。${card.name}就是这份相信的见证，它在对你说：是的，你可以，现在就是最好的时机。`;
  }
}

function getThreeCardQuestionGuidance(drawnCards: { card: TarotCard; isReversed: boolean }[], question: string): string {
  const [past, present, future] = drawnCards;
  
  const pastOrientation = past.isReversed ? '逆位' : '正位';
  const presentOrientation = present.isReversed ? '逆位' : '正位';
  const futureOrientation = future.isReversed ? '逆位' : '正位';
  
  return `在时间的长河中，三张牌为你铺开了一幅完整的画卷。它们像是三颗串联的星辰，照亮你从过去走到现在、再通向未来的道路。

【过去的回响】
${past.card.name}（${pastOrientation}）承载着你的来处。它诉说着那些已经发生的故事——那些经历塑造了今天的你，那些记忆构建了你的根基。或许是甜蜜的，或许是苦涩的，但它们都是你生命拼图中不可或缺的一片。这些过往不是用来束缚你的枷锁，而是让你成长的养分。它们在提醒你：你是如何走到这一步的，你已经克服了什么，你从中学到了什么。

【当下的十字路口】
${present.card.name}（${presentOrientation}）定格在此时此刻，它是你正在经历的现实。这张牌揭示着你当前的状态、你面临的选择、你内心的挣扎或喜悦。它像是一面镜子，映照出你现在的真实处境。这是最关键的时刻，因为此刻的你拥有选择的力量。你既可以让过去的模式继续重复，也可以做出不同的决定，从而改写未来的剧本。现在，就是转折点。

【未来的召唤】
${future.card.name}（${futureOrientation}）指向即将展开的可能性。它并非宿命的预言，而是基于你当前状态和选择的一种趋势展现。这张牌在告诉你：如果你继续沿着现在的道路前行，你可能会抵达怎样的风景。它可能是鼓舞人心的，也可能是需要警惕的，但无论如何，它都赋予你提前准备、调整方向的机会。

【整体的启示】
三张牌连接起来，形成一个完整的故事线。你的问题不是孤立存在的，它根植于过去，显现于当下，延伸向未来。${past.card.name}的能量流入${present.card.name}，而${present.card.name}又孕育出${future.card.name}的可能。

这次解读邀请你用更宽广的视野来看待你的问题。不要只关注表面的答案，而要理解整个过程的意义。塔罗告诉你：生命是一场旅程，每个阶段都有其价值和目的。你现在所经历的，正是你灵魂成长所必需的课题。

允许过去成为智慧的源泉，把握现在的力量，以开放的心迎接未来。答案已经在这三张牌中显现，现在，轮到你用心去感受、去理解、去行动了。`;
}

function getSpreadQuestionGuidance(spread: SpreadType, drawnCards: { card: TarotCard; isReversed: boolean }[], question: string): string {
  const cardNames = drawnCards.map(dc => dc.card.name).join('、');
  
  // Spread-specific imagery-rich guidance
  if (spread.id === 'twoChoice') {
    const [pathA, pathB] = drawnCards;
    
    // Determine which path is more favorable
    const pathAScore = pathA.isReversed ? 0 : 1;
    const pathBScore = pathB.isReversed ? 0 : 1;
    const pathAMajor = pathA.card.id.startsWith('major') ? 1 : 0;
    const pathBMajor = pathB.card.id.startsWith('major') ? 1 : 0;
    const totalPathAScore = pathAScore + pathAMajor;
    const totalPathBScore = pathBScore + pathBMajor;
    
    let recommendation = '';
    if (totalPathAScore > totalPathBScore) {
      recommendation = `\n\n【塔罗的明确建议】\n\n综合牌面能量分析，道路A展现出更强的正面势能和成功可能性。${pathA.card.name}${pathA.isReversed ? '' : '正位'}为这条路注入了积极的能量，而道路B的${pathB.card.name}${pathB.isReversed ? '逆位' : ''}则显示出一些需要谨慎对待的因素。\n\n✨ **推荐选择：道路A**\n\n这不是说道路B完全不可行，而是从当前的能量流动和时机来看，道路A更有利于你的发展，更能带来和谐的结果。宇宙正在为道路A铺平道路。`;
    } else if (totalPathBScore > totalPathAScore) {
      recommendation = `\n\n【塔罗的明确建议】\n\n牌面清晰地指向了道路B。${pathB.card.name}${pathB.isReversed ? '' : '正位'}为这条路带来祝福和支持，而道路A的${pathA.card.name}${pathA.isReversed ? '逆位' : ''}则暗示着潜在的挑战或限制。\n\n✨ **推荐选择：道路B**\n\n虽然道路B可能不是你最初倾向的选择，但宇宙的智慧告诉你，这里蕴藏着更大的机遇和更适合你的发展。相信这个指引，勇敢地选择道路B。`;
    } else {
      recommendation = `\n\n【塔罗的明确建议】\n\n这是一个罕见的情况——两条道路展现出几乎相等的能量。${pathA.card.name}和${pathB.card.name}各有千秋，各有挑战。\n\n✨ **关键在于你的内心**\n\n从宇宙的角度看，这两个选择都是有效的。此时此刻，你的直觉比任何外在建议都更重要。静下心来，倾听你内在的声音——哪个选择让你感到更兴奋？更有活力？更符合你的价值观？答案就在那里。`;
    }
    
    return `你的问题"${question}"将你带到了人生的分岔路口。让我们深入解读这两张牌，为你的选择提供清晰、具体的指引。

【道路A的全貌：${pathA.card.name}${pathA.isReversed ? '逆位' : '正位'}】

${pathA.isReversed ? 
  `这条路被逆位的${pathA.card.name}所笼罩，像是一片迷雾中的小径。${pathA.card.reversedMeaning}\n\n如果你选择道路A，你需要准备好面对：\n• 更多的不确定性和变数\n• 可能的延迟或阻碍\n• 需要额外的耐心和努力\n• 事情可能不如表面所见\n\n这不是说道路A不可行，而是提醒你：这条路需要更谨慎的态度和更充分的准备。你可能需要投入更多的时间和资源来克服困难。` 
  : 
  `${pathA.card.name}正位为道路A铺上了金色的光芒。${pathA.card.uprightMeaning}\n\n选择道路A，你将获得：\n• 相对顺利的发展过程\n• 宇宙能量的支持和助力\n• ${pathA.card.keywords.slice(0, 3).join('、')}的品质加持\n• 事情会按照积极的方向展开\n\n这条路展现出清晰的方向和正面的能量。你的努力会得到回报，你的付出会有收获。`
}

【道路B的真相：${pathB.card.name}${pathB.isReversed ? '逆位' : '正位'}】

${pathB.isReversed ? 
  `逆位的${pathB.card.name}为道路B投下了阴影。${pathB.card.reversedMeaning}\n\n选择道路B可能意味着：\n• 隐藏的困难或未知的风险\n• 基于不完整信息的决定\n• 时机还不够成熟\n• 需要重新评估这个方向\n\n这条路可能看起来吸引人，但实际走起来会遇到更多意外。如果坚持这条路，你需要花费更多精力来处理突发状况。` 
  : 
  `道路B在${pathB.card.name}正位的照耀下显得格外诱人。${pathB.card.uprightMeaning}\n\n选择道路B，你将体验：\n• ${pathB.card.keywords.slice(0, 3).join('、')}的正面能量\n• 与你的目标和价值观的共振\n• 顺畅的能量流动\n• 积极的发展趋势\n\n这条路承载着深刻的意义和美好的前景。每一步都会让你更接近真实的自己和你的愿望。`
}
${recommendation}

【实践指引】

在做出最终决定之前：
1. **重新审视动机** - 每个选择背后，你真正想要的是什么？
2. **想象未来场景** - 闭上眼睛，想象自己走在每条路上，注意你的感受
3. **倾听身体** - 哪个选择让你感到轻松？哪个让你紧张？身体不会撒谎
4. **征询意见** - 和信任的人讨论，但最终决定权在你手中
5. **设定时限** - 给自己一个明确的决策时间，避免无限期拖延

记住：无论选择哪条路，这都是你的人生旅程。每个选择都会带来学习和成长。塔罗为你点亮了灯，但走路的人是你自己。相信你的智慧，勇敢地做出选择，然后全力以赴！`;
  }
  
  if (spread.id === 'pentagram') {
    return `五芒星在古老的神秘学中代表着宇宙的完整性——灵、风、火、水、土五大元素的和谐统一。当这五张牌为你的问题排列成星形时，它们揭示的不仅仅是表面的答案，更是一个多维度的真相拼图。

【灵之维度：${drawnCards[0].card.name}】
这张牌触及你灵魂的最深处。它在诉说你的精神状态、你的信仰、你内在的光。${drawnCards[0].isReversed ? '逆位的能量提醒你，你与自己的灵魂连接可能出现了某种阻塞。是时候重新找回那份内在的宁静了。' : '这股正位的能量是积极的，说明你的精神世界处于良好的状态，你的内在指引正清晰地为你导航。'}

【风之维度：${drawnCards[1].card.name}】
风代表思想、交流和理智。${drawnCards[1].card.name}揭示着你的思维模式和沟通方式。${drawnCards[1].isReversed ? '或许你的思绪纷乱，或许你的表达不够清晰。这张牌邀请你静下心来，整理思绪。' : '你的头脑清醒，你的表达有力。这是善用智慧、与他人交流的好时机。'}

【火之维度：${drawnCards[2].card.name}】
火是激情、行动和创造力的象征。${drawnCards[2].card.name}显现你的动力所在。${drawnCards[2].isReversed ? '你的热情可能正在消退，或者你的行动遇到了阻碍。重新点燃内心的火焰，找回那份渴望。' : '你充满活力，你的创造力正在燃烧。这股能量推动你向前，让你敢于追梦。'}

【水之维度：${drawnCards[3].card.name}】
水流过情感、直觉和深层意识。${drawnCards[3].card.name}映照你的情感世界。${drawnCards[3].isReversed ? '你的情绪可能被压抑，或者你的直觉被忽视。允许自己感受，允许眼泪流淌，允许心灵说话。' : '你的情感流动自如，你的直觉敏锐。相信你的感觉，它们正在为你指引方向。'}

【土之维度：${drawnCards[4].card.name}】
土扎根于物质、实际和稳定。${drawnCards[4].card.name}揭示你在现实层面的状况。${drawnCards[4].isReversed ? '你的现实基础可能不够稳固，财务或物质方面需要更多关注。脚踏实地，一步一步来。' : '你在物质层面是稳定的，你的努力正在结出果实。继续保持这份务实和勤奋。'}

【五元和鸣】
这五个维度不是孤立的，它们相互影响、彼此支持。当灵、风、火、水、土达到平衡时，你就处于最和谐的状态。观察这五张牌，看看哪个元素最强，哪个元素需要更多滋养。你的问题的答案，就藏在这五大元素的平衡之中。

宇宙正在通过这个古老的智慧符号对你说话。倾听，感受，然后采取行动。`;
  }
  
  if (spread.id === 'yesNo') {
    const card = drawnCards[0];
    const answer = card.isReversed ? '谨慎对待，倾向否定' : '积极信号，倾向肯定';
    const cardKeywords = card.card.keywords.join('、');
    
    return `你向塔罗提出了一个需要明确答案的问题："${question}"。让${card.card.name}为你揭示宇宙的回应。

【牌面的声音】

${card.card.name}${card.isReversed ? '以逆位的姿态' : '正位'}向你展现，带着${cardKeywords}的能量。

${card.isReversed ? 
  `${card.card.reversedMeaning}\n\n这不是一个简单的"不"，而是一个充满智慧的提醒：**现在可能不是最佳时机**。\n\n可能的原因：\n• 某些条件还未成熟\n• 存在你没有看到的隐藏因素\n• 需要先完成一些准备工作\n• 时机需要再等待\n\n逆位的${card.card.name}在温柔地告诉你："等一等，再看看，不要急。"` 
  : 
  `${card.card.uprightMeaning}\n\n这不是一个绝对的"是"，而是一个充满希望的暗示：**宇宙的能量正在支持你**。\n\n正面信号包括：\n• 条件正在成熟\n• 时机相对有利\n• 你的愿望有很大实现可能\n• 能量流动顺畅\n\n正位的${card.card.name}在鼓励你："是的，继续前进，宇宙支持你。"`
}

【针对你的具体问题】

让我们直接回答："${question}"

${card.isReversed ? 
  `**塔罗的回答倾向于：暂时不宜 / 需要谨慎**\n\n这并不意味着永远不可能，而是在说：此刻不是最好的时机。\n\n**建议你采取的行动：**\n\n1. **暂缓计划** - 推迟执行，给自己更多准备时间\n2. **深入调查** - 重新评估所有相关因素，确保没有遗漏重要信息\n3. **寻求建议** - 咨询有经验的人或专业人士的意见\n4. **保持耐心** - 相信"等待"的智慧，好事需要时间酝酿\n5. **做好准备** - 利用这段时间完善你的计划和能力\n\n**重要提醒：** 当真正的时机到来时，你会清楚地感觉到的。现在，耐心和准备就是你最好的策略。那个"是"的答案可能只是需要更多的时间来显现。` 
  : 
  `**塔罗的回答倾向于：是的 / 可以尝试**\n\n宇宙正在为你开启绿灯，各项条件已经基本就位。\n\n**建议你采取的行动：**\n\n1. **相信判断** - 你的决定是正确的，信任自己的直觉\n2. **把握时机** - 现在是行动的好时候，机不可失\n3. **充满信心** - 带着勇气和决心采取行动\n4. **保持开放** - 相信一切会按照最好的方式展开\n5. **积极行动** - 光有"是"的答案还不够，需要你的努力配合\n\n**重要提醒：** "是"的答案不代表不需要努力或不会遇到挑战。它意味着：如果你付出行动和努力，成功的可能性很大。宇宙支持你，但你仍需要承担自己的责任。`
}

【最终答案】

🔮 **针对"${question}"，塔罗的答案是：${answer}**

${card.isReversed ? 
  `这个"谨慎"的信号是宇宙对你的保护。它在帮你避开可能的陷阱、错误的时机或不成熟的选择。\n\n不要把"否定"看作失败或拒绝，而是看作一个"重新定向"的机会。也许有更好的路径正在为你准备，也许你需要先成长到某个阶段才能真正把握这个机会。\n\n相信这个指引，给自己更多的时间和空间。当条件成熟时，答案自然会变成"是"。` 
  : 
  `这个"肯定"的信号是宇宙对你的鼓励和祝福。它在告诉你：你走在正确的道路上，你的选择是明智的，继续前进吧！\n\n但请记住，"是"不是一张免费通行证。它是一个邀请，邀请你带着信心和努力去创造你想要的结果。宇宙已经为你打开了门，但你需要自己走进去。\n\n相信这个指引，勇敢地迈出下一步。你已经得到了支持，现在轮到你去实现它了。`
}

**最后的智慧：** 塔罗展示的是能量和趋势，而不是铁板钉钉的命运。你的选择、你的努力、你的态度，都会影响最终的结果。这张牌给你的是方向和智慧，而不是束缚。

无论答案是"是"还是"否"，你都有能力应对接下来的一切。带着这份清晰和信心，做出最适合自己的决定吧！✨`;
  }
  
  if (spread.id === 'venus') {
    const positiveCount = drawnCards.filter(dc => !dc.isReversed).length;
    
    return `维纳斯，爱与美的女神，听到了你的问题："${question}"。她派出六张牌，从六个维度为你揭示答案，带你进入一场关于爱、美与和谐的深度对话。

【爱情生活：${drawnCards[0].card.name}${drawnCards[0].isReversed ? '逆位' : '正位'}】

${drawnCards[0].isReversed ? 
  `逆位的${drawnCards[0].card.name}揭示你的爱情生活目前正经历一些波折或停滞期。${drawnCards[0].card.reversedMeaning}\n\n**当前状态：** 你可能感到孤独、失望，或者现有关系遇到了挑战。爱的能量似乎被阻塞了。\n\n**疗愈建议：** 这只是暂时的阴霾，不是永恒的状态。是时候疗愈过去的伤痛，放下不适合你的关系模式，为真正的爱腾出空间。学会先爱自己，才能真正接受别人的爱。` 
  : 
  `正位的${drawnCards[0].card.name}为你的爱情生活带来美好的消息！${drawnCards[0].card.uprightMeaning}\n\n**当前状态：** 爱的能量正在你的生命中流动。无论你单身还是有伴，这都是一个充满希望的时期。\n\n**未来展望：** 单身的你可能即将遇到心动的对象，有伴的你可能会与伴侣进入更深的连接。敞开你的心，接受爱的到来。`
}

【浪漫：${drawnCards[1].card.name}${drawnCards[1].isReversed ? '逆位' : '正位'}】

${drawnCards[1].isReversed ? 
  `${drawnCards[1].card.name}逆位暗示你的生活可能缺乏浪漫和情趣。${drawnCards[1].card.reversedMeaning}\n\n**问题根源：** 日常琐碎消磨了激情，实际压力掩盖了浪漫。你可能已经很久没有做过让自己心动的事了。\n\n**改善方案：** 浪漫不是奢侈品，而是滋养心灵的必需品。为自己创造浪漫时刻：可以是一束花、一顿烛光晚餐、一次说走就走的旅行，或仅仅是在星空下的漫步。重新点燃生活的诗意。` 
  : 
  `${drawnCards[1].card.name}正位为你的生活增添了浪漫的色彩！${drawnCards[1].card.uprightMeaning}\n\n**你的优势：** 你懂得享受生活中的美好时刻，你知道如何创造浪漫的氛围。这份品质让你的生活充满诗意。\n\n**吸引力法则：** 这股浪漫的能量不仅滋养你自己，更会吸引那些同样懂得欣赏美好的人。继续保持这份对浪漫的敏感和追求。`
}

【美：${drawnCards[2].card.name}${drawnCards[2].isReversed ? '逆位' : '正位'}】

${drawnCards[2].isReversed ? 
  `逆位的${drawnCards[2].card.name}显示你可能忽视了生活中的美，或对自己的外在形象缺乏自信。${drawnCards[2].card.reversedMeaning}\n\n**内在障碍：** 你可能陷入过度自我批判，看不到自己的美丽和独特。完美主义让你忘记了欣赏自己。\n\n**蜕变之路：** 美不仅存在于完美的外表，更存在于真实的自我表达中。开始欣赏你自己——你的笑容、你的眼神、你的气质。从内而外地绽放，才是真正的美。` 
  : 
  `${drawnCards[2].card.name}正位让你的美丽由内而外地散发！${drawnCards[2].card.uprightMeaning}\n\n**你的光芒：** 你懂得欣赏美，也懂得创造美。你的审美品味、你的气质、你的魅力，都在吸引着周围的人。\n\n**继续发光：** 继续培养这份对美的敏感。无论是穿衣打扮、家居布置，还是生活方式，都让美成为你的签名。你本身就是美的化身。`
}

【创造力：${drawnCards[3].card.name}${drawnCards[3].isReversed ? '逆位' : '正位'}】

${drawnCards[3].isReversed ? 
  `${drawnCards[3].card.name}逆位暗示你的创造力可能被阻塞了。${drawnCards[3].card.reversedMeaning}\n\n**当前困境：** 你可能感到灵感枯竭，或者害怕表达自己的创意。自我怀疑让你不敢尝试新事物。\n\n**解锁创造力：** 创造力是你与生俱来的能力，它从未真正离开，只是暂时被埋藏。尝试新的爱好、不要害怕"不完美"、给自己玩耍的空间。让创造的能量重新在你的生命中流动。` 
  : 
  `${drawnCards[3].card.name}正位释放你的创造潜能！${drawnCards[3].card.uprightMeaning}\n\n**你的天赋：** 你充满灵感和创意，你的想法独特而有价值。你能够在平凡中看到不平凡，在日常中创造艺术。\n\n**如何运用：** 无论是艺术创作、工作项目，还是日常生活的安排，你都能注入创新和美感。相信你的创造力，大胆地表达出来。你的独特视角就是你的超能力。`
}

【价值观：${drawnCards[4].card.name}${drawnCards[4].isReversed ? '逆位' : '正位'}】

${drawnCards[4].isReversed ? 
  `逆位的${drawnCards[4].card.name}揭示你的价值观可能正在经历混乱或冲突。${drawnCards[4].card.reversedMeaning}\n\n**核心问题：** 你可能不确定什么对自己真正重要，或者你的行为与你的价值观不一致。外界的声音盖过了内心的声音。\n\n**重建价值观：** 这是一个重新审视的机会。问自己：什么是我生命中最珍贵的？我想成为什么样的人？当你的选择与价值观对齐时，内心的和平自然会到来。写下你的核心价值观，并用它们指导你的决定。` 
  : 
  `${drawnCards[4].card.name}正位显示你的价值观清晰而坚定！${drawnCards[4].card.uprightMeaning}\n\n**你的根基：** 你知道什么对自己重要，你的选择反映了你的核心信念。这份清晰赋予你力量和方向。\n\n**活出真我：** 在一个充满干扰的世界里，能够坚守自己的价值观是一种勇气和智慧。继续活出你的价值观，成为真实的自己。这会吸引志同道合的人进入你的生活。`
}

【和谐：${drawnCards[5].card.name}${drawnCards[5].isReversed ? '逆位' : '正位'}】

${drawnCards[5].isReversed ? 
  `${drawnCards[5].card.name}逆位暗示你的生活或关系中存在一些不和谐。${drawnCards[5].card.reversedMeaning}\n\n**失衡表现：** 可能是内在的冲突、与他人的摩擦，或者工作与生活的失衡。不和谐消耗着你的能量。\n\n**寻找平衡：** 不和谐不是终点，而是一个信号。找出失衡的根源：是需要设立界限？是需要沟通？还是需要放下？疗愈破裂的关系，或者勇敢地放下那些无法和谐共处的人或事。和谐是你值得拥有的状态。` 
  : 
  `${drawnCards[5].card.name}正位为你的生活带来和谐的能量！${drawnCards[5].card.uprightMeaning}\n\n**你的状态：** 你的内在是平和的，你的关系是和谐的，你的生活各个方面达到了美好的平衡。这是一个珍贵的状态。\n\n**保持和谐：** 继续培养这份和谐。定期检视你的生活各个领域，及时调整失衡的部分。和谐不是一劳永逸的，而是需要持续维护的。让它成为你生命的底色。`
}

【维纳斯的综合讯息】

针对你的问题"${question}"，维纳斯通过这六张牌为你描绘出一幅完整的图景。

**整体评估：**

${positiveCount >= 4 ? 
  `🌟 **你是幸运的！** 六张牌中有${positiveCount}张正位，这意味着维纳斯的能量正强烈地支持你。在爱、美、和谐的道路上，你走得很好。那${6 - positiveCount}张逆位的牌只是小小的提醒，告诉你还有哪些地方可以优化。总体而言，你正活在维纳斯的祝福之中。\n\n**你的优势领域：** ${drawnCards.filter(dc => !dc.isReversed).map((dc, i) => ['爱情生活', '浪漫', '美', '创造力', '价值观', '和谐'][drawnCards.indexOf(dc)]).join('、')}\n\n**继续发扬：** 这些领域是你的闪光点，它们为你的生活带来喜悦和满足。继续在这些方面投入能量，它们会成为你吸引更多美好的磁石。` 
  : positiveCount <= 2 ?
  `⚠️ **成长的召唤** - 六张牌中有${6 - positiveCount}张逆位，这是一个温柔的警钟。维纳斯在告诉你：你在爱、美、和谐的领域需要更多的关注和疗愈。\n\n**需要滋养的领域：** ${drawnCards.filter(dc => dc.isReversed).map((dc, i) => ['爱情生活', '浪漫', '美', '创造力', '价值观', '和谐'][drawnCards.indexOf(dc)]).join('、')}\n\n**但不要灰心：** 每张逆位的牌都是一个成长的机会。当你疗愈了这些领域，你将绽放出前所未有的光芒。这是你的转变之旅的起点。` 
  : 
  `⚖️ **平衡的状态** - 你的牌面呈现出一种平衡：${positiveCount}张正位，${6 - positiveCount}张逆位。有光明也有阴影，有优势也有挑战。\n\n**这正是生命的真实模样：** 没有人在所有方面都完美。维纳斯在告诉你：接纳自己的所有面向，在不完美中寻找美，在挑战中发现成长的机会。\n\n**前进方向：** 发扬你的优势（${drawnCards.filter(dc => !dc.isReversed).map((dc, i) => ['爱情', '浪漫', '美感', '创造力', '价值观', '和谐'][drawnCards.indexOf(dc)]).join('、')}），同时滋养需要关注的领域（${drawnCards.filter(dc => dc.isReversed).map((dc, i) => ['爱情', '浪漫', '美感', '创造力', '价值观', '和谐'][drawnCards.indexOf(dc)]).join('、')}）。`
}

**行动计划：**

1. **本周任务** - 选择一个逆位的领域，采取一个小小的改善行动
2. **每日练习** - 每天至少做一件美好的事情滋养自己
3. **关系投资** - 主动表达爱和感激，修复需要疗愈的关系
4. **美的仪式** - 在生活中有意识地创造美的时刻
5. **价值对齐** - 检查你的选择是否反映了你的核心价值观

带着维纳斯的智慧和祝福，去爱、去创造、去追求美和和谐吧。你值得拥有生命中所有美好的事物！💖✨`;
  }
  
  if (spread.id === 'jobInterview') {
    const advantageKeywords = drawnCards[0].card.keywords.join('、');
    const challengeKeywords = drawnCards[1].card.keywords.join('、');
    const interviewerKeywords = drawnCards[2].card.keywords.join('、');
    
    return `职业面试不仅仅是一场技能的展示，更是一次能量的交换。当你坐在面试官对面时，有形的是你的简历和回答，无形的是你的气场和潜力。塔罗帮助你看清这场面试的多个维度，让你既有准备，又充满信心。

【你的优势：${drawnCards[0].card.name}】
这张牌揭示你在这次面试中最大的优势所在。${drawnCards[0].isReversed ? '虽然是逆位，但这不代表你没有优势，而是提醒你：你的优势可能被你自己忽视了，或者你需要用不同的方式来展现它。挖掘你的潜能，找到那个独特的闪光点。' : `正位的能量非常积极！你的优势清晰可见，这是你的王牌。在面试中，自信地展现${drawnCards[0].card.name}所代表的品质——${advantageKeywords}。`}

【你的挑战：${drawnCards[1].card.name}】
每个机会都伴随着挑战，而${drawnCards[1].card.name}正是你需要特别注意的地方。${drawnCards[1].isReversed ? '逆位的挑战可能更加隐蔽，它潜藏在你的潜意识中。也许是某种自我设限的信念，也许是你还没有意识到的短板。提前识别它，就能更好地应对。' : `这个挑战是明确的，好消息是你可以提前准备。针对${drawnCards[1].card.name}所代表的领域——${challengeKeywords}——做好功课，把劣势变成突破口。`}

【面试官的视角：${drawnCards[2].card.name}】
这张牌非常关键，它让你从对方的角度看问题。面试官会如何看待你？他们在寻找什么？${drawnCards[2].isReversed ? '逆位暗示可能存在某种误解或沟通障碍。面试官可能不会立刻看到你的价值，你需要更主动地展现自己，消除任何可能的误会。' : `面试官的视角是正面的！他们能够看到你的潜力和价值。${drawnCards[2].card.name}告诉你，你身上的${interviewerKeywords}正是他们所欣赏的。`}

【结果展望：${drawnCards[3].card.name}】
最后，${drawnCards[3].card.name}为你展示可能的结果趋势。${drawnCards[3].isReversed ? '逆位的结果并非意味着失败，而是在说：这个结果可能不会如你期待的那样直接，或者它会以不同的形式呈现。保持开放的心态，有时候一个看似的"失败"反而是通向更好机会的桥梁。' : `结果的能量是积极的！${drawnCards[3].card.name}正位预示着正面的发展。这可能是一个offer，也可能是一次宝贵的经验，无论如何，这次面试都会为你带来价值。`}

【整体策略】
综合这四张牌，你的策略应该是：
- 充分发挥${drawnCards[0].card.name}所代表的优势
- 提前准备应对${drawnCards[1].card.name}所指出的挑战
- 从${drawnCards[2].card.name}的角度调整你的表达方式
- 以${drawnCards[3].card.name}所展现的态度面对结果

记住，面试是双向选择。你在评估公司的同时，公司也在评估你。这四张牌给了你内部情报，让你在这场对话中更加从容、更加真实、更加有力。

深呼吸，整理仪容，带着塔罗的祝福，勇敢地迎接这次机会。无论结果如何，你都在成长，你都在进步。你已经做好了准备！`;
  }
  
  // Fallback for any other spread
  return `当${spread.name}的牌阵在你面前展开，每张牌都像是一颗星星，共同组成了一个指引你的星座。${cardNames}，这些名字不是偶然出现的，它们携带着宇宙的讯息，为你的问题带来多角度的答案。

每张牌都有其独特的位置和意义，它们不是孤立存在的，而是相互关联、彼此呼应的。正如生命中的每个事件都不是偶然，这些牌的组合也揭示着更深层的模式和真相。

${drawnCards.some(dc => dc.isReversed) ? '其中有逆位的牌，它们在提醒你注意那些被忽视的角落，那些需要被疗愈或调整的地方。逆位不是负面，而是一个信号：这里需要你的关注。' : '所有的牌都是正位，这是一个非常积极的信号！能量流动顺畅，你正走在正确的道路上。'}

针对你的问题，${spread.name}展现了一个完整的视角。从不同的角度审视同一个问题，你会发现原来答案一直都在，只是需要正确的方式来揭示它。

现在，是时候整合这些信息，将它们应用到你的实际生活中了。塔罗给你智慧，但真正的力量在于你如何运用这些智慧。每张牌都是一个建议，每个建议都值得被认真对待。

相信这次解读带给你的启发。更重要的是，相信你自己内在的智慧。塔罗只是一面镜子，真正的答案，一直都在你的心中。`;
}

function getPositionName(spread: SpreadType, index: number): string {
  const positionNames: Record<string, string[]> = {
    single: ['你的洞察'],
    three: ['过去', '现在', '未来'],
    twoChoice: ['道路A', '道路B'],
    pentagram: ['灵', '风', '火', '水', '土'],
    pastLife: ['前世影响', '今生联结', '业力课题', '灵魂目的'],
    yesNo: ['答案'],
    interpersonal: ['你', '关系', '对方'],
    futureLover: ['当前状态', '挑战', '机会', '对方特质', '结果'],
    venus: ['爱情生活', '浪漫', '美', '创造力', '价值观', '和谐'],
    jobInterview: ['你的优势', '挑战', '面试官视角', '结果'],
  };

  const names = positionNames[spread.id] || [`位置${index + 1}`];
  return names[index] || `位置${index + 1}`;
}

function getSpreadIntro(spread: SpreadType): string {
  const intros: Record<string, string> = {
    single: '🔮 你的单卡解读：\n\n这张牌蕴含着你当前情况的关键察。',
    three: '🔮 你的三卡解读：\n\n这个牌阵揭示了从过去到未来的旅程。',
    twoChoice: '🔮 你的二择一解读：\n\n这些牌照亮了你面前的两条可能道路。',
    pentagram: '🔮 你的五芒星解读：\n\n五大元素揭示全面指引。',
    pastLife: '🔮 你的前世今生解读：\n\n探索连接你灵魂旅程的业力之线。',
    yesNo: '🔮 你的是否解读：\n\n牌阵为你的问题提供明确指引。',
    interpersonal: '🔮 你的人际关系解读：\n\n理解你与他人之间的动态关系。',
    futureLover: '🔮 你的未来恋人解读：\n\n洞察你的浪漫命运。',
    venus: '🔮 你的维纳斯解读：\n\n探索生命中的爱、美与和谐。',
    jobInterview: '🔮 你的面试解读：\n\n为你的职业机会提供指引。',
  };

  return intros[spread.id] || '🔮 你的塔罗解读：';
}

function getSpreadConclusion(spread: SpreadType, drawnCards: { card: TarotCard; isReversed: boolean }[]): string {
  const hasMajorArcana = drawnCards.some((dc) => dc.card.id.startsWith('major'));
  const majorNote = hasMajorArcana
    ? '\n\n✨ 注意：大阿卡纳牌表示重要的人生事件或灵性课题。'
    : '';

  const spreadAdvice: Record<string, string> = {
    single: '冥想这张牌的信息，相信你的直觉来应用它的智慧。',
    three: '思考你的过去如何影响现在，以及你当下的选择如何塑造未来。',
    twoChoice: '仔细权衡两条道路。相信你的直觉引导你做出正确的选择。',
    pentagram: '这五个方面共同作用——平衡它们以实现生命的和谐。',
    pastLife: '你的灵魂携带着过去的智慧。在前进时尊重这些课题。',
    yesNo: '相信这个指引，但记住你的自由意志最终塑造你的命运。',
    interpersonal: '理解这些视角将帮助你以智慧驾驭这段关系。',
    futureLover: '通过完善自己来准备你的心。爱会找到准备好的人。',
    venus: '拥抱美、创造力和爱的所有形式，丰富你的生命。',
    jobInterview: '充分准备，相信你的能力，让真实的自己闪耀。',
  };

  return `💫 指引：\n\n${spreadAdvice[spread.id] || '相信牌阵所揭示的智慧。'}${majorNote}`;
}