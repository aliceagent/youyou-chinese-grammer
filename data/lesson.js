/**
 * Canonical content for the 又……又…… lesson.
 * Timings measured from assets/video/lesson.mp4 by audio cross-correlation.
 */

export const meta = {
  pattern: '又……又……',
  py: 'yòu… yòu…',
  en: 'both… and…',
  hsk: 3,
  videoDuration: 113.43
};

/** L = Linlin (female voice), X = Xiaowei (male voice) */
export const sentences = [
  { id: 'a01', sp: 'L', zh: '今天，我们一起学“又……又……”。', py: 'jīn tiān, wǒ men yī qǐ xué "yòu… yòu…".', en: 'Today, let’s learn "yòu… yòu…" together.', start: 5.95, end: 9.11, scene: 'intro' },
  { id: 'a02', sp: 'X', zh: '看图，你会很快明白。', py: 'kàn tú, nǐ huì hěn kuài míng bai.', en: 'Look at the pictures — you’ll understand quickly.', start: 9.91, end: 12.66, scene: 'intro' },
  { id: 'a03', sp: 'L', zh: '你看，这块西瓜又大又甜。', py: 'nǐ kàn, zhè kuài xī guā yòu dà yòu tián.', en: 'Look, this piece of watermelon is both big and sweet.', start: 14.35, end: 17.34, scene: 'melon' },
  { id: 'a04', sp: 'X', zh: '我的柠檬又小又酸。', py: 'wǒ de níng méng yòu xiǎo yòu suān.', en: 'My lemon is both small and sour.', start: 18.14, end: 20.79, scene: 'melon' },
  { id: 'a05', sp: 'L', zh: '这杯茶又热又香。', py: 'zhè bēi chá yòu rè yòu xiāng.', en: 'This cup of tea is both hot and fragrant.', start: 22.49, end: 24.93, scene: 'drinks' },
  { id: 'a06', sp: 'X', zh: '这杯果汁又凉又甜。', py: 'zhè bēi guǒ zhī yòu liáng yòu tián.', en: 'This glass of juice is both cold and sweet.', start: 25.73, end: 28.41, scene: 'drinks' },
  { id: 'a07', sp: 'L', zh: '这只小猫又安静又可爱。', py: 'zhè zhī xiǎo māo yòu ān jìng yòu kě ài.', en: 'This kitten is both quiet and cute.', start: 30.11, end: 33.03, scene: 'pets' },
  { id: 'a08', sp: 'X', zh: '这只小狗又快又有精神。', py: 'zhè zhī xiǎo gǒu yòu kuài yòu yǒu jīng shen.', en: 'This puppy is both fast and full of energy.', start: 33.82, end: 36.81, scene: 'pets' },
  { id: 'a09', sp: 'L', zh: '这个红书包又轻又方便。', py: 'zhè ge hóng shū bāo yòu qīng yòu fāng biàn.', en: 'This red backpack is both light and convenient.', start: 38.51, end: 41.33, scene: 'bags' },
  { id: 'a10', sp: 'X', zh: '这个大箱子又重又不方便。', py: 'zhè ge dà xiāng zi yòu zhòng yòu bù fāng biàn.', en: 'This big suitcase is both heavy and inconvenient.', start: 42.13, end: 45.05, scene: 'bags' },
  { id: 'a11', sp: 'X', zh: '这个汤又热又辣。', py: 'zhè ge tāng yòu rè yòu là.', en: 'This soup is both hot and spicy.', start: 46.75, end: 48.95, scene: 'food' },
  { id: 'a12', sp: 'L', zh: '这个冰淇淋又凉又甜。', py: 'zhè ge bīng qí lín yòu liáng yòu tián.', en: 'This ice cream is both cold and sweet.', start: 49.74, end: 52.42, scene: 'food' },
  { id: 'a13', sp: 'L', zh: '这条街又长又热闹。', py: 'zhè tiáo jiē yòu cháng yòu rè nao.', en: 'This street is both long and lively.', start: 54.12, end: 56.70, scene: 'places' },
  { id: 'a14', sp: 'X', zh: '这个公园又大又安静。', py: 'zhè ge gōng yuán yòu dà yòu ān jìng.', en: 'This park is both big and quiet.', start: 58.40, end: 60.98, scene: 'places' },
  { id: 'a15', sp: 'X', zh: '她又会唱歌又会跳舞。', py: 'tā yòu huì chàng gē yòu huì tiào wǔ.', en: 'She can both sing and dance.', start: 62.68, end: 65.26, scene: 'skills' },
  { id: 'a16', sp: 'L', zh: '他又会做饭又会画画。', py: 'tā yòu huì zuò fàn yòu huì huà huà.', en: 'He can both cook and draw.', start: 66.06, end: 68.74, scene: 'skills' },
  { id: 'a17', sp: 'L', zh: '星期天，我又运动又看书。', py: 'xīng qī tiān, wǒ yòu yùn dòng yòu kàn shū.', en: 'On Sunday, I both exercise and read.', start: 70.43, end: 73.35, scene: 'daily' },
  { id: 'a18', sp: 'X', zh: '我又做饭又打扫房间。', py: 'wǒ yòu zuò fàn yòu dǎ sǎo fáng jiān.', en: 'I both cook and clean the room.', start: 74.15, end: 76.83, scene: 'daily' },
  { id: 'a19', sp: 'L', zh: '哪个东西又大又甜？', py: 'nǎ ge dōng xi yòu dà yòu tián?', en: 'Which thing is both big and sweet?', start: 78.53, end: 81.21, scene: 'quiz1' },
  { id: 'a20', sp: 'X', zh: '西瓜又大又甜。', py: 'xī guā yòu dà yòu tián.', en: 'The watermelon is both big and sweet.', start: 83.30, end: 85.64, scene: 'quiz1' },
  { id: 'a21', sp: 'X', zh: '什么地方又大又安静？', py: 'shén me dì fang yòu dà yòu ān jìng?', en: 'What place is both big and quiet?', start: 87.34, end: 89.85, scene: 'quiz2' },
  { id: 'a22', sp: 'L', zh: '公园又大又安静。', py: 'gōng yuán yòu dà yòu ān jìng.', en: 'The park is both big and quiet.', start: 91.95, end: 94.46, scene: 'quiz2' },
  { id: 'a23', sp: 'L', zh: '谁又会唱歌又会跳舞？', py: 'shéi yòu huì chàng gē yòu huì tiào wǔ?', en: 'Who can both sing and dance?', start: 96.16, end: 98.98, scene: 'quiz3' },
  { id: 'a24', sp: 'X', zh: '她又会唱歌又会跳舞。', py: 'tā yòu huì chàng gē yòu huì tiào wǔ.', en: 'She can both sing and dance.', start: 101.08, end: 103.76, scene: 'quiz3' },
  { id: 'a25', sp: 'L', zh: '你也来试一试，用“又……又……”说一句话吧！', py: 'nǐ yě lái shì yi shì, yòng "yòu… yòu…" shuō yī jù huà ba!', en: 'You try it too — say a sentence with "yòu… yòu…"!', start: 105.45, end: 109.33, scene: 'closing' }
];

