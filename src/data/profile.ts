import type { Localized } from '@/i18n/types';

export interface BiodataRow {
  label: Localized;
  value: Localized;
}

export interface VoiceActor {
  region: string;
  name: string;
}

export interface TriviaItem {
  id: string;
  tag: Localized;
  title: Localized;
  body: Localized;
  stamp?: string;
}

export interface RelationshipItem {
  id: string;
  name: Localized;
  role: Localized;
  summary: Localized;
  kanji: string;
}

export interface GlossaryEntry {
  term: string;
  definition: Localized;
}

export const BIODATA_ROWS: BiodataRow[] = [
  {
    label: { en: 'Full Name', id: 'Nama Lengkap', zh: '全名' },
    value: {
      en: 'Kamisato Ayaka (神里綾華)',
      id: 'Kamisato Ayaka (神里綾華)',
      zh: '神里绫华（Kamisato Ayaka）',
    },
  },
  {
    label: { en: 'Titles & Epithets', id: 'Gelar & Julukan', zh: '称号与美称' },
    value: {
      en: 'Frostflake Heron · Shirasagi Himegimi ("Princess of the White Heron")',
      id: 'Frostflake Heron · Shirasagi Himegimi ("Putri Bangau Putih")',
      zh: '白鹭霜华 · 白鹭公主（神里家大小姐）',
    },
  },
  {
    label: { en: 'Affiliation', id: 'Afiliasi', zh: '所属势力' },
    value: {
      en: 'Inazuma — Yashiro Commission (Kamisato Clan)',
      id: 'Inazuma — Komisi Yashiro (Klan Kamisato)',
      zh: '稻妻 — 社奉行（神里家）',
    },
  },
  {
    label: { en: 'Birthday', id: 'Ulang Tahun', zh: '生日' },
    value: { en: 'September 28', id: '28 September', zh: '9 月 28 日' },
  },
  {
    label: { en: 'Vision & Weapon', id: 'Vision & Senjata', zh: '神之眼与武器' },
    value: {
      en: 'Cryo · Sword (Katana in lore)',
      id: 'Cryo · Pedang (Katana dalam lore)',
      zh: '冰元素 · 单手剑（神里流太刀）',
    },
  },
  {
    label: { en: 'Constellation', id: 'Konstelasi', zh: '命之座' },
    value: {
      en: 'Grus Nivis (Snow Heron)',
      id: 'Grus Nivis (Bangau Salju)',
      zh: '雪鹤座（Grus Nivis）',
    },
  },
  {
    label: { en: 'Rarity & Release', id: 'Kelangkaan & Rilis', zh: '星级与实装' },
    value: {
      en: '5-Star · Version 2.0 (July 21, 2021)',
      id: 'Bintang 5 · Versi 2.0 (21 Juli 2021)',
      zh: '五星 · 2.0 版本（2021 年 7 月 21 日）',
    },
  },
  {
    label: { en: 'Special Dish', id: 'Hidangan Spesial', zh: '特色料理' },
    value: {
      en: 'Snow on the Hearth (special Sakura Mochi)',
      id: 'Snow on the Hearth (varian spesial Sakura Mochi)',
      zh: '红炉一点雪（绯樱饼特色料理）',
    },
  },
  {
    label: { en: 'Friendship Namecard', id: 'Namecard Persahabatan', zh: '好感名片' },
    value: {
      en: 'Kamisato Ayaka: Folding Fan',
      id: 'Kamisato Ayaka: Folding Fan',
      zh: '神里绫华·寒扇',
    },
  },
  {
    label: { en: 'Envisaged Echo', id: 'Envisaged Echo', zh: '绘想游迹' },
    value: {
      en: 'Frostflake Heron (Imaginarium Theater cosmetic trail)',
      id: 'Frostflake Heron (efek jejak kosmetik Imaginarium Theater)',
      zh: '白鹭霜华（幻想真境剧诗特效拖尾）',
    },
  },
];

export const VOICE_ACTORS: VoiceActor[] = [
  { region: 'JP', name: 'Saori Hayami' },
  { region: 'EN', name: 'Erica Mendez' },
  { region: 'CN', name: 'Xiao N (小N)' },
  { region: 'KR', name: 'Lee Yoo-ri' },
];

