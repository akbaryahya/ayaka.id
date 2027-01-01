import type { Localized } from '@/i18n/types';

export interface OutfitSpec {
  id: 'radiance' | 'springbloom';
  name: Localized;
  cnName: string;
  release: Localized;
  concept: Localized;
  silhouette: Localized<string[]>;
  motifs: Localized;
}

export interface HanakotobaFlower {
  id: string;
  name: Localized;
  jp: string;
  meaning: Localized;
  accentHex: string;
}

export interface ColorSwatch {
  name: Localized;
  hex: string;
  role: Localized;
}

export const OUTFITS: OutfitSpec[] = [
  {
    id: 'radiance',
    name: { en: 'Flawless Radiance', id: 'Flawless Radiance', zh: '莹辉流华' },
    cnName: '莹辉流华',
    release: {
      en: 'Default Ceremonial Attire · Version 2.0',
      id: 'Busana Bawaan Seremonial · Versi 2.0',
      zh: '默认礼仪衣装 · 2.0 版本',
    },
    concept: {
      en: 'A formal Inazuman samurai-kimono balancing courtly nobility with battlefield agility—stamped with the hexagonal Kamisato Clan Crest upon her breastplate.',
      id: 'Kimono-samurai formal Inazuma yang menyeimbangkan wibawa bangsawan dan kelincahan bertarung—berhiaskan Lambang Klan Kamisato heksagonal di pelindung dadanya.',
      zh: '融汇稻妻名门仪态与剑客灵动的礼仪武士和服，胸甲正中镌刻神里家六角寒椿纹。',
    },
    silhouette: {
      en: [
        'Wide-sleeved pale ice-blue kimono paired with an andon hakama pleated skirt',
        'Lightweight lacquered armor plates at chest and waist with antique gold trim',
        'Signature oversized back obi bow, white tabi socks, and dance-grade folding fan (sensu)',
        'Silver-blue hime-cut hair with high ponytail, tied side locks, and small beauty mark below her left eye',
      ],
      id: [
        'Kimono berlengan lebar biru-es dipadukan rok lipit bergaya andon hakama',
        'Pelindung dada dan pinggang ringan beraksen emas antik Inazuma',
        'Pita obi besar di punggung, kaus kaki tabi putih, dan kipas lipat (sensu) bergaya tari',
        'Rambut biru-perak potongan hime-cut dengan kuncir tinggi serta tahi lalat kecil di bawah mata kiri',
      ],
      zh: [
        '冰蓝色振袖和服搭配改良行灯袴百褶裙，轻盈端庄',
        '胸前与腰间点缀古金描边轻甲，兼顾礼制与剑舞机动',
        '标志性宽大背后蝶结、素白足袋与随身舞扇折扇',
        '银蓝色姬发式高马尾配垂侧编发，左眼下方有一颗灵动泪痣',
      ],
    },
    motifs: {
      en: 'Hexagonal Kamisato camellia crest (tsubaki), cherry blossoms, traditional seigaiha waves, white heron plumes, and six-pointed frost crystals.',
      id: 'Lambang heksagonal kamelia Kamisato (tsubaki), kelopak sakura, ombak tradisional seigaiha, bulu bangau putih, dan kristal es bersudut enam.',
      zh: '六角神里寒椿家纹、绯樱落瓣、青海波纹、白鹭羽意象与六瓣冰晶。',
    },
  },
  {
    id: 'springbloom',
    name: { en: 'Springbloom Missive', id: 'Springbloom Missive', zh: '花时来信' },
    cnName: '花时来信',
    release: {
      en: 'Alternate Outfit · Version 3.4 (Warrior’s Spirit)',
      id: 'Busana Alternatif · Versi 3.4 (Warrior’s Spirit)',
      zh: '活动衣装 · 3.4 版本（演武传心）',
    },
    concept: {
      en: 'A travel gown modeled after Fontaine noble fashion discovered inside a light-novel illustration—combining Parisian silhouette poise with Inazuman floral sentiment.',
      id: 'Gaun perjalanan bergaya bangsawan Fontaine yang terinspirasi dari ilustrasi novel ringan—memadukan siluet klasik Eropa dengan kelembutan bahasa bunga Inazuma.',
      zh: '源自轻小说插画灵感的枫丹风格旅装礼裙，将古典欧陆剪裁与稻妻花语柔情融为一体。',
    },
    silhouette: {
      en: [
        'Flared Fontaine pannier skirt with tailored waistcoat and pleated ivory lace',
        'Khaki French straw hat adorned with miniature blooms and satin ribbon',
        'Braided circular updo with gradient cherry-blossom pink ribbons',
        'Crisp white socks paired with vintage brown lace-up heeled boots',
      ],
      id: [
        'Rok mengembang bergaya pannier Fontaine dengan rompi rapi dan renda gading',
        'Topi jerami Prancis warna khaki berhiaskan bunga mungil dan pita satin',
        'Tata rambut kepang melingkar dengan pita gradasi merah muda bunga sakura',
        'Kaus kaki putih bersih dipadukan sepatu hak bertali cokelat bergaya retro',
      ],
      zh: [
        '枫丹经典撑裙廓形配修身马甲与象牙白蕾丝褶边',
        '饰有精致小花与缎带的卡其色法式草帽',
        '柔美环形编发搭配绯樱渐变粉色蝴蝶结缎带',
        '素白中筒袜与复古棕色系带跟鞋',
      ],
    },
    motifs: {
      en: 'Five hanakotoba flowers—pansy, lavender, red & white roses, sakura, and camellia—quietly spelling out longing, patience, and gentle affection.',
      id: 'Lima bunga hanakotoba—pansy, lavender, mawar merah & putih, sakura, dan kamelia—yang diam-diam merangkai pesan kerinduan, penantian, dan kelembutan hati.',
      zh: '三色堇、薰衣草、红白玫瑰、樱花与山茶五花寄情，娓娓道出思念、守候与温柔心意。',
    },
  },
];