export const chapters = [
  { id: 'title',   name: 'Title',                 en: '又……又……',              img: 'kf00',  start: 0,      end: 4.45 },
  { id: 'intro',   name: 'Introduction',          en: 'Meet the pattern',      img: 'kf01',  start: 4.45,   end: 13.50 },
  { id: 'melon',   name: 'Watermelon & Lemon',    en: 'big/sweet · small/sour', img: 'kf02', start: 13.50,  end: 21.64 },
  { id: 'drinks',  name: 'Tea & Juice',           en: 'hot/fragrant · cold/sweet', img: 'kf03', start: 21.64, end: 29.26 },
  { id: 'pets',    name: 'Cat & Dog',             en: 'quiet/cute · fast/lively', img: 'kf04', start: 29.26, end: 37.66 },
  { id: 'bags',    name: 'Backpack & Suitcase',   en: 'light/handy · heavy/awkward', img: 'kf05', start: 37.66, end: 45.90 },
  { id: 'food',    name: 'Soup & Ice Cream',      en: 'hot/spicy · cold/sweet', img: 'kf06', start: 45.90, end: 53.27 },
  { id: 'places',  name: 'Street & Park',         en: 'long/lively · big/quiet', img: 'kf07a', start: 53.27, end: 61.83 },
  { id: 'skills',  name: 'Skills',                en: 'sing/dance · cook/draw', img: 'kf08', start: 61.83, end: 69.59 },
  { id: 'daily',   name: 'Daily Activities',      en: 'exercise/read · cook/clean', img: 'kf09', start: 69.59, end: 77.68 },
  { id: 'quiz1',   name: 'Quiz 1',                en: 'Which is big & sweet?', img: 'kf10',  start: 77.68,  end: 86.49 },
  { id: 'quiz2',   name: 'Quiz 2',                en: 'Which place?',          img: 'kf11',  start: 86.49,  end: 95.31 },
  { id: 'quiz3',   name: 'Quiz 3',                en: 'Who can sing & dance?', img: 'kf12',  start: 95.31,  end: 104.61 },
  { id: 'closing', name: 'Your Turn!',            en: 'Say your own sentence', img: 'kf13',  start: 104.61, end: 113.43 }
];