export const STORY_COLUMNS: { heading: Localized; paragraphs: Localized<string[]> }[] = [
  {
    heading: {
      en: 'Shirasagi Himegimi — The Public Face',
      id: 'Shirasagi Himegimi — Wajah Publik Klan',
      zh: '白鹭公主 — 社奉行的端庄仪范',
    },
    paragraphs: {
      en: [
        'As the eldest daughter of the noble Kamisato Clan, Ayaka shares the stewardship of Inazuma’s Yashiro Commission with her older brother Kamisato Ayato. While Ayato navigates political currents behind closed doors, Ayaka oversees internal clan affairs, cultural rites, and direct outreach to the citizens of Hanamizaka.',
        'Her grace, discipline, and willingness to step in personally for everyday townsfolk earned her the affectionate title Shirasagi Himegimi—the Princess of the White Heron—and placed her at the center of the resistance against the Vision Hunt Decree.',
      ],
      id: [
        'Sebagai putri sulung Klan Kamisato yang terhormat, Ayaka berbagi tanggung jawab memimpin Komisi Yashiro bersama kakaknya, Kamisato Ayato. Sementara Ayato menangani arus politik di balik layar, Ayaka mengelola urusan internal klan, upacara budaya, serta menyapa langsung warga Hanamizaka.',
        'Keanggunan, disiplin, dan ketulusannya membantu persoalan rakyat membuatnya dijuluki Shirasagi Himegimi—Putri Bangau Putih—serta menjadi tokoh sentral dalam menentang Dekrit Perburuan Vision.',
      ],
      zh: [
        '作为稻妻名门神里家的大小姐，神里绫华与兄长神里绫人共同执掌社奉行。兄长于幕后周旋政务，而绫华则细心打理家族内务、祭典仪轨，并亲自走进花见坂街头倾听百姓所需。',
        '她兼具端庄礼度与亲民仁心，因此被稻妻民众尊称为「白鹭公主」，也在稻妻主线中挺身而出，携手旅行者直面眼狩令之困局。',
      ],
    },
  },
  {
    heading: {
      en: 'Behind the Fan — An Ordinary Girl & "Tsubaki"',
      id: 'Di Balik Kipas — Gadis Biasa & "Tsubaki"',
      zh: '折扇之后 — 寻常少女与「椿」的遗愿',
    },
    paragraphs: {
      en: [
        'Noble prestige carries quiet distance: few dare approach her simply as a friend. In her Story Quest (Grus Nivis Chapter: Act I), following notes left by her late mother Kamisato Kayo under the pseudonym "Tsubaki"—a camellia enduring winter snow—Ayaka discovers her mother’s wish to live without regret.',
        'That realization culminates on Amakane Island, where she writes on the festival prayer board, gifts the Traveler the White Heron Hairpin, and dances beneath moonlight in the shallow waters of Chinju Forest.',
      ],
      id: [
        'Status bangsawan membawa jarak sunyi: tak banyak orang berani mendekatinya sekadar sebagai sahabat biasa. Dalam Story Quest Grus Nivis Babak I, menelusuri catatan mendiang ibunya Kamisato Kayo dengan nama samaran "Tsubaki"—kamelia yang mekar menembus salju—Ayaka belajar untuk hidup tanpa penyesalan.',
        'Puncaknya terjadi di Pulau Amakane, saat ia menulis harapan di papan doa festival, menghadiahkan Jepit Rambut Bangau Putih kepada Pengembara, lalu menari di aliran air Hutan Chinju di bawah cahaya bulan.',
      ],
      zh: [
        '高门身份亦带来无声的距离感，鲜有人敢以寻常友人之礼与她相交。在传说任务「雪鹤之章·第一幕」中，循着亡母神里华代以「椿」为名留下的笔记，绫华读懂了母亲心中不留遗憾的憧憬。',
        '这份释然最终在甘金岛祭典上化作行动：她在绘马板写下心愿，赠予旅行者「白鹭发簪」，并于镇守之森的月色清溪中翩然起舞。',
      ],
    },
  },
];

