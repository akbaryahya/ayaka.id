import type { Localized } from '@/i18n/types';

export interface TalentEntry {
  kind: Localized;
  name: string;
  cnName: string;
  summary: Localized;
  poem?: Localized;
  meta?: string;
}

export interface ConstellationEntry {
  level: string;
  name: string;
  cnName: string;
  effect: Localized;
}

export interface WeaponRecommendation {
  name: string;
  rarity: '5★' | '4★';
  tag: Localized;
  note: Localized;
}

export interface TeamComp {
  id: string;
  name: Localized;
  members: string[];
  note: Localized;
}

export const TALENTS: TalentEntry[] = [
  {
    kind: { en: 'Normal Attack', id: 'Serangan Normal', zh: '普通攻击' },
    name: 'Kamisato Art: Kabuki',
    cnName: '神里流·倾',
    summary: {
      en: 'Performs up to 5 rapid sword strikes. Charged Attack unleashes a continuous burst of penetrating sword-ki that cuts through multiple targets.',
      id: 'Melancarkan hingga 5 tebasan pedang cepat. Charged Attack melepaskan rentetan energi pedang menembus beberapa musuh sekaligus.',
      zh: '进行至多五段的连续剑击；重击消耗体力，持续释放穿透敌人的凌厉剑气。',
    },
  },
  {
    kind: { en: 'Elemental Skill', id: 'Elemental Skill', zh: '元素战技' },
    name: 'Kamisato Art: Hyouka',
    cnName: '神里流·冰华',
    meta: 'CD 10 s',
    summary: {
      en: 'Summons blooming ice around Ayaka, launching nearby opponents and dealing AoE Cryo DMG.',
      id: 'Memanggil mekarnya bunga es di sekeliling Ayaka, melambungkan musuh terdekat dan mengakibatkan Cryo DMG area.',
      zh: '唤起盛开的冰之花，击飞身边敌人并造成冰元素范围伤害（冷却 10 秒）。',
    },
    poem: {
      en: '"Clouds shroud the moonlit night. Longing descends like a fog, filling the one detained with wanderlust."',
      id: '"Awan menyelimuti malam berbulan. Kerinduan turun bagai kabut, memenuhi jiwa yang tertahan dengan hasrat berkelana."',
      zh: '「晴云胧月夜，妄执如雾，心生慕旅之情。」',
    },
  },
  {
    kind: { en: 'Alternate Sprint', id: 'Alternate Sprint', zh: '替代冲刺' },
    name: 'Kamisato Art: Senho',
    cnName: '神里流·霰步',
    summary: {
      en: 'Cloaks herself in swift frost mist to glide effortlessly across water. Emerging applies Cryo nearby and infuses her sword with Cryo.',
      id: 'Menyelimuti diri dalam kabut es yang melesat di atas air. Saat muncul kembali, menerapkan Cryo ke musuh sekitar dan menyelimuti pedangnya dengan elemen Cryo.',
      zh: '化作激流冰雾疾行水面；现身时对周围施加冰元素附着并获得冰元素附魔。',
    },
    poem: {
      en: '"Feathers fleeting wet / the white heron treads water / a sight without flaw."',
      id: '"Bulu sekilas basah / bangau putih menapak air / pemandangan tanpa cela."',
      zh: '「滴羽沾霜露，白鹭踏波行，净影本无瑕。」',
    },
  },
  {
    kind: { en: 'Elemental Burst', id: 'Elemental Burst', zh: '元素爆发' },
    name: 'Kamisato Art: Soumetsu',
    cnName: '神里流·霜灭',
    meta: 'CD 20 s · 80 Energy',
    summary: {
      en: 'Summons the advancing snowstorm Frostflake Seki no To, repeatedly slicing foes with razor-sharp icy winds before detonating in AoE Cryo DMG.',
      id: 'Memanggil badai salju Frostflake Seki no To yang bergerak maju, menebas musuh berulang kali sebelum meledak mengakibatkan Cryo DMG besar.',
      zh: '以寒风召来持续前行的霜见雪关扉，连绵切割敌人后绽放冰元素范围爆发（冷却 20 秒，80 能量）。',
    },
    poem: {
      en: '"The blizzard veils the heron’s thoughts, pity heavy in its heart."',
      id: '"Badai salju menyelubungi pikiran sang bangau, belas kasih sarat di dalam hatinya."',
      zh: '「寒吹雪掩白鹭思，满怀怜悯落霜华。」',
    },
  },
  {
    kind: { en: '1st Ascension Passive', id: 'Pasif Ascensi 1', zh: '固有天赋一' },
    name: 'Amatsumi Kunitsumi Sanctification',
    cnName: '天罪国罪镇词',
    summary: {
      en: 'After casting Hyouka, Normal and Charged Attack DMG increases by 30% for 6 seconds.',
      id: 'Setelah melancarkan Hyouka, DMG Serangan Normal dan Charged Attack meningkat 30% selama 6 detik.',
      zh: '施放「神里流·冰华」后的 6 秒内，普通攻击与重击造成的伤害提升 30%。',
    },
  },
  {
    kind: { en: '4th Ascension Passive', id: 'Pasif Ascensi 4', zh: '固有天赋二' },
    name: 'Kanten Senmyou Blessing',
    cnName: '寒天宣命祝词',
    summary: {
      en: 'When the Cryo application at the end of Senho hits an enemy, restores 10 Stamina and grants +18% Cryo DMG Bonus for 10 seconds.',
      id: 'Jika penerapan Cryo di akhir Senho mengenai musuh, memulihkan 10 Stamina dan memberi +18% Cryo DMG Bonus selama 10 detik.',
      zh: '「神里流·霰步」结束时的寒冰命中敌人时，恢复 10 点体力并获得 18% 冰元素伤害加成，持续 10 秒。',
    },
  },
  {
    kind: { en: 'Utility Passive', id: 'Pasif Utilitas', zh: '生活天赋' },
    name: 'Fruits of Shinsa',
    cnName: '鉴查心得',
    summary: {
      en: '10% chance to receive double product when crafting Weapon Ascension Materials.',
      id: 'Peluang 10% memperoleh hasil ganda saat membuat Material Ascension Senjata.',
      zh: '合成武器突破素材时，有 10% 概率获得 2 倍产出。',
    },
  },
];