/** Scene pairs shown in the vocabulary gallery. */
export const gallery = [
  { img: 'kf02', title: 'Watermelon & Lemon', sentences: ['a03', 'a04'], words: ['xigua', 'ningmeng', 'da', 'xiao', 'tian', 'suan', 'kuai-mw'] },
  { img: 'kf03', title: 'Hot Tea & Cold Juice', sentences: ['a05', 'a06'], words: ['cha', 'guozhi', 're', 'liang', 'xiang', 'bei'] },
  { img: 'kf04', title: 'Quiet Cat & Lively Dog', sentences: ['a07', 'a08'], words: ['xiaomao', 'xiaogou', 'anjing', 'keai', 'kuai', 'youjingshen', 'zhi'] },
  { img: 'kf05', title: 'Light Backpack & Heavy Suitcase', sentences: ['a09', 'a10'], words: ['shubao', 'xiangzi', 'qing', 'zhong', 'fangbian', 'bufangbian', 'hong'] },
  { img: 'kf06', title: 'Spicy Soup & Sweet Ice Cream', sentences: ['a11', 'a12'], words: ['tang', 'bingqilin', 'la'] },
  { img: 'kf07a', title: 'Busy Street & Quiet Park', sentences: ['a13', 'a14'], words: ['jie', 'gongyuan', 'chang', 'renao', 'tiao'] },
  { img: 'kf08', title: 'Sing, Dance, Cook, Draw', sentences: ['a15', 'a16'], words: ['hui', 'changge', 'tiaowu', 'zuofan', 'huahua'] },
  { img: 'kf09', title: 'Daily Activities', sentences: ['a17', 'a18'], words: ['yundong', 'kanshu', 'dasao', 'fangjian', 'xingqitian'] }
];