export const TRIVIA_ITEMS: TriviaItem[] = [
  {
    id: 'ikebana',
    tag: { en: 'Patron of Arts', id: 'Pelindung Seni', zh: '花道赞助' },
    title: { en: 'Ikebana Prodigy & Benefactor', id: 'Bakat & Donatur Ikebana', zh: '花道奇才与资助人' },
    body: {
      en: 'From childhood her floral arrangements surpassed senior masters. During the Irodori Festival, Saimon Eri reveals Ayaka quietly funds Inazuma’s ikebana preservation—sometimes out of her own personal savings.',
      id: 'Sejak kecil rangkaian bunganya melampaui para guru senior. Di Festival Irodori, Saimon Eri mengungkap bahwa Ayaka diam-diam mendanai pelestarian seni ikebana Inazuma, terkadang dari tabungan pribadinya sendiri.',
      zh: '自幼花道造诣便胜过诸多名师。容彩祭期间，西门惠里透露绫华长期暗中出资扶持稻妻花道传承，甚至常动用个人积蓄。',
    },
  },
  {
    id: 'hearth',
    tag: { en: 'Signature Dish', id: 'Hidangan Khas', zh: '特色料理' },
    title: { en: 'Snow on the Hearth', id: 'Snow on the Hearth', zh: '红炉一点雪' },
    body: {
      en: 'Her crafted variant of Sakura Mochi, delicately pressed with the Kamisato camellia crest. She loves warm tea and enthusiastically learns overseas dishes like Mushroom Pizza, though she dislikes overly greasy food.',
      id: 'Varian istimewa Sakura Mochi dengan cetakan motif kamelia Kamisato. Ia menggemari teh hangat dan antusias mencoba resep luar Inazuma seperti Mushroom Pizza, namun kurang menyukai makanan terlalu berminyak.',
      zh: '精心烹制的绯樱饼特色料理，饼面印有神里家纹。她偏爱清茶与雅致点心，也乐于尝试异国风味（如烤蘑菇披萨），唯独不喜过于油腻的食物。',
    },
    stamp: '紅炉',
  },
  {
    id: 'novels',
    tag: { en: 'Quiet Hobby', id: 'Hobi Rahasia', zh: '私下爱好' },
    title: { en: 'Yae Publishing Light Novels', id: 'Penggemar Novel Ringan Yae', zh: '八重堂轻小说读者' },
    body: {
      en: 'Behind her composed calligraphy and shogi practice, Ayaka secretly collects Yae Publishing House titles—missing shop copies of "A Legend of Sword" Vol. 5 and "The Princess of the Fallen Nation" rest in the Yashiro study.',
      id: 'Di balik ketekunan kaligrafi dan shogi, Ayaka diam-diam mengoleksi novel ringan terbitan Yae Publishing House—jilid yang hilang di toko ternyata tersimpan rapi di ruang baca Komisi Yashiro.',
      zh: '在书法、茶道与将棋之外，绫华私下颇爱阅读八重堂轻小说——书店缺货的《沉秋拾剑录》第五卷与《亡国公主》便静静躺在社奉行书房里。',
    },
  },
  {
    id: 'fan-etiquette',
    tag: { en: 'Namecard Lore', id: 'Kisah Namecard', zh: '名片考据' },
    title: { en: 'Dance & Tea Fans Only', id: 'Kipas Tari & Upacara Teh', zh: '舞扇与茶扇之选' },
    body: {
      en: 'Her Friendship 10 Namecard notes that she frequently changes fans—and warns gift-givers to skip summer or throwing fans in favor of refined dance or tea-ceremony fans.',
      id: 'Namecard Persahabatan Level 10 miliknya mencatat bahwa ia sering berganti kipas—jika ingin memberinya hadiah, lupakan kipas musim panas atau kipas lempar; pilihlah kipas tari atau kipas upacara teh.',
      zh: '好感名片「神里绫华·寒扇」提到她常更换随身折扇：若想相赠，切莫挑选夏扇或铁扇，精巧的舞扇或茶扇才是上选。',
    },
  },
  {
    id: 'idol',
    tag: { en: 'Teyvat Travel Guide', id: 'Teyvat Travel Guide', zh: '提瓦特游览指南' },
    title: { en: 'Turned Down Being an Idol 6×', id: 'Menolak Jadi Idol 6 Kali', zh: '六度婉拒偶像邀约' },
    body: {
      en: 'In Teyvat Travel Guide: Inazuma, Alice recounts repeatedly inviting Ayaka to join a Teyvat idol troupe—and Ayaka politely, firmly declined six separate times.',
      id: 'Dalam Teyvat Travel Guide: Inazuma, Alice mencatat dirinya berulang kali mengajak Ayaka bergabung ke grup idol Teyvat, dan Ayaka menolaknya dengan sopan sebanyak enam kali.',
      zh: '艾莉丝在《提瓦特游览指南·稻妻篇》中记载，她曾屡次盛邀绫华加入提瓦特偶像组合，而绫华始终彬彬有礼地婉拒了整整六次。',
    },
  },
  {
    id: 'waiting',
    tag: { en: 'Community Legend', id: 'Legenda Komunitas', zh: '玩家佳话' },
    title: { en: 'The "Waiting for Ayaka" Era', id: 'Era "Waiting for Ayaka"', zh: '「等神里」的漫长约定' },
    body: {
      en: 'Because she appeared in Genshin Impact’s Closed Beta long before Inazuma opened, fans saved Primogems for nearly a full year until her Version 2.0 banner finally arrived.',
      id: 'Karena sudah hadir sejak Closed Beta jauh sebelum Inazuma dibuka, komunitas menabung Primogem hampir setahun penuh hingga banner Versi 2.0 miliknya akhirnya tiba.',
      zh: '早在内测时期便已亮相，却直到 2.0 稻妻版本才正式实装，令无数玩家攒下近一年的原石守候，成为社区经典佳话。',
    },
  },
];