export const CONSTELLATIONS: ConstellationEntry[] = [
  {
    level: 'C1',
    name: 'Snowswept Sakura',
    cnName: '霜杀墨染樱',
    effect: {
      en: 'Cryo Normal and Charged Attacks have a 50% chance to reduce Hyouka’s cooldown by 0.3 s (triggers once every 0.1 s).',
      id: 'Serangan Normal/Charged Cryo memiliki 50% peluang mengurangi CD Hyouka sebesar 0,3 detik (maks setiap 0,1 detik).',
      zh: '普通攻击或重击造成冰元素伤害时，有 50% 几率使「神里流·冰华」冷却缩减 0.3 秒。',
    },
  },
  {
    level: 'C2',
    name: 'Blizzard Blade Seki no To',
    cnName: '三重雪关扉',
    effect: {
      en: 'Soumetsu unleashes 2 additional smaller Frostflake Seki no To storms, each dealing 20% of the main storm’s DMG.',
      id: 'Soumetsu melepaskan 2 badai salju tambahan lebih kecil, masing-masing menghasilkan 20% DMG badai utama.',
      zh: '施放「神里流·霜灭」时额外释放两股较小的霜见雪关扉，各自造成原本 20% 的伤害。',
    },
  },
  {
    level: 'C3',
    name: 'Frostbloom Kamifubuki',
    cnName: '花白锦画纸吹雪',
    effect: {
      en: 'Increases the Level of Kamisato Art: Soumetsu by 3 (maximum upgrade level 15).',
      id: 'Meningkatkan Level Kamisato Art: Soumetsu sebesar 3 (maksimal level 15).',
      zh: '「神里流·霜灭」的技能等级提高 3 级（至多提升至 15 级）。',
    },
  },
  {
    level: 'C4',
    name: 'Ebb and Flow',
    cnName: '盈缺流返',
    effect: {
      en: 'Opponents hit by Soumetsu have their DEF reduced by 30% for 6 seconds.',
      id: 'Musuh yang terkena Soumetsu mengalami pengurangan DEF sebesar 30% selama 6 detik.',
      zh: '受到「神里流·霜灭」伤害的敌人防御力降低 30%，持续 6 秒。',
    },
  },
  {
    level: 'C5',
    name: 'Blossom Cloud Irutsuki',
    cnName: '花云钟入月',
    effect: {
      en: 'Increases the Level of Kamisato Art: Hyouka by 3 (maximum upgrade level 15).',
      id: 'Meningkatkan Level Kamisato Art: Hyouka sebesar 3 (maksimal level 15).',
      zh: '「神里流·冰华」的技能等级提高 3 级（至多提升至 15 级）。',
    },
  },
  {
    level: 'C6',
    name: 'Dance of Suigetsu',
    cnName: '间水月',
    effect: {
      en: 'Every 10 s, gains Usurahi Butou, boosting Charged Attack DMG by 298% until 0.5 s after hitting an enemy.',
      id: 'Setiap 10 detik memperoleh efek Usurahi Butou yang meningkatkan DMG Charged Attack sebesar 298%.',
      zh: '每过 10 秒获得「薄冰舞踏」，使重击造成的伤害提高 298%。',
    },
  },
];