export const vocab = [
  // pattern + function words
  { id: 'you', zh: '又', py: 'yòu', en: 'both… and…', pos: 'pattern', note: 'Used twice: 又 A 又 B. It is the whole point of this lesson.' },
  { id: 'ye', zh: '也', py: 'yě', en: 'also, too', pos: 'adverb', note: 'Different from 又: 也 links two subjects sharing one quality.' },
  { id: 'nage', zh: '哪个', py: 'nǎ ge', en: 'which one', pos: 'question', note: 'Used in quiz question 1.' },
  { id: 'shenme', zh: '什么', py: 'shén me', en: 'what', pos: 'question', note: '什么地方 = what place.' },
  { id: 'shei', zh: '谁', py: 'shéi', en: 'who', pos: 'question', note: 'Also pronounced shuí in formal speech.' },
  { id: 'xingqitian', zh: '星期天', py: 'xīng qī tiān', en: 'Sunday', pos: 'noun', note: 'Time words go at the front of the sentence.' },
  // adjectives
  { id: 'da', zh: '大', py: 'dà', en: 'big', pos: 'adj', pair: 'xiao' },
  { id: 'xiao', zh: '小', py: 'xiǎo', en: 'small', pos: 'adj', pair: 'da' },
  { id: 'tian', zh: '甜', py: 'tián', en: 'sweet', pos: 'adj', pair: 'suan' },
  { id: 'suan', zh: '酸', py: 'suān', en: 'sour', pos: 'adj', pair: 'tian' },
  { id: 're', zh: '热', py: 'rè', en: 'hot', pos: 'adj', pair: 'liang' },
  { id: 'liang', zh: '凉', py: 'liáng', en: 'cool, cold', pos: 'adj', pair: 're' },
  { id: 'xiang', zh: '香', py: 'xiāng', en: 'fragrant, aromatic', pos: 'adj', note: 'Used for smells — tea, flowers, cooking.' },
  { id: 'la', zh: '辣', py: 'là', en: 'spicy', pos: 'adj' },
  { id: 'anjing', zh: '安静', py: 'ān jìng', en: 'quiet', pos: 'adj', pair: 'renao' },
  { id: 'renao', zh: '热闹', py: 'rè nao', en: 'lively, bustling', pos: 'adj', pair: 'anjing', note: 'Positive in Chinese — busy in a good way.' },
  { id: 'keai', zh: '可爱', py: 'kě ài', en: 'cute, lovable', pos: 'adj' },
  { id: 'kuai', zh: '快', py: 'kuài', en: 'fast, quick', pos: 'adj' },
  { id: 'youjingshen', zh: '有精神', py: 'yǒu jīng shen', en: 'energetic, full of spirit', pos: 'adj', note: 'Literally "has spirit" — still works as one quality after 又.' },
  { id: 'qing', zh: '轻', py: 'qīng', en: 'light (in weight)', pos: 'adj', pair: 'zhong' },
  { id: 'zhong', zh: '重', py: 'zhòng', en: 'heavy', pos: 'adj', pair: 'qing' },
  { id: 'fangbian', zh: '方便', py: 'fāng biàn', en: 'convenient', pos: 'adj', pair: 'bufangbian' },
  { id: 'bufangbian', zh: '不方便', py: 'bù fāng biàn', en: 'inconvenient', pos: 'adj', note: 'A negated adjective still counts as ONE quality: 又重又不方便.' },
  { id: 'chang', zh: '长', py: 'cháng', en: 'long', pos: 'adj' },
  { id: 'hong', zh: '红', py: 'hóng', en: 'red', pos: 'adj' },
  // nouns
  { id: 'xigua', zh: '西瓜', py: 'xī guā', en: 'watermelon', pos: 'noun', mw: '块 kuài' },
  { id: 'ningmeng', zh: '柠檬', py: 'níng méng', en: 'lemon', pos: 'noun' },
  { id: 'cha', zh: '茶', py: 'chá', en: 'tea', pos: 'noun', mw: '杯 bēi' },
  { id: 'guozhi', zh: '果汁', py: 'guǒ zhī', en: 'juice', pos: 'noun', mw: '杯 bēi' },
  { id: 'xiaomao', zh: '小猫', py: 'xiǎo māo', en: 'kitten, cat', pos: 'noun', mw: '只 zhī' },
  { id: 'xiaogou', zh: '小狗', py: 'xiǎo gǒu', en: 'puppy, dog', pos: 'noun', mw: '只 zhī' },
  { id: 'shubao', zh: '书包', py: 'shū bāo', en: 'schoolbag, backpack', pos: 'noun', mw: '个 ge' },
  { id: 'xiangzi', zh: '箱子', py: 'xiāng zi', en: 'suitcase, box', pos: 'noun', mw: '个 ge' },
  { id: 'tang', zh: '汤', py: 'tāng', en: 'soup', pos: 'noun', mw: '碗 wǎn' },
  { id: 'bingqilin', zh: '冰淇淋', py: 'bīng qí lín', en: 'ice cream', pos: 'noun', mw: '个 ge' },
  { id: 'jie', zh: '街', py: 'jiē', en: 'street', pos: 'noun', mw: '条 tiáo' },
  { id: 'gongyuan', zh: '公园', py: 'gōng yuán', en: 'park', pos: 'noun', mw: '个 ge' },
  { id: 'dongxi', zh: '东西', py: 'dōng xi', en: 'thing, object', pos: 'noun' },
  { id: 'difang', zh: '地方', py: 'dì fang', en: 'place', pos: 'noun' },
  { id: 'fangjian', zh: '房间', py: 'fáng jiān', en: 'room', pos: 'noun' },
  // measure words
  { id: 'kuai-mw', zh: '块', py: 'kuài', en: 'piece (measure word)', pos: 'measure', note: 'For chunks: 一块西瓜 = a piece of watermelon.' },
  { id: 'bei', zh: '杯', py: 'bēi', en: 'cup/glass (measure word)', pos: 'measure' },
  { id: 'zhi', zh: '只', py: 'zhī', en: 'measure word for animals', pos: 'measure' },
  { id: 'tiao', zh: '条', py: 'tiáo', en: 'measure word for long things', pos: 'measure', note: 'Streets, rivers, fish, trousers.' },
  // verbs
  { id: 'hui', zh: '会', py: 'huì', en: 'can, know how to', pos: 'verb', note: 'A learned skill. Repeat it after each 又: 又会唱歌又会跳舞.' },
  { id: 'changge', zh: '唱歌', py: 'chàng gē', en: 'to sing', pos: 'verb' },
  { id: 'tiaowu', zh: '跳舞', py: 'tiào wǔ', en: 'to dance', pos: 'verb' },
  { id: 'zuofan', zh: '做饭', py: 'zuò fàn', en: 'to cook', pos: 'verb' },
  { id: 'huahua', zh: '画画', py: 'huà huà', en: 'to draw, to paint', pos: 'verb' },
  { id: 'yundong', zh: '运动', py: 'yùn dòng', en: 'to exercise', pos: 'verb' },
  { id: 'kanshu', zh: '看书', py: 'kàn shū', en: 'to read', pos: 'verb' },
  { id: 'dasao', zh: '打扫', py: 'dǎ sǎo', en: 'to clean, to sweep', pos: 'verb' }
];

