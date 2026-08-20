/**
 * Word dictionary for the hover cards.
 *
 * Keys are words as they appear on the page; values are [pinyin, english].
 * The tokenizer matches longest-first, so multi-character words win over their
 * individual characters — hovering 西 in 西瓜 shows "watermelon", not "west".
 * Single characters are listed too, as the fallback for anything unmatched.
 */
export const dict = {
  // ---- the pattern ----
  '又': ['yòu', 'both… and… (in this pattern); again'],

  // ---- 4+ character words ----
  '有精神': ['yǒu jīng shen', 'energetic, full of spirit'],
  '不方便': ['bù fāng biàn', 'inconvenient'],
  '冰淇淋': ['bīng qí lín', 'ice cream'],
  '星期天': ['xīng qī tiān', 'Sunday'],
  '试一试': ['shì yi shì', 'give it a try'],
  '一句话': ['yī jù huà', 'one sentence'],
  '继续加油': ['jì xù jiā yóu', 'keep going!'],

  // ---- 2-character words ----
  '今天': ['jīn tiān', 'today'],
  '我们': ['wǒ men', 'we, us'],
  '一起': ['yī qǐ', 'together'],
  '看图': ['kàn tú', 'look at the picture'],
  '明白': ['míng bai', 'to understand'],
  '西瓜': ['xī guā', 'watermelon'],
  '柠檬': ['níng méng', 'lemon'],
  '果汁': ['guǒ zhī', 'juice'],
  '小猫': ['xiǎo māo', 'kitten, cat'],
  '小狗': ['xiǎo gǒu', 'puppy, dog'],
  '安静': ['ān jìng', 'quiet'],
  '可爱': ['kě ài', 'cute, lovable'],
  '书包': ['shū bāo', 'schoolbag, backpack'],
  '箱子': ['xiāng zi', 'suitcase, box'],
  '方便': ['fāng biàn', 'convenient'],
  '热闹': ['rè nao', 'lively, bustling'],
  '公园': ['gōng yuán', 'park'],
  '唱歌': ['chàng gē', 'to sing'],
  '跳舞': ['tiào wǔ', 'to dance'],
  '做饭': ['zuò fàn', 'to cook'],
  '画画': ['huà huà', 'to draw, to paint'],
  '运动': ['yùn dòng', 'to exercise'],
  '看书': ['kàn shū', 'to read'],
  '打扫': ['dǎ sǎo', 'to clean, to sweep'],
  '房间': ['fáng jiān', 'room'],
  '哪个': ['nǎ ge', 'which one'],
  '东西': ['dōng xi', 'thing, object'],
  '什么': ['shén me', 'what'],
  '地方': ['dì fang', 'place'],
  '妹妹': ['mèi mei', 'younger sister'],
  '朋友': ['péng you', 'friend'],
  '虽然': ['suī rán', 'although'],
  '但是': ['dàn shì', 'but, however'],
  '一边': ['yī biān', 'while (doing two things at once)'],
  '难吃': ['nán chī', 'bad-tasting'],
  '好吃': ['hǎo chī', 'tasty, delicious'],
  '便宜': ['pián yi', 'cheap, inexpensive'],
  '茶店': ['chá diàn', 'tea stall, tea shop'],
  '车站': ['chē zhàn', 'station'],
  '学会': ['xué huì', 'to have learned, to master'],
  '不错': ['bù cuò', 'not bad, pretty good'],
  '完美': ['wán měi', 'perfect'],
  '这块': ['zhè kuài', 'this piece of'],
  '这条': ['zhè tiáo', 'this (long thing)'],
  '这只': ['zhè zhī', 'this (animal)'],
  '这杯': ['zhè bēi', 'this cup of'],
  '这个': ['zhè ge', 'this'],
  '我的': ['wǒ de', 'my'],

  // ---- single characters ----
  '一': ['yī', 'one'],
  '不': ['bù', 'not, no'],
  '东': ['dōng', 'east'],
  '个': ['ge', 'general measure word'],
  '么': ['me', '(question particle)'],
  '也': ['yě', 'also, too'],
  '书': ['shū', 'book'],
  '买': ['mǎi', 'to buy'],
  '了': ['le', '(completed-action particle)'],
  '什': ['shén', '(part of 什么, what)'],
  '今': ['jīn', 'now, today'],
  '他': ['tā', 'he, him'],
  '们': ['men', '(plural marker)'],
  '会': ['huì', 'can, know how to'],
  '但': ['dàn', 'but'],
  '你': ['nǐ', 'you'],
  '便': ['biàn', 'convenient'],
  '做': ['zuò', 'to do, to make'],
  '公': ['gōng', 'public'],
  '冰': ['bīng', 'ice'],
  '凉': ['liáng', 'cool, cold'],
  '动': ['dòng', 'to move'],
  '包': ['bāo', 'bag'],
  '友': ['yǒu', 'friend'],
  '句': ['jù', 'sentence (measure word)'],
  '只': ['zhī', 'measure word for animals'],
  '可': ['kě', 'can; -able'],
  '吃': ['chī', 'to eat'],
  '吧': ['ba', '(suggestion particle)'],
  '和': ['hé', 'and (joins nouns)'],
  '哪': ['nǎ', 'which'],
  '唱': ['chàng', 'to sing'],
  '园': ['yuán', 'garden, park'],
  '图': ['tú', 'picture, diagram'],
  '地': ['dì', 'ground, place'],
  '块': ['kuài', 'piece (measure word)'],
  '大': ['dà', 'big'],
  '天': ['tiān', 'day, sky'],
  '她': ['tā', 'she, her'],
  '好': ['hǎo', 'good'],
  '妹': ['mèi', 'younger sister'],
  '子': ['zi', '(noun suffix)'],
  '学': ['xué', 'to learn, to study'],
  '安': ['ān', 'peaceful'],
  '宜': ['yí', 'suitable'],
  '小': ['xiǎo', 'small'],
  '店': ['diàn', 'shop'],
  '很': ['hěn', 'very'],
  '快': ['kuài', 'fast, quick'],
  '我': ['wǒ', 'I, me'],
  '房': ['fáng', 'house, room'],
  '打': ['dǎ', 'to hit; to do'],
  '扫': ['sǎo', 'to sweep'],
  '方': ['fāng', 'square; direction'],
  '明': ['míng', 'bright, clear'],
  '星': ['xīng', 'star'],
  '是': ['shì', 'to be'],
  '有': ['yǒu', 'to have'],
  '朋': ['péng', 'friend'],
  '期': ['qī', 'period of time'],
  '条': ['tiáo', 'measure word for long things'],
  '来': ['lái', 'to come'],
  '杯': ['bēi', 'cup, glass (measure word)'],
  '果': ['guǒ', 'fruit'],
  '柠': ['níng', '(part of 柠檬, lemon)'],
  '檬': ['méng', '(part of 柠檬, lemon)'],
  '歌': ['gē', 'song'],
  '汁': ['zhī', 'juice'],
  '汤': ['tāng', 'soup'],
  '淇': ['qí', '(part of 冰淇淋, ice cream)'],
  '淋': ['lín', '(part of 冰淇淋, ice cream)'],
  '热': ['rè', 'hot'],
  '然': ['rán', 'so, thus'],
  '爱': ['ài', 'to love'],
  '狗': ['gǒu', 'dog'],
  '猫': ['māo', 'cat'],
  '瓜': ['guā', 'melon'],
  '甜': ['tián', 'sweet'],
  '用': ['yòng', 'to use'],
  '画': ['huà', 'to draw; painting'],
  '白': ['bái', 'white; clear'],
  '的': ['de', '(possessive particle)'],
  '看': ['kàn', 'to look, to watch'],
  '碗': ['wǎn', 'bowl (measure word)'],
  '神': ['shén', 'spirit'],
  '站': ['zhàn', 'station; to stand'],
  '箱': ['xiāng', 'box, case'],
  '精': ['jīng', 'energy, essence'],
  '红': ['hóng', 'red'],
  '舞': ['wǔ', 'dance'],
  '茶': ['chá', 'tea'],
  '虽': ['suī', 'although'],
  '街': ['jiē', 'street'],
  '西': ['xī', 'west'],
  '试': ['shì', 'to try'],
  '话': ['huà', 'speech, words'],
  '说': ['shuō', 'to say, to speak'],
  '谁': ['shéi', 'who'],
  '贵': ['guì', 'expensive'],
  '起': ['qǐ', 'to rise; together'],
  '跳': ['tiào', 'to jump'],
  '车': ['chē', 'vehicle, car'],
  '轻': ['qīng', 'light (in weight)'],
  '辣': ['là', 'spicy'],
  '边': ['biān', 'side'],
  '运': ['yùn', 'to move, transport'],
  '这': ['zhè', 'this'],
  '酸': ['suān', 'sour'],
  '重': ['zhòng', 'heavy'],
  '长': ['cháng', 'long'],
  '间': ['jiān', 'room, space'],
  '闹': ['nào', 'noisy, lively'],
  '难': ['nán', 'difficult; bad to…'],
  '静': ['jìng', 'quiet, still'],
  '饭': ['fàn', 'rice, meal'],
  '香': ['xiāng', 'fragrant'],
  '再': ['zài', 'again'],
  '错': ['cuò', 'wrong, mistake'],
  '继': ['jì', 'to continue'],
  '续': ['xù', 'to continue'],
  '加': ['jiā', 'to add'],
  '油': ['yóu', 'oil; (加油 = go for it)'],
  '美': ['měi', 'beautiful'],
  '完': ['wán', 'complete, finished'],
  '琳': ['lín', '(name: Linlin)'],
  '伟': ['wěi', '(name: Xiaowei)']
};

/** Longest match first, capped at the longest key we actually have. */
const MAXLEN = Object.keys(dict).reduce((m, k) => Math.max(m, k.length), 1);

/**
 * Split a Chinese string into dictionary words. Non-Chinese runs (punctuation,
 * spaces) come back as plain chunks with word:null so callers can pass them
 * through untouched.
 */
export function tokenize(text) {
  const out = [];
  let i = 0;
  while (i < text.length) {
    const ch = text[i];
    if (!/[一-鿿]/.test(ch)) {
      const last = out[out.length - 1];
      if (last && last.word === null) last.text += ch;
      else out.push({ text: ch, word: null });
      i++;
      continue;
    }
    let hit = null;
    for (let n = Math.min(MAXLEN, text.length - i); n >= 1; n--) {
      const slice = text.slice(i, i + n);
      if (dict[slice]) { hit = slice; break; }
    }
    if (hit) { out.push({ text: hit, word: hit }); i += hit.length; }
    else { out.push({ text: ch, word: ch }); i++; }   // unknown char, still hoverable
  }
  return out;
}

export function lookup(word) {
  const e = dict[word];
  return e ? { zh: word, py: e[0], en: e[1] } : { zh: word, py: '', en: '' };
}