export const WEAPONS: WeaponRecommendation[] = [
  {
    name: 'Mistsplitter Reforged',
    rarity: '5★',
    tag: { en: 'Signature BiS', id: 'Signature Terbaik', zh: '毕业专武' },
    note: {
      en: 'High Base ATK, 44.1% CRIT DMG, and effortless 3-stack Elemental DMG Bonus tailored directly to Ayaka’s Cryo infusion.',
      id: 'Base ATK tinggi, CRIT DMG 44,1%, dan 3 stack Elemental DMG Bonus yang langsung cocok dengan infusi Cryo Ayaka.',
      zh: '高白值与暴击伤害，配合神里流冰附魔轻松叠满三层元素增伤。',
    },
  },
  {
    name: 'Uraku Misugiri / Haran Geppaku Futsu',
    rarity: '5★',
    tag: { en: '5★ Alternatives', id: 'Alternatif 5★', zh: '五星替代' },
    note: {
      en: 'Strong CRIT stat sticks with Normal/Skill scaling; watch CRIT Rate cap when pairing with 4pc Blizzard Strayer.',
      id: 'Stat CRIT kuat dengan bonus Normal/Skill; perhatikan batas CRIT Rate saat memakai 4pc Blizzard Strayer.',
      zh: '优秀双暴面板替代，搭配四冰套时需留意暴击率避免溢出。',
    },
  },
  {
    name: 'Amenoma Kageuchi',
    rarity: '4★',
    tag: { en: 'F2P Inazuma Craftable', id: 'F2P Craft Inazuma', zh: '稻妻锻造首选' },
    note: {
      en: 'Dramatically lowers Energy Recharge needs at R5 so Soumetsu stays ready on every 20-second rotation.',
      id: 'Sangat meringankan kebutuhan Energy Recharge di R5 sehingga Soumetsu selalu siap setiap rotasi 20 detik.',
      zh: '满精大幅缓解充能压力，让大招在每轮 20 秒循环中稳定就绪。',
    },
  },
  {
    name: 'Finale of the Deep',
    rarity: '4★',
    tag: { en: 'F2P Fontaine Craftable', id: 'F2P Craft Fontaine', zh: '枫丹锻造高伤' },
    note: {
      en: 'Higher raw ATK ceiling than Amenoma when paired with strong team healers such as Escoffier or Kokomi.',
      id: 'Potensi ATK lebih tinggi dari Amenoma bila dipasangkan dengan healer kuat seperti Escoffier atau Kokomi.',
      zh: '搭配爱可菲或珊瑚宫心海等治疗角色清掉生命之契后，攻击力上限更高。',
    },
  },
];