export const grammar = {
  anatomy: {
    // en = what the Chinese actually means; note = the job it does in the pattern
    parts: [
      { t: '这块西瓜', role: 'Subject', py: 'zhè kuài xī guā', en: 'this piece of watermelon', note: 'the thing being described' },
      { t: '又', role: 'Pattern word', py: 'yòu', en: 'both…', note: 'opens the first quality', key: true },
      { t: '大', role: 'Quality A', py: 'dà', en: 'big', note: 'a plain adjective — no 很' },
      { t: '又', role: 'Pattern word', py: 'yòu', en: '…and', note: 'opens the second quality', key: true },
      { t: '甜', role: 'Quality B', py: 'tián', en: 'sweet', note: 'a plain adjective — no 很' }
    ],
    full: { zh: '这块西瓜又大又甜。', py: 'zhè kuài xī guā yòu dà yòu tián.', en: 'This piece of watermelon is both big and sweet.' },
    formula: 'Subject + 又 + A + 又 + B',
    gloss: 'One subject. Two qualities. Both true at the same time.'
  },
  rules: [
    {
      title: 'It works with adjectives',
      body: 'Put a plain adjective after each 又. This is the most common use.',
      good: { zh: '这块西瓜又大又甜。', py: 'zhè kuài xī guā yòu dà yòu tián.', en: 'This watermelon is both big and sweet.' }
    },
    {
      title: 'No 很 and no 是',
      body: 'Normally a Chinese adjective needs 很 ("这个西瓜很大"). After 又 you drop it — 又 is already doing that job.',
      good: { zh: '又大又甜', py: 'yòu dà yòu tián', en: 'both big and sweet' },
      bad: { zh: '又很大又很甜', py: 'yòu hěn dà yòu hěn tián', en: 'never add 很 here' }
    },
    {
      title: 'It works with verb phrases too',
      body: 'Especially with 会 ("can"). Repeat the whole verb phrase — including 会 — after each 又.',
      good: { zh: '她又会唱歌又会跳舞。', py: 'tā yòu huì chàng gē yòu huì tiào wǔ.', en: 'She can both sing and dance.' },
      bad: { zh: '她又会唱歌又跳舞。', py: 'tā yòu huì chàng gē yòu tiào wǔ.', en: '会 must be repeated' }
    },
    {
      title: 'One subject, both qualities',
      body: 'Both halves must describe the SAME thing or person. You cannot use 又……又…… to compare two different subjects.',
      good: { zh: '这条街又长又热闹。', py: 'zhè tiáo jiē yòu cháng yòu rè nao.', en: 'One street, two qualities.' },
      bad: { zh: '西瓜又大柠檬又酸。', py: 'xī guā yòu dà níng méng yòu suān.', en: 'two different subjects — use two sentences' }
    },
    {
      title: 'Keep the two qualities on the same side',
      body: 'Both qualities are usually both positive or both negative. Mixing praise and complaint sounds odd.',
      good: { zh: '这个大箱子又重又不方便。', py: 'zhè ge dà xiāng zi yòu zhòng yòu bù fāng biàn.', en: 'Both negative — and 不方便 counts as one quality.' },
      bad: { zh: '这个箱子又重又方便。', py: 'zhè ge xiāng zi yòu zhòng yòu fāng biàn.', en: 'heavy but convenient — use 虽然…但是… instead' }
    }
  ],
  contrasts: [
    {
      other: '也', py: 'yě', en: 'also',
      diff: '也 shares ONE quality across TWO subjects. 又……又…… gives TWO qualities to ONE subject.',
      a: { zh: '西瓜又大又甜。', en: 'The watermelon is big and sweet. (one subject)' },
      b: { zh: '西瓜很甜，柠檬也很酸。', en: 'The watermelon is sweet; the lemon is sour too. (two subjects)' }
    },
    {
      other: '和', py: 'hé', en: 'and',
      diff: '和 joins nouns, never adjectives. You cannot say 大和甜.',
      a: { zh: '这块西瓜又大又甜。', en: '✓ adjectives joined with 又……又……' },
      b: { zh: '我买了西瓜和柠檬。', en: '✓ 和 joins the two nouns: watermelon and lemon' }
    },
    {
      other: '一边……一边……', py: 'yì biān… yì biān…', en: 'while',
      diff: 'That pattern is for two ACTIONS happening at the same moment. 又……又…… is for two qualities or two abilities.',
      a: { zh: '她又会唱歌又会跳舞。', en: 'She can sing and can dance. (two abilities)' },
      b: { zh: '她一边唱歌一边跳舞。', en: 'She sings while dancing. (both at once, right now)' }
    }
  ],
  mistakes: [
    { bad: '这个西瓜又很大又很甜。', badPy: 'zhè ge xī guā yòu hěn dà yòu hěn tián.',
      good: '这个西瓜又大又甜。', goodPy: 'zhè ge xī guā yòu dà yòu tián.',
      en: 'This watermelon is both big and sweet.',
      why: 'Drop 很 — 又 already carries the emphasis.' },
    { bad: '这个西瓜又大和甜。', badPy: 'zhè ge xī guā yòu dà hé tián.',
      good: '这个西瓜又大又甜。', goodPy: 'zhè ge xī guā yòu dà yòu tián.',
      en: 'This watermelon is both big and sweet.',
      why: '和 cannot join adjectives. Repeat 又.' },
    { bad: '她又会唱歌又跳舞。', badPy: 'tā yòu huì chàng gē yòu tiào wǔ.',
      good: '她又会唱歌又会跳舞。', goodPy: 'tā yòu huì chàng gē yòu huì tiào wǔ.',
      en: 'She can both sing and dance.',
      why: 'Repeat 会 in both halves.' },
    { bad: '西瓜又大柠檬又酸。', badPy: 'xī guā yòu dà níng méng yòu suān.',
      good: '这块西瓜又大又甜。', goodPy: 'zhè kuài xī guā yòu dà yòu tián.',
      en: 'This piece of watermelon is both big and sweet.',
      why: 'Both qualities must describe the same subject — the original mixes a watermelon and a lemon.' },
    { bad: '这个公园又大安静。', badPy: 'zhè ge gōng yuán yòu dà ān jìng.',
      good: '这个公园又大又安静。', goodPy: 'zhè ge gōng yuán yòu dà yòu ān jìng.',
      en: 'This park is both big and quiet.',
      why: 'The second 又 is not optional.' }
  ],
  tips: [
    { who: 'linlin', text: '又……又…… sounds warm and appreciative. Chinese speakers use it when they like something: 又便宜又好吃！ ("cheap AND tasty!")' },
    { who: 'xiaowei', text: 'It works for complaints too, as long as both halves are negative: 又贵又难吃 ("expensive AND bad-tasting").' }
  ]
};