export const HANAKOTOBA_FLOWERS: HanakotobaFlower[] = [
  {
    id: 'pansy',
    name: { en: 'Pansy', id: 'Pansy', zh: '三色堇' },
    jp: 'パンジー',
    meaning: { en: '"Please long for me."', id: '"Mohon rindukanlah aku."', zh: '「请思念我。」' },
    accentHex: '#6F58A8',
  },
  {
    id: 'lavender',
    name: { en: 'Lavender', id: 'Lavender', zh: '薰衣草' },
    jp: 'ラベンダー',
    meaning: { en: '"I have been waiting for you."', id: '"Aku telah menantimu."', zh: '「我一直在等待着你。」' },
    accentHex: '#9381C2',
  },
  {
    id: 'roses',
    name: { en: 'Red & White Roses', id: 'Mawar Merah & Putih', zh: '红白玫瑰' },
    jp: '紅白の薔薇',
    meaning: {
      en: 'Deep affection and sincerity of heart.',
      id: 'Kasih sayang mendalam dan ketulusan hati.',
      zh: '深沉爱意与赤诚之心。',
    },
    accentHex: '#C2415A',
  },
  {
    id: 'sakura',
    name: { en: 'Sakura Blossom', id: 'Bunga Sakura', zh: '樱花' },
    jp: '桜',
    meaning: {
      en: 'A tender place to leave thoughts and memories.',
      id: 'Tempat lembut untuk menitipkan kenangan dan rasa.',
      zh: '寄托思绪与回忆之所。',
    },
    accentHex: '#E89BAE',
  },
  {
    id: 'camellia',
    name: { en: 'Camellia (Tsubaki)', id: 'Kamelia (Tsubaki)', zh: '山茶花（椿）' },
    jp: '椿',
    meaning: {
      en: 'Unassuming gentleness and quiet resilience through snow.',
      id: 'Kelembutan bersahaja dan keteguhan menembus salju.',
      zh: '谦逊温柔与凌雪而开的坚韧。',
    },
    accentHex: '#D85A6F',
  },
];

export const PALETTE_RADIANCE: ColorSwatch[] = [
  { name: { en: 'Ice Washi White', id: 'Putih Washi Es', zh: '冰和纸白' }, hex: '#F4F8FB', role: { en: 'Canvas Background', id: 'Latar Utama', zh: '主底色' } },
  { name: { en: 'Kamisato Deep Navy', id: 'Biru Dongker Kamisato', zh: '神里深靛' }, hex: '#1B263B', role: { en: 'Editorial Ink', id: 'Teks Utama', zh: '正文字色' } },
  { name: { en: 'Cryo Periwinkle', id: 'Periwinkle Cryo', zh: '冰雾浅蓝' }, hex: '#6C9BD2', role: { en: 'Primary Accent', id: 'Aksen Utama', zh: '主强调色' } },
  { name: { en: 'Sakura Blossom Pink', id: 'Merah Muda Sakura', zh: '绯樱浅粉' }, hex: '#E89BAE', role: { en: 'Secondary Accent', id: 'Aksen Sekunder', zh: '辅助花色' } },
  { name: { en: 'Inazuma Crest Gold', id: 'Emas Lambang Inazuma', zh: '家纹古金' }, hex: '#C9A96E', role: { en: 'Crest & Hairline', id: 'Lambang & Garis', zh: '纹章金边' } },
];

export const PALETTE_SPRINGBLOOM: ColorSwatch[] = [
  { name: { en: 'Fontaine Cream Lace', id: 'Krem Renda Fontaine', zh: '枫丹蕾丝乳白' }, hex: '#FBF7F4', role: { en: 'Canvas Background', id: 'Latar Utama', zh: '主底色' } },
  { name: { en: 'Warm Charcoal Ink', id: 'Tinta Arang Hangat', zh: '暖炭墨色' }, hex: '#2B252E', role: { en: 'Editorial Ink', id: 'Teks Utama', zh: '正文字色' } },
  { name: { en: 'Sky Ribbon Blue', id: 'Biru Pita Langit', zh: '天青丝带蓝' }, hex: '#7DAEE0', role: { en: 'Primary Accent', id: 'Aksen Utama', zh: '主强调色' } },
  { name: { en: 'Spring Rose Pink', id: 'Mawar Musim Semi', zh: '春蔷薇粉' }, hex: '#E07E98', role: { en: 'Secondary Accent', id: 'Aksen Sekunder', zh: '辅助花色' } },
  { name: { en: 'Khaki Straw Gold', id: 'Emas Jerami Khaki', zh: '草帽卡其金' }, hex: '#C6AE8A', role: { en: 'Trim & Hat Ribbon', id: 'Aksen Topi', zh: '草帽金饰' } },
];
