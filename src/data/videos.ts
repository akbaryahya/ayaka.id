import type { ImageMetadata } from 'astro';
import type { Localized } from '@/i18n/types';
import ayakaRadiance from '@/assets/images/custom/ayaka-portrait-radiance.jpg';
import ayakaSpringbloom from '@/assets/images/custom/ayaka-portrait-springbloom.jpg';
import heroSanctuary from '@/assets/images/custom/hero-sanctuary-backdrop.jpg';
import winterHearth from '@/assets/images/custom/winter-hearth-christmas.jpg';
import kamisatoCrest from '@/assets/images/custom/kamisato-frost-crest.jpg';

export interface VideoItem {
  id: string;
  kind: Localized;
  title: Localized;
  year: string;
  poster: ImageMetadata;
}

/**
 * Verified official Genshin Impact YouTube video IDs for Kamisato Ayaka.
 * Uses local posters so zero third-party requests fire until Theater Mode opens.
 */
export const OFFICIAL_VIDEOS: VideoItem[] = [
  {
    id: 'vsCO7C416bs',
    kind: { en: 'Character Teaser', id: 'Teaser Karakter', zh: '角色 PV' },
    title: {
      en: 'Kamisato Ayaka: The Homeward Heron',
      id: 'Kamisato Ayaka: The Homeward Heron',
      zh: '神里绫华：「白鹭归庭」',
    },
    year: '2021',
    poster: ayakaRadiance,
  },
  {
    id: '5RCsr1Y8UZA',
    kind: { en: 'Character Demo', id: 'Demo Karakter', zh: '角色演示' },
    title: {
      en: 'Kamisato Ayaka: Camellia in Winter Snow',
      id: 'Kamisato Ayaka: Camellia in Winter Snow',
      zh: '神里绫华：「寒椿吹雪」',
    },
    year: '2021',
    poster: winterHearth,
  },
  {
    id: 'rAlymhPyKhQ',
    kind: { en: 'Animated Short', id: 'Film Pendek Animasi', zh: '剧情短片' },
    title: {
      en: 'Tsubaki in Thawing Snow',
      id: 'Tsubaki in Thawing Snow',
      zh: '「雪霁逢椿」',
    },
    year: '2022',
    poster: heroSanctuary,
  },
  {
    id: 'hUDhKYxGh0M',
    kind: { en: 'Collected Miscellany', id: 'Collected Miscellany', zh: '拾枝杂谈' },
    title: {
      en: 'Kamisato Ayaka: Snowdance Heron',
      id: 'Kamisato Ayaka: Snowdance Heron',
      zh: '神里绫华：「雪舞白鹭」',
    },
    year: '2021',
    poster: kamisatoCrest,
  },
  {
    id: 'co59abJjokc',
    kind: { en: 'Outfit Teaser', id: 'Teaser Busana', zh: '衣装 PV' },
    title: {
      en: 'Teyvat Style – Flowers Between Pages',
      id: 'Teyvat Style – Flowers Between Pages',
      zh: '提瓦特风尚 ·「花时来信」',
    },
    year: '2023',
    poster: ayakaSpringbloom,
  },
];