export const quiz = [
  // ---- Round 1: listening ----
  { id: 'q1', round: 'Listening', type: 'listen', audio: 'a03',
    stem: { en: 'Listen. What did you hear?' },
    options: [ { en: 'This watermelon is both big and sweet.' }, { en: 'This lemon is both small and sour.' }, { en: 'This tea is both hot and fragrant.' }, { en: 'This park is both big and quiet.' } ],
    answer: 0, explain: '这块西瓜又大又甜 — zhè kuài xī guā yòu dà yòu tián.' },
  { id: 'q2', round: 'Listening', type: 'listen', audio: 'a08',
    stem: { en: 'Listen. What did you hear?' },
    options: [ { en: 'This kitten is both quiet and cute.' }, { en: 'This puppy is both fast and full of energy.' }, { en: 'This soup is both hot and spicy.' }, { en: 'This street is both long and lively.' } ],
    answer: 1, explain: '这只小狗又快又有精神 — zhè zhī xiǎo gǒu yòu kuài yòu yǒu jīng shen.' },
  { id: 'q3', round: 'Listening', type: 'listen', audio: 'a18',
    stem: { en: 'Listen. What did you hear?' },
    options: [ { en: 'On Sunday I both exercise and read.' }, { en: 'He can both cook and draw.' }, { en: 'I both cook and clean the room.' }, { en: 'She can both sing and dance.' } ],
    answer: 2, explain: '我又做饭又打扫房间 — wǒ yòu zuò fàn yòu dǎ sǎo fáng jiān.' },

  // ---- Round 2: pictures (the video's own quizzes) ----
  { id: 'q4', round: 'Pictures', type: 'picture', audio: 'a19', answerAudio: 'a20',
    stem: { zh: '哪个东西又大又甜？', py: 'nǎ ge dōng xi yòu dà yòu tián?', en: 'Which thing is both big and sweet?' },
    options: [ { img: 'kf10_a', zh: '西瓜', py: 'xī guā', en: 'watermelon' }, { img: 'kf10_b', zh: '柠檬', py: 'níng méng', en: 'lemon' }, { img: 'kf10_c', zh: '书包', py: 'shū bāo', en: 'backpack' }, { img: 'kf10_d', zh: '汤', py: 'tāng', en: 'soup' } ],
    answer: 0, explain: '西瓜又大又甜。The lemon is small and sour, the backpack is not sweet, the soup is hot and spicy.' },
  { id: 'q5', round: 'Pictures', type: 'picture', audio: 'a21', answerAudio: 'a22',
    stem: { zh: '什么地方又大又安静？', py: 'shén me dì fang yòu dà yòu ān jìng?', en: 'What place is both big and quiet?' },
    options: [ { img: 'kf11_a', zh: '街', py: 'jiē', en: 'street' }, { img: 'kf11_b', zh: '公园', py: 'gōng yuán', en: 'park' }, { img: 'kf11_c', zh: '茶店', py: 'chá diàn', en: 'tea stall' }, { img: 'kf11_d', zh: '车站', py: 'chē zhàn', en: 'train station' } ],
    answer: 1, explain: '公园又大又安静。The street is 又长又热闹 — long and lively, the opposite of quiet.' },
  { id: 'q6', round: 'Pictures', type: 'picture', audio: 'a23', answerAudio: 'a24',
    stem: { zh: '谁又会唱歌又会跳舞？', py: 'shéi yòu huì chàng gē yòu huì tiào wǔ?', en: 'Who can both sing and dance?' },
    options: [ { img: 'kf12_a', zh: '她', py: 'tā', en: 'the singing, dancing girl' }, { img: 'kf12_b', zh: '他', py: 'tā', en: 'the boy cooking and drawing' }, { img: 'kf12_c', zh: '她', py: 'tā', en: 'the girl reading' }, { img: 'kf12_d', zh: '他', py: 'tā', en: 'the boy cleaning' } ],
    answer: 0, explain: '她又会唱歌又会跳舞。The second picture is 又会做饭又会画画 — cook and draw.' },

  // ---- Round 3: meaning ----
  { id: 'q7', round: 'Meaning', type: 'meaning',
    stem: { zh: '这个大箱子又重又不方便。', py: 'zhè ge dà xiāng zi yòu zhòng yòu bù fāng biàn.', en: 'What does this mean?' },
    options: [ { en: 'The big suitcase is heavy but convenient.' }, { en: 'The big suitcase is both heavy and inconvenient.' }, { en: 'The big box is heavy, and the bag is inconvenient.' }, { en: 'The suitcase is neither heavy nor convenient.' } ],
    answer: 1, explain: 'Both halves describe the same suitcase, and both are negative. 不方便 is a single quality: "inconvenient".' },
  { id: 'q8', round: 'Meaning', type: 'meaning',
    stem: { zh: '她又会唱歌又会跳舞。', py: 'tā yòu huì chàng gē yòu huì tiào wǔ.', en: 'What does this mean?' },
    options: [ { en: 'She sings while she dances.' }, { en: 'She and he can sing and dance.' }, { en: 'She can both sing and dance.' }, { en: 'She likes singing more than dancing.' } ],
    answer: 2, explain: '又……又…… lists two abilities she has. For "while", you would need 一边唱歌一边跳舞.' },
  { id: 'q9', round: 'Meaning', type: 'meaning',
    stem: { zh: '这条街又长又热闹。', py: 'zhè tiáo jiē yòu cháng yòu rè nao.', en: 'What does this mean?' },
    options: [ { en: 'This street is long but quiet.' }, { en: 'This street is both long and lively.' }, { en: 'This long street is next to a lively one.' }, { en: 'This street gets lively at night.' } ],
    answer: 1, explain: '热闹 means lively and bustling — a positive word in Chinese, the opposite of 安静.' },
  { id: 'q10', round: 'Meaning', type: 'meaning',
    stem: { en: 'Which sentence means "This ice cream is both cold and sweet"?' },
    options: [ { zh: '这个冰淇淋又凉又甜。', py: 'zhè ge bīng qí lín yòu liáng yòu tián.' }, { zh: '这个冰淇淋很凉，也很甜。', py: 'zhè ge bīng qí lín hěn liáng, yě hěn tián.' }, { zh: '这个冰淇淋又热又甜。', py: 'zhè ge bīng qí lín yòu rè yòu tián.' }, { zh: '这个冰淇淋凉和甜。', py: 'zhè ge bīng qí lín liáng hé tián.' } ],
    answer: 0, explain: 'Option 2 is grammatical but is not the 又……又…… pattern. Option 3 says "hot". Option 4 wrongly joins adjectives with 和.' },

  // ---- Round 4: structure ----
  { id: 'q11', round: 'Structure', type: 'blank',
    stem: { zh: '这杯茶＿热＿香。', py: 'zhè bēi chá ＿ rè ＿ xiāng.', en: 'Fill both blanks.' },
    options: [ { zh: '又……又……' }, { zh: '也……也……' }, { zh: '和……和……' }, { zh: '很……很……' } ],
    answer: 0, explain: '又热又香 — two qualities of one cup of tea. 和 cannot join adjectives, and 也 is for a second subject.' },
  { id: 'q12', round: 'Structure', type: 'blank',
    stem: { en: 'Which sentence is written correctly?' },
    options: [ { zh: '这个西瓜又很大又很甜。' }, { zh: '这个西瓜又大又甜。' }, { zh: '这个西瓜很又大又甜。' }, { zh: '这个西瓜又大和甜。' } ],
    answer: 1, explain: 'Drop 很 after 又, keep both 又, and never use 和 between adjectives.' },
  { id: 'q13', round: 'Structure', type: 'blank',
    stem: { zh: '这个红书包又轻又＿。', py: 'zhè ge hóng shū bāo yòu qīng yòu ＿.', en: 'Which word fits best?' },
    options: [ { zh: '重', py: 'zhòng', en: 'heavy' }, { zh: '不方便', py: 'bù fāng biàn', en: 'inconvenient' }, { zh: '方便', py: 'fāng biàn', en: 'convenient' }, { zh: '大', py: 'dà', en: 'big' } ],
    answer: 2, explain: 'Both qualities should point the same way. 轻 (light) is positive, so pair it with 方便 (convenient), not its opposite.' },
  { id: 'q14', round: 'Structure', type: 'blank',
    stem: { en: 'In 又……又……, the two qualities must describe:' },
    options: [ { en: 'two different subjects' }, { en: 'one subject, at the same time' }, { en: 'one subject, at two different times' }, { en: 'an action happening right now' } ],
    answer: 1, explain: 'One subject holds both qualities simultaneously. For two subjects use 也; for simultaneous actions use 一边……一边…….' },
  { id: 'q15', round: 'Structure', type: 'blank',
    stem: { zh: '他又会做饭又会画画。', py: 'tā yòu huì zuò fàn yòu huì huà huà.', en: 'Why does 会 appear twice?' },
    options: [ { en: 'For politeness.' }, { en: 'Because there are two people.' }, { en: 'Each verb phrase after 又 must be complete, so 会 repeats.' }, { en: 'It is a typo — once is enough.' } ],
    answer: 2, explain: 'Each half after 又 is a full verb phrase: 又[会做饭] 又[会画画].' },

  // ---- Round 5: spot the error ----
  { id: 'q16', round: 'Spot the error', type: 'error',
    stem: { en: 'Which sentence is WRONG?' },
    options: [ { zh: '这个汤又热又辣。' }, { zh: '这只小猫又安静又可爱。' }, { zh: '这块西瓜又很大又很甜。' }, { zh: '这个公园又大又安静。' } ],
    answer: 2, explain: '很 must be dropped after 又. Correct: 这块西瓜又大又甜。' },
  { id: 'q17', round: 'Spot the error', type: 'error',
    stem: { en: 'Which sentence is WRONG?' },
    options: [ { zh: '我又做饭又打扫房间。' }, { zh: '西瓜又大和甜。' }, { zh: '这杯果汁又凉又甜。' }, { zh: '他又会做饭又会画画。' } ],
    answer: 1, explain: '和 cannot join two adjectives. Correct: 西瓜又大又甜。' },
  { id: 'q18', round: 'Spot the error', type: 'error',
    stem: { en: 'Which sentence is WRONG?' },
    options: [ { zh: '这条街又长又热闹。' }, { zh: '这个箱子又重又不方便。' }, { zh: '柠檬又小又酸。' }, { zh: '她又会唱歌又跳舞。' } ],
    answer: 3, explain: '会 must be repeated after the second 又. Correct: 她又会唱歌又会跳舞。' }
];