export const RELATIONSHIPS: RelationshipItem[] = [
  {
    id: 'ayato',
    name: { en: 'Kamisato Ayato', id: 'Kamisato Ayato', zh: '神里绫人' },
    role: { en: 'Older Brother · Head of Clan', id: 'Kakak Laki-laki · Kepala Klan', zh: '兄长 · 神里家家主' },
    summary: {
      en: 'The elder brother she deeply respects and relies upon to shoulder the clan’s political burdens together.',
      id: 'Kakak yang sangat ia hormati dan andalkan untuk bersama-sama memikul kehormatan Klan Kamisato.',
      zh: '她深深敬重并信赖的兄长，兄妹二人一内一外共同维系社奉行与神里家声望。',
    },
    kanji: '兄',
  },
  {
    id: 'thoma',
    name: { en: 'Thoma', id: 'Thoma', zh: '托马' },
    role: { en: 'Chief Retainer · Closest Confidant', id: 'Kepala Pelayan · Sahabat Terdekat', zh: '家政官 · 挚友' },
    summary: {
      en: 'The warm-hearted Kamisato household retainer who brings laughter to the estate and watches over Ayaka like family.',
      id: 'Pengurus rumah tangga Klan Kamisato yang hangat, selalu mencairkan suasana dan menjaga Ayaka layaknya keluarga.',
      zh: '开朗体贴的神里家家政官，总能化解凝重气氛，如家人般悉心照料绫华起居。',
    },
    kanji: '友',
  },
  {
    id: 'yoimiya',
    name: { en: 'Yoimiya', id: 'Yoimiya', zh: '宵宫' },
    role: { en: 'Naganohara Fireworks · Bright Friend', id: 'Kembang Api Naganohara · Sahabat Ceria', zh: '长野原烟花店 · 挚友' },
    summary: {
      en: 'Radiant, spontaneous, and lively—the joyful summer-spark counterpoint to Ayaka’s serene winter composure.',
      id: 'Penuh semangat dan ceria—kontras kembang api musim panas yang melengkapi ketenangan salju Ayaka.',
      zh: '热情明朗的烟花少女，她如夏夜焰火般的活力恰好映衬出绫华冬雪般的静雅。',
    },
    kanji: '花火',
  },
  {
    id: 'traveler',
    name: { en: 'The Traveler', id: 'Pengembara (Traveler)', zh: '旅行者' },
    role: { en: 'Irreplaceable Friend', id: 'Sahabat Istimewa', zh: '无可替代的挚友' },
    summary: {
      en: 'The rare companion before whom she can set down her noble formality, share a festival night, and dance under the moon.',
      id: 'Sahabat istimewa tempat ia bisa menanggalkan topeng bangsawan, menikmati malam festival, dan menari di bawah rembulan.',
      zh: '令她得以放下礼节与拘束、共赴祭典并献上月下独舞的珍贵知己。',
    },
    kanji: '絆',
  },
];

export const GLOSSARY: Record<string, GlossaryEntry> = {
  shirasagi: {
    term: 'Shirasagi Himegimi',
    definition: {
      en: 'Japanese title meaning "Princess of the White Heron" (白鷺の姫君), reflecting Ayaka’s purity and grace.',
      id: 'Gelar Jepang bermakna "Putri Bangau Putih" (白鷺の姫君), melambangkan kemurnian dan keanggunan Ayaka.',
      zh: '意为「白鹭公主」（白鷺の姫君），赞誉绫华高洁端庄的仪态。',
    },
  },
  yashiro: {
    term: 'Yashiro Commission',
    definition: {
      en: 'One of Inazuma’s Tri-Commission branches, led by the Kamisato Clan and entrusted with ceremonies and culture.',
      id: 'Salah satu dari Tri-Komisi Inazuma yang dipimpin Klan Kamisato untuk mengurus kebudayaan dan upacara suci.',
      zh: '稻妻三奉行之一，由神里家执掌，司职祭典仪轨与文化民俗。',
    },
  },
  grus: {
    term: 'Grus Nivis',
    definition: {
      en: 'Latin for "Snow Heron" (雪鹤座), Kamisato Ayaka’s constellation and Story Quest chapter name.',
      id: 'Bahasa Latin untuk "Bangau Salju" (雪鹤座), nama konstelasi sekaligus bab Story Quest Kamisato Ayaka.',
      zh: '拉丁语意为「雪鹤」（雪鹤座），神里绫华的命之座与传说任务章名。',
    },
  },
  tsubaki: {
    term: 'Tsubaki',
    definition: {
      en: 'Japanese camellia that blooms through winter snow—the Kamisato Clan crest motif and her mother Kamisato Kayo’s pseudonym.',
      id: 'Bunga kamelia Jepang yang mekar di tengah salju—motif lambang Klan Kamisato sekaligus nama samaran ibunya, Kamisato Kayo.',
      zh: '凌冬绽放的山茶花——神里家纹原型，亦是母亲神里华代留下的化名。',
    },
  },
};
