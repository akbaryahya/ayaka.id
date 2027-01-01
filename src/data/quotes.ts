import type { Localized } from '@/i18n/types';

export type QuoteCategory = 'idle' | 'combat' | 'seasonal' | 'lore';

export interface QuoteEntry {
  id: string;
  category: QuoteCategory;
  source: Localized;
  text: Localized;
  jp?: string;
  zhOriginal?: string;
}

export const SNOW_QUOTE: QuoteEntry = {
  id: 'when-it-snows',
  category: 'seasonal',
  source: {
    en: 'Voice-Over · When It Snows (Man’yōshū allusion)',
    id: 'Voice-Over · Saat Salju Turun (kutipan waka Man’yōshū)',
    zh: '语音 · 下雪的时候（化用《万叶集》古歌）',
  },
  text: {
    en: 'The world’s once-silver-covered snow thaws to expose the fruit’s glimmer on frost-covered limbs. How picturesque! The only thing missing from this scene is some tea.',
    id: 'Salju yang pernah menyelimuti dunia dengan kilau perak kini mencair, menampakkan kilau buah merah di dahan berembun. Sungguh indah bak lukisan! Satu-satunya yang kurang dari pemandangan ini hanyalah secangkir teh.',
    zh: '「雪霁银妆素，桔高映琼枝。」嗯…美景当前，只差一壶茶与之相衬呢。',
  },
  jp: '「この雪の消残る時にいざ行かな山橘の実の照るも見む」…美しい景色には、やはりお茶が欲しいですね。',
  zhOriginal: '「雪霁银妆素，桔高映琼枝。」嗯…美景当前，只差一壶茶与之相衬呢。',
};

export const QUOTES: QuoteEntry[] = [
  {
    id: 'blade-duty',
    category: 'idle',
    source: {
      en: 'Idle Voice-Over',
      id: 'Voice-Over Santai',
      zh: '闲置语音',
    },
    text: {
      en: 'A blade embraces its duty as a jeweler cherishes their gems.',
      id: 'Sebilah pedang memeluk tugasnya sebagaimana perajin permata menjaga mutiaranya.',
      zh: '若知是梦何须醒，不比真如一相会——剑士当如匠人惜玉般守护剑道之责。',
    },
    jp: '刀は己の務めを抱くもの。細工師が宝石を慈しむように。',
  },
  SNOW_QUOTE,
  {
    id: 'senho-poem',
    category: 'combat',
    source: {
      en: 'Kamisato Art: Senho — Talent Poem',
      id: 'Kamisato Art: Senho — Puisi Talenta',
      zh: '神里流·霰步 — 天赋诗句',
    },
    text: {
      en: 'Feathers fleeting wet / the white heron treads water / a sight without flaw.',
      id: 'Bulu sekilas basah / bangau putih menapak air / pemandangan tanpa cela.',
      zh: '滴羽沾霜露，白鹭踏波行，净影本无瑕。',
    },
    jp: '濡羽しとどに、白鷺の水を踏む姿、実に無瑕なり。',
  },
  {
    id: 'hyouka-poem',
    category: 'combat',
    source: {
      en: 'Kamisato Art: Hyouka — Talent Description',
      id: 'Kamisato Art: Hyouka — Deskripsi Talenta',
      zh: '神里流·冰华 — 天赋诗句',
    },
    text: {
      en: 'Clouds shroud the moonlit night. Longing descends like a fog, filling the one detained with wanderlust.',
      id: 'Awan menyelimuti malam berbulan. Kerinduan turun bagai kabut, memenuhi jiwa yang tertahan dengan hasrat berkelana.',
      zh: '晴云胧月夜，妄执如雾，心生慕旅之情。',
    },
  },
  {
    id: 'soumetsu-poem',
    category: 'combat',
    source: {
      en: 'Kamisato Art: Soumetsu — Talent Description',
      id: 'Kamisato Art: Soumetsu — Deskripsi Talenta',
      zh: '神里流·霜灭 — 天赋诗句',
    },
    text: {
      en: 'The blizzard veils the heron’s thoughts, pity heavy in its heart.',
      id: 'Badai salju menyelubungi pikiran sang bangau, belas kasih sarat di dalam hatinya.',
      zh: '寒吹雪掩白鹭思，满怀怜悯落霜华。',
    },
  },
  {
    id: 'folding-fan-lore',
    category: 'lore',
    source: {
      en: 'Namecard · Kamisato Ayaka: Folding Fan',
      id: 'Namecard · Kamisato Ayaka: Folding Fan',
      zh: '名片 · 神里绫华·寒扇',
    },
    text: {
      en: 'Ayaka does constantly change out the fans she carries with her, of course. If you’re buying her some as gifts, forget about summer or throwing fans. Dance or tea fans might make for a decent choice.',
      id: 'Tentu saja Ayaka sering berganti kipas yang dibawanya. Jika kamu ingin membelikannya hadiah, lupakan kipas musim panas atau kipas lempar—kipas tari atau kipas upacara teh adalah pilihan tepat.',
      zh: '绫华随身携带的折扇自然常换常新。若要买来相赠，夏扇与铁扇便不必考虑，舞扇或茶扇或许会是不错的选择。',
    },
  },
];