export const builder = {
  subjects: [
    { zh: '这块西瓜', py: 'zhè kuài xī guā', en: 'this watermelon', kind: 'thing' },
    { zh: '这杯茶', py: 'zhè bēi chá', en: 'this cup of tea', kind: 'thing' },
    { zh: '这只小狗', py: 'zhè zhī xiǎo gǒu', en: 'this puppy', kind: 'thing' },
    { zh: '这个公园', py: 'zhè ge gōng yuán', en: 'this park', kind: 'thing' },
    { zh: '我的书包', py: 'wǒ de shū bāo', en: 'my backpack', kind: 'thing' },
    { zh: '我妹妹', py: 'wǒ mèi mei', en: 'my little sister', kind: 'person' },
    { zh: '我朋友', py: 'wǒ péng you', en: 'my friend', kind: 'person' },
    { zh: '我', py: 'wǒ', en: 'I', kind: 'person' }
  ],
  adjectives: [
    { zh: '大', py: 'dà', en: 'big', tone: '+' },
    { zh: '小', py: 'xiǎo', en: 'small', tone: '+' },
    { zh: '甜', py: 'tián', en: 'sweet', tone: '+' },
    { zh: '酸', py: 'suān', en: 'sour', tone: '-' },
    { zh: '热', py: 'rè', en: 'hot', tone: '+' },
    { zh: '凉', py: 'liáng', en: 'cool', tone: '+' },
    { zh: '香', py: 'xiāng', en: 'fragrant', tone: '+' },
    { zh: '安静', py: 'ān jìng', en: 'quiet', tone: '+' },
    { zh: '热闹', py: 'rè nao', en: 'lively', tone: '+' },
    { zh: '可爱', py: 'kě ài', en: 'cute', tone: '+' },
    { zh: '快', py: 'kuài', en: 'fast', tone: '+' },
    { zh: '轻', py: 'qīng', en: 'light', tone: '+' },
    { zh: '重', py: 'zhòng', en: 'heavy', tone: '-' },
    { zh: '方便', py: 'fāng biàn', en: 'convenient', tone: '+' },
    { zh: '不方便', py: 'bù fāng biàn', en: 'inconvenient', tone: '-' },
    { zh: '长', py: 'cháng', en: 'long', tone: '+' }
  ],
  skills: [
    { zh: '会唱歌', py: 'huì chàng gē', en: 'can sing' },
    { zh: '会跳舞', py: 'huì tiào wǔ', en: 'can dance' },
    { zh: '会做饭', py: 'huì zuò fàn', en: 'can cook' },
    { zh: '会画画', py: 'huì huà huà', en: 'can draw' },
    { zh: '运动', py: 'yùn dòng', en: 'exercise' },
    { zh: '看书', py: 'kàn shū', en: 'read' }
  ]
};