export const ARTIFACT_GUIDE: Localized<{ title: string; points: string[] }> = {
  en: {
    title: '4pc Blizzard Strayer (Benchmark) · 4pc Marechaussee Hunter (with Furina)',
    points: [
      'Main Stats: Sands ATK% · Goblet Cryo DMG Bonus · Circlet CRIT DMG (or ATK% if CRIT is saturated)',
      'Substat Priority: Energy Recharge (120–140% depending on team/Amenoma) → CRIT DMG → ATK% → CRIT Rate (~35–45% target with Blizzard Strayer + Cryo Resonance)',
      'Swap to 4pc Marechaussee Hunter against unfreezable bosses whenever Furina is on the team.',
    ],
  },
  id: {
    title: '4pc Blizzard Strayer (Standar) · 4pc Marechaussee Hunter (bersama Furina)',
    points: [
      'Stat Utama: Sands ATK% · Goblet Cryo DMG Bonus · Circlet CRIT DMG (atau ATK% jika CRIT sudah jenuh)',
      'Prioritas Substat: Energy Recharge (120–140% sesuai tim/Amenoma) → CRIT DMG → ATK% → CRIT Rate (target ~35–45% dengan Blizzard Strayer + Resonansi Cryo)',
      'Gunakan 4pc Marechaussee Hunter saat melawan bos kebal Freeze bila Furina ada dalam tim.',
    ],
  },
  zh: {
    title: '冰风迷途的勇士 4 件套（永冻基准）· 逐影猎人 4 件套（搭档芙宁娜）',
    points: [
      '主词条：攻击沙 · 冰元素伤害杯 · 暴击伤害头（暴伤溢出时可选攻击头）',
      '副词条优先级：元素充能效率（120–140%，视天目与队伍而定）→ 暴击伤害 → 百分比攻击力 → 暴击率（四冰+双冰建议 35–45%）',
      '面对无法冻结的首领敌人且携带芙宁娜时，可切换逐影猎人 4 件套。',
    ],
  },
};

export const TEAM_COMPS: TeamComp[] = [
  {
    id: 'escoffier-furina',
    name: {
      en: 'Modern Escoffier–Furina Freeze (2025–2026 Peak)',
      id: 'Freeze Modern Escoffier–Furina (Meta 2025–2026)',
      zh: '现代爱可菲·芙宁娜永冻（2025–2026 巅峰）',
    },
    members: ['Kamisato Ayaka', 'Escoffier', 'Furina', 'Shenhe'],
    note: {
      en: 'Escoffier supplies off-field Cryo sub-DPS, steep Cryo/Hydro RES shred, and seamless team healing that maxes out Furina’s Fanfare while Shenhe amplifies every icy slash.',
      id: 'Escoffier menghadirkan sub-DPS Cryo off-field, pengurangan RES Cryo/Hydro besar, serta healing satu tim untuk memaksimalkan Fanfare Furina sementara Shenhe mendongkrak setiap tebasan es.',
      zh: '爱可菲兼具后台冰伤、高额减抗与全队治疗，完美契合芙宁娜气氛值叠加，再由申鹤冰翎将神里爆发推至极致。',
    },
  },
  {
    id: 'classic-freeze',
    name: {
      en: 'Classic Inazuma–Liyue Freeze',
      id: 'Freeze Klasik Inazuma–Liyue',
      zh: '经典神鹤万心永冻',
    },
    members: ['Kamisato Ayaka', 'Shenhe', 'Kaedehara Kazuha', 'Sangonomiya Kokomi'],
    note: {
      en: 'Timeless crowd-control comfort: Kazuha groups enemies tightly for Soumetsu while Kokomi provides steady Hydro application and Tenacity/TTDS buffs.',
      id: 'Formasi klasik super nyaman: Kazuha mengumpulkan musuh rapi untuk Soumetsu sementara Kokomi menjaga aplikasi Hydro dan buff Tenacity/TTDS.',
      zh: '经久不衰的聚怪永冻体系：万叶聚怪增伤，心海稳定挂水与续航，操作顺手优雅。',
    },
  },
];

export const ECHO_NOTE: Localized = {
  en: 'Unlockable via Imaginarium Theater with Keys of Echoes: completing Ayaka’s solo mastery trial awards a permanent frost-and-blossom running trail that echoes her Senho elegance.',
  id: 'Dapat dibuka melalui Imaginarium Theater dengan Keys of Echoes: menyelesaikan tantangan solo Ayaka menghadiahkan efek jejak lari es & kelopak bunga permanen yang memancarkan keanggunan Senho.',
  zh: '通过幻想真境剧诗「游迹钥匙」解锁专属高难试炼，通关即可永久获得伴随奔跑绽放的冰晶花瓣特效拖尾。',
};
