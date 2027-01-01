import type { ImageMetadata } from 'astro';
import type { Localized } from '@/i18n/types';
import ayakaRadiance from '@/assets/images/custom/ayaka-portrait-radiance.jpg';
import ayakaSpringbloom from '@/assets/images/custom/ayaka-portrait-springbloom.jpg';
import ayakaChibi from '@/assets/images/custom/ayaka-chibi-mascot.jpg';
import heroSanctuary from '@/assets/images/custom/hero-sanctuary-backdrop.jpg';
import winterHearth from '@/assets/images/custom/winter-hearth-christmas.jpg';
import kamisatoCrest from '@/assets/images/custom/kamisato-frost-crest.jpg';
import springbloomPlate from '@/assets/images/custom/springbloom-botanical-plate.jpg';

export type GalleryCategory = 'portrait' | 'original' | 'crest' | 'winter';

export interface GalleryItem {
  id: string;
  title: Localized;
  category: GalleryCategory;
  image: ImageMetadata;
  alt: Localized;
  caption: Localized;
  releaseYear: string;
  sourceLabel: Localized;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'ayaka-radiance-portrait',
    title: {
      en: 'Kamisato Ayaka — Flawless Radiance',
      id: 'Kamisato Ayaka — Flawless Radiance',
      zh: '神里绫华 —「莹辉流华」',
    },
    category: 'portrait',
    image: ayakaRadiance,
    alt: {
      en: 'Editorial anime portrait of Kamisato Ayaka in her Flawless Radiance samurai-kimono holding an open silver-blue folding fan beneath snow-dusted sakura blossoms.',
      id: 'Potret editorial anime Kamisato Ayaka dalam kimono-samurai Flawless Radiance memegang kipas lipat biru perak di bawah ranting sakura bersalju.',
      zh: '身着「莹辉流华」礼仪武士和服、手持冰蓝折扇伫立于覆雪绯樱下的神里绫华立绘。',
    },
    caption: {
      en: 'Signature portrait in her Inazuman ceremonial attire—bearing the hexagonal Kamisato Crest on her chestplate, folding fan in hand beneath falling snow.',
      id: 'Potret utama dalam busana seremonial Inazuma—lengkap dengan Lambang Klan Kamisato heksagonal di pelindung dada dan kipas sensu di bawah salju turun.',
      zh: '身着稻妻礼仪衣装的标志性肖像，胸甲镌刻神里六角家纹，于落雪绯樱间轻展折扇。',
    },
    releaseYear: '2027 · Portrait',
    sourceLabel: {
      en: 'Original ayaka.id Sanctuary Suite',
      id: 'Koleksi Orisinal Suaka ayaka.id',
      zh: 'ayaka.id 原创霜华画报系列',
    },
  },
  {
    id: 'ayaka-springbloom-portrait',
    title: {
      en: 'Kamisato Ayaka — Springbloom Missive',
      id: 'Kamisato Ayaka — Springbloom Missive',
      zh: '神里绫华 —「花时来信」',
    },
    category: 'portrait',
    image: ayakaSpringbloom,
    alt: {
      en: 'Editorial anime portrait of Kamisato Ayaka in her Fontaine-inspired Springbloom Missive gown with floral straw hat and sky-blue folding fan on a sunlit flower terrace.',
      id: 'Potret editorial anime Kamisato Ayaka dalam gaun bergaya Fontaine Springbloom Missive bertopi jerami bunga sambil memegang kipas sutra biru di teras bunga.',
      zh: '身着枫丹风格「花时来信」礼裙与花饰草帽、手持天青绢扇的神里绫华立绘。',
    },
    caption: {
      en: 'Her Version 3.4 Fontaine travel gown rendered amid sunlit pansies, lavender, and roses—paired with her sky-blue silk fan.',
      id: 'Gaun perjalanan Fontaine Versi 3.4 miliknya di tengah bunga pansy, lavender, dan mawar bermandikan cahaya hangat bersama kipas sutra birunya.',
      zh: '重现 3.4 版本枫丹风格旅装礼裙，在三色堇、薰衣草与蔷薇掩映中展露温婉笑意。',
    },
    releaseYear: '2027 · Portrait',
    sourceLabel: {
      en: 'Original ayaka.id Sanctuary Suite',
      id: 'Koleksi Orisinal Suaka ayaka.id',
      zh: 'ayaka.id 原创霜华画报系列',
    },
  },
  {
    id: 'ayaka-chibi-tea',
    title: {
      en: 'Tea & Snow on the Hearth (Chibi Sticker)',
      id: 'Teh Hangat & Snow on the Hearth (Chibi)',
      zh: '清茶与红炉一点雪（Q 版徽章）',
    },
    category: 'portrait',
    image: ayakaChibi,
    alt: {
      en: 'Cute chibi sticker illustration of Kamisato Ayaka holding a steaming porcelain teacup beside a plate of pink Sakura Mochi surrounded by tiny snowflakes and cherry petals.',
      id: 'Ilustrasi chibi menggemaskan Kamisato Ayaka memegang cangkir teh hangat di samping piring Sakura Mochi dengan kristal es dan kelopak sakura.',
      zh: '手捧热茶、身旁摆着绯樱饼「红炉一点雪」的可爱 Q 版神里绫华贴纸插画。',
    },
    caption: {
      en: 'Chibi sanctuary mascot celebrating her love for warm tea and her specialty dish Snow on the Hearth.',
      id: 'Maskot chibi suaka yang merayakan kesukaannya pada teh hangat dan hidangan spesialnya, Snow on the Hearth.',
      zh: '展现绫华喜爱清茶与特色料理「红炉一点雪」的本站原创 Q 版形象。',
    },
    releaseYear: '2027 · Chibi',
    sourceLabel: {
      en: 'Original ayaka.id Sanctuary Suite',
      id: 'Koleksi Orisinal Suaka ayaka.id',
      zh: 'ayaka.id 原创霜华画报系列',
    },
  },
  {
    id: 'hero-sanctuary',
    title: {
      en: 'Moonlit Chinju Sanctuary',
      id: 'Suaka Cahaya Bulan Chinju',
      zh: '镇守之森月夜霜华',
    },
    category: 'original',
    image: heroSanctuary,
    alt: {
      en: 'Original editorial watercolor illustration of a moonlit Inazuman reflection pond with snow-dusted cherry blossoms, glowing blue flowers, and a distant shrine gate.',
      id: 'Ilustrasi cat air editorial orisinal kolam pantulan Inazuma bermandikan cahaya bulan, sakura bersalju, bunga biru menyala, dan gerbang kuil di kejauhan.',
      zh: '为本站创作的稻妻月夜水景原创插画：覆雪绯樱垂枝、微光蓝花、静谧倒影池与薄雾鸟居。',
    },
    caption: {
      en: 'Key sanctuary atmosphere crafted for ayaka.id’s Hero—blending Chinju Forest stillness, weeping winter sakura, and silver moonlight.',
      id: 'Suasana utama suaka yang dibuat khusus untuk Hero ayaka.id—memadukan ketenangan Hutan Chinju, sakura musim dingin, dan cahaya purnama perak.',
      zh: '专为 ayaka.id 首页绘制的核心氛围画作，融合镇守之森的静谧、覆雪垂樱与清冽月色。',
    },
    releaseYear: '2027 · Scenery',
    sourceLabel: {
      en: 'Original ayaka.id Sanctuary Suite',
      id: 'Koleksi Orisinal Suaka ayaka.id',
      zh: 'ayaka.id 原创霜华画报系列',
    },
  },
  {
    id: 'winter-hearth',
    title: {
      en: 'Snow on the Hearth (Winter Sanctuary)',
      id: 'Snow on the Hearth (Suaka Natal & Musim Dingin)',
      zh: '红炉一点雪（冬雪圣诞雅境）',
    },
    category: 'winter',
    image: winterHearth,
    alt: {
      en: 'Original winter night illustration from a wooden Inazuma veranda overlooking a snowy camellia garden, with a glowing lantern, steaming teacup, sakura mochi, red winter berries, and silver-blue folding fan.',
      id: 'Ilustrasi malam musim dingin dari beranda kayu Inazuma menghadap taman kamelia bersalju, dengan lentera hangat, cangkir teh berasap, sakura mochi, beri merah musim dingin, dan kipas biru perak.',
      zh: '稻妻木廊冬夜原创画作：窗外雪落红椿，案上暖灯、热茶、红炉一点雪樱饼、寒果松枝与冰蓝折扇。',
    },
    caption: {
      en: 'Created for ayaka.id’s Christmas & Winter Snow Mode, inspired by Ayaka’s specialty dish "Snow on the Hearth" and her "When It Snows" Man’yōshū verse.',
      id: 'Dibuat khusus untuk Mode Salju Natal ayaka.id, terinspirasi hidangan spesial "Snow on the Hearth" dan kutipan puisi Man’yōshū miliknya saat salju turun.',
      zh: '为本站圣诞冬雪模式特别绘制，灵感源于神里绫华特色料理「红炉一点雪」及落雪语音中的古和歌意象。',
    },
    releaseYear: '2027 · Seasonal',
    sourceLabel: {
      en: 'Original ayaka.id Sanctuary Suite',
      id: 'Koleksi Orisinal Suaka ayaka.id',
      zh: 'ayaka.id 原创霜华画报系列',
    },
  },
  {
    id: 'kamisato-crest',
    title: {
      en: 'Kamisato Clan Crest (Frost-Gilded Study)',
      id: 'Lambang Klan Kamisato (Studi Emas & Frost)',
      zh: '神里家纹 · 霜金浮雕考据图',
    },
    category: 'crest',
    image: kamisatoCrest,
    alt: {
      en: 'Embossed antique gold-leaf Kamisato Clan Crest featuring a double-lined vertical hexagon with six diamond vertices enclosing a minimalist five-petal camellia blossom on textured ice-washi paper.',
      id: 'Lambang Klan Kamisato bertekstur emas antik timbul menampilkan bingkai heksagonal ganda berujung enam berlian yang membingkai kamelia lima kelopak minimalis di atas kertas ice-washi.',
      zh: '浮雕古金质感神里家纹：六角菱尖双线外框内嵌极简五瓣寒椿，衬以冰和纸纹理与微光冰晕。',
    },
    caption: {
      en: 'Faithful Frostflake Editorial rendering of the official hexagonal tsubaki crest borne on Ayaka’s chestplate, Kamisato Estate, and Snow on the Hearth.',
      id: 'Interpretasi Frostflake Editorial yang setia pada lambang heksagonal tsubaki resmi di pelindung dada Ayaka, Kediaman Kamisato, dan Snow on the Hearth.',
      zh: '忠实还原神里家正式六角寒椿纹样，见于绫华胸甲、神里屋敷与红炉一点雪饼印。',
    },
    releaseYear: '2027 · Heraldry',
    sourceLabel: {
      en: 'Original ayaka.id Sanctuary Suite',
      id: 'Koleksi Orisinal Suaka ayaka.id',
      zh: 'ayaka.id 原创霜华画报系列',
    },
  },
  {
    id: 'springbloom-plate',
    title: {
      en: 'Springbloom Missive — Hanakotoba Botanical Plate',
      id: 'Springbloom Missive — Pelat Botani Hanakotoba',
      zh: '「花时来信」五花博物图版',
    },
    category: 'crest',
    image: springbloomPlate,
    alt: {
      en: 'Botanical watercolor plate on warm cream parchment depicting pansies, lavender, red and white roses, pink sakura blossoms, a striped camellia, a khaki French straw hat, and a pale-blue silk folding fan.',
      id: 'Pelat cat air botani di atas perkamen krem hangat menampilkan bunga pansy, lavender, mawar merah dan putih, sakura merah muda, kamelia, topi jerami khaki Prancis, dan kipas sutra biru pucat.',
      zh: '暖霜色手绘博物图版，细描三色堇、薰衣草、红白玫瑰、樱花与山茶五花，伴以法式卡其草帽与冰蓝绢扇。',
    },
    caption: {
      en: 'Parisian-meets-Inazuma botanical study gathering all five symbolic blooms woven into Ayaka’s Fontaine travel gown.',
      id: 'Studi botani perpaduan Paris dan Inazuma yang menghimpun kelima bunga simbolis pada gaun perjalanan Fontaine milik Ayaka.',
      zh: '融合枫丹复古博物画风与稻妻花语情思，完整收录「花时来信」礼裙上的五种象征花卉。',
    },
    releaseYear: '2027 · Style Study',
    sourceLabel: {
      en: 'Original ayaka.id Sanctuary Suite',
      id: 'Koleksi Orisinal Suaka ayaka.id',
      zh: 'ayaka.id 原创霜华画报系列',
    },
  },
];
