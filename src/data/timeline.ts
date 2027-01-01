import type { Localized } from '@/i18n/types';

export interface TimelineEntry {
  era: string;
  version: string;
  title: Localized;
  detail: Localized;
}

export const CHRONICLE_TIMELINE: TimelineEntry[] = [
  {
    era: '2020 – 2021',
    version: 'Closed Beta → v2.0',
    title: {
      en: 'The "Waiting for Ayaka" Legend & Inazuma Debut',
      id: 'Legenda "Waiting for Ayaka" & Debut Inazuma',
      zh: '「等神里」佳话与稻妻正式实装',
    },
    detail: {
      en: 'The sole Inazuman character playable in Closed Beta; debuted on July 21, 2021 alongside the Inazuma Archon Quest and Grus Nivis Chapter: Act I (Chinju Forest moonlight dance).',
      id: 'Satu-satunya karakter Inazuma sejak Closed Beta; resmi rilis 21 Juli 2021 bersama Archon Quest Inazuma dan Story Quest Grus Nivis Babak I (tarian cahaya bulan di Hutan Chinju).',
      zh: '内测时期即登场的唯一稻妻角色；2021 年 7 月 21 日随 2.0 稻妻主线与传说任务「雪鹤之章·第一幕」正式实装。',
    },
  },
  {
    era: '2022',
    version: 'Version 2.6',
    title: {
      en: 'Hues of the Violet Garden (Irodori Festival)',
      id: 'Hues of the Violet Garden (Festival Irodori)',
      zh: '堇庭华彩（光华容彩祭）',
    },
    detail: {
      en: 'Co-hosted Inazuma’s grand cultural revival after the Sakoku Decree lifted, revealing her quiet patronage of traditional ikebana arts.',
      id: 'Turut menggerakkan kebangkitan budaya Inazuma pasca pencabutan Dekrit Sakoku, sekaligus mengungkap dukungannya pada pelestarian seni ikebana.',
      zh: '锁国令解除后筹办稻妻文化盛典，展现其暗中资助传统花道传承的赤诚之心。',
    },
  },
  {
    era: '2023',
    version: 'Version 3.4',
    title: {
      en: 'Warrior’s Spirit & Springbloom Missive Debut',
      id: 'Warrior’s Spirit & Debut Springbloom Missive',
      zh: '演武传心与「花时来信」衣装登场',
    },
    detail: {
      en: 'Stepped onto the arena as the Archon’s Emissary in a ceremonial sword exhibition, premiering her Fontaine-inspired Springbloom Missive dress.',
      id: 'Tampil sebagai Utusan Archon dalam ekshibisi pedang seremonial sambil memperkenalkan gaun bergaya Fontaine miliknya, Springbloom Missive.',
      zh: '作为特别嘉宾登台演武，并首次身着源自枫丹风情的「花时来信」礼裙亮相。',
    },
  },
  {
    era: '2023 – 2024',
    version: 'Version 4.3',
    title: {
      en: 'Roses and Muskets (Fontinalia Film Festival)',
      id: 'Roses and Muskets (Festival Film Fontinalia)',
      zh: '蔷薇与铳枪（枫丹电影节）',
    },
    detail: {
      en: 'Journeyed abroad to Fontaine alongside Ayato, Chiori, Chevreuse, and Furina to star in a feature film—expanding her horizons far beyond Inazuma.',
      id: 'Bepergian ke luar negeri menuju Fontaine bersama Ayato, Chiori, Chevreuse, dan Furina untuk membintangi film—menandai langkah barunya di luar Inazuma.',
      zh: '与兄长神里绫人远赴枫丹，携手千织、夏沃蕾与芙宁娜共同出演电影，踏出稻妻走向更广阔的世界。',
    },
  },
  {
    era: '2025 – 2026',
    version: 'Imaginarium Theater',
    title: {
      en: 'Envisaged Echoes: Frostflake Heron',
      id: 'Envisaged Echoes: Frostflake Heron',
      zh: '绘想游迹：白鹭霜华',
    },
    detail: {
      en: 'Received her permanent high-difficulty Echo challenge awarding a frost-and-blossom running trail, alongside a Freeze meta revival with Escoffier and Furina.',
      id: 'Mendapat tantangan Echo permanen berhadiah jejak lari es & kelopak bunga, bersamaan dengan kebangkitan meta tim Freeze modern bersama Escoffier dan Furina.',
      zh: '实装专属高难挑战「白鹭霜华」解锁冰花拖尾特效，同时迎来与爱可菲、芙宁娜配合的现代永冻体系复兴。',
    },
  },
];
