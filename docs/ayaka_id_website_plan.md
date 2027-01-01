# Blueprint & Dokumentasi Rencana Website: `ayaka.id`

> **Tujuan Dokumen:** Dokumen spesifikasi lengkap (*Product Requirements Document*, *Content Bible*, *Design System*, dan *Technical Architecture*) untuk membangun fan-website didedikasikan bagi **Kamisato Ayaka** (*Genshin Impact*) pada domain **`ayaka.id`**. Dirancang agar dapat langsung dibaca dan dieksekusi oleh AI coding agent maupun developer di IDE.

---

## 1. Visi Proyek & Ruang Lingkup

**`ayaka.id`** adalah situs web *fan-shrine* dan ensiklopedia visual bertema editorial Jepang modern yang merayakan segala hal tentang **Kamisato Ayaka** (*Shirasagi Himegimi*) dari *Genshin Impact*. Fokus utamanya bukan sekadar wiki teks, melainkan pengalaman eksplorasi estetis yang memadukan profil karakter, *lore*, kesukaan/hobi, gaya busana, galeri visual, kutipan ikonik, hingga ringkasan *gameplay*.

| Aspek | Spesifikasi |
| :--- | :--- |
| **Domain Target** | `https://ayaka.id` |
| **Bahasa Utama** | Bahasa Indonesia (disarankan menyediakan toggle **ID / EN** untuk istilah *lore* dan kutipan asli) |
| **Nuansa & Tone** | Elegan, tenang, hangat, puitis, dan rapi — mencerminkan pembawaan bangsawan Inazuma yang ramah dan penuh dedikasi |
| **Status Situs** | *Unofficial Fan Website* (wajib menyertakan disclaimer non-afiliasi dengan HoYoverse / Cognosphere di footer) |

---

## 2. Content Bible: Hasil Riset Lengkap Kamisato Ayaka

Seluruh data di bawah ini merupakan hasil riset terverifikasi untuk dijadikan sumber konten utama (`src/data/`) pada halaman **About**, **Style**, **Gallery**, **Combat**, dan **Quotes**.

### 2.1 Profil & Biodata Inti

| Atribut | Detail |
| :--- | :--- |
| **Nama Lengkap** | Kamisato Ayaka (神里綾華 / *Kamisato Ayaka*) |
| **Gelar & Julukan** | *Frostflake Heron*, **Shirasagi Himegimi** (白鷺の姫君 — Putri Bangau Putih), Nona Kamisato |
| **Region & Afiliasi** | Inazuma — **Yashiro Commission** (Klan Kamisato) |
| **Tanggal Lahir** | 28 September |
| **Elemen (Vision)** | Cryo (Es) |
| **Senjata** | Sword (Katana dalam *lore*) |
| **Konstelasi** | *Grus Nivis* (Bangau Salju) |
| **Kelangkaan & Rilis** | 5-Star — Dirilis resmi pada Versi 2.0 (21 Juli 2021) |
| **Hidangan Spesial** | **"Snow on the Hearth"** (varian spesial dari *Sakura Mochi*) |
| **Pengisi Suara (VA)** | **JP:** Saori Hayami · **EN:** Erica Mendez · **CN:** Xiao N · **KR:** Lee Yoo-ri |

### 2.2 Kepribadian & Latar Belakang (*Lore*)

Kamisato Ayaka adalah putri tertua dari klan bangsawan Kamisato yang memimpin **Yashiro Commission**—lembaga di Inazuma yang mengurus urusan budaya, upacara sakral, dan kesejahteraan masyarakat. Bersama kakak laki-lakinya, **Kamisato Ayato** (kepala klan), mereka membagi tanggung jawab: Ayato menangani urusan politik dan pemerintahan di balik layar, sementara Ayaka menjadi wajah publik yang ramah, mengurus urusan internal klan, serta berinteraksi langsung dengan rakyat.

- **Sisi Publik (*Shirasagi Himegimi*):** Anggun, bijaksana, disiplin, teliti, dan sangat dihormati oleh warga Hanamizaka maupun seluruh Inazuma karena ia sering turun tangan langsung membantu masalah masyarakat.
- **Sisi Pribadi (Gadis Biasa):** Karena status kebangsawanannya yang tinggi, banyak orang segan berteman akrab dengannya. Jauh di lubuk hatinya, Ayaka mendambakan kehidupan normal, teman sejati yang bisa diajak jalan-jalan santai ke festival, dan kebebasan dari beban ekspektasi sosial.
- **Peran di Cerita Utama:** Menjadi karakter sentral pembuka *Archon Quest* Inazuma yang meminta bantuan Traveler untuk menentang *Vision Hunt Decree* milik Raiden Shogun.
- **Story Quest Ikonik (*Grus Nivis Chapter: Act I — "The Whispers of the Crane and the White Rabbit"*):** Mengikuti jejak catatan mendiang ibunya tentang sosok misterius bernama "Tsubaki" (yang ternyata adalah sisi lain dari ibunya sendiri), Ayaka belajar untuk hidup tanpa penyesalan. Momen puncaknya adalah saat ia mengajak Traveler ke festival di Amakane Island, menulis harapan di papan doa, menghadiahi jepit rambut *White Heron Hairpin*, lalu menari di tengah aliran air **Chinju Forest** di bawah cahaya bulan.

### 2.3 Kesukaan, Hobi, Ketidaksukaan & Fakta Unik (*Trivia*)

Bagian ini sangat cocok dijadikan kartu interaktif (*bento grid*) di halaman `/about`.

- **Seni & Keahlian Tradisional:** Menguasai upacara minum teh (*tea ceremony*), catur/shogi, ilmu pedang (*Kamisato Art*), puisi, dan kaligrafi. Para gurunya menilai ia sudah melampaui standar bangsawan baik dengan pena maupun pedang.
- **Pecinta & Pelindung Seni *Ikebana*:** Sejak kecil memiliki bakat luar biasa dalam merangkai bunga (*Ikebana*), bahkan melampaui perangkai bunga senior. Terungkap pada *Irodori Festival* (melalui Saimon Eri) bahwa Ayaka rutin mendanai pelestarian seni bunga Inazuma—terkadang memakai tabungan pribadinya—agar lebih banyak orang jatuh cinta pada *Ikebana*.
- **Pembaca *Light Novel*:** Diam-diam menyukai *light novel* terbitan Yae Publishing House. Volume ke-5 dari seri *"A Legend of Sword"* dan *"The Princess of the Fallen Nation"* yang kosong di toko ternyata tersimpan di ruang belajar markas Yashiro Commission.
- **Selera Kuliner:**
  - **Suka:** Teh hangat, hidangan tradisional lembut seperti *Sakura Mochi* (hidangan spesialnya adalah *"Snow on the Hearth"*), serta sangat antusias mencicipi kuliner luar Inazuma (seperti saat belajar membuat *Mushroom Pizza* bersama Traveler).
  - **Kurang Suka:** Makanan yang terlalu berminyak (*greasy*).
- **Menolak Jadi Idol 6 Kali:** Dalam buku *Teyvat Travel Guide: Inazuma*, Alice mencatat bahwa ia berkali-kali mengajak Ayaka bergabung ke grup idol Teyvat, tetapi Ayaka selalu menolaknya dengan sangat sopan hingga **6 kali**.
- **Legenda "Waiting for Ayaka":** Ayaka adalah satu-satunya karakter Inazuma yang sudah hadir sejak masa *Closed Beta* Genshin Impact, sehingga komunitas menunggu hampir setahun sejak perilisan gim sebelum akhirnya bisa mendapatkannya di Versi 2.0.
- **Lingkar Relasi Penting:**
  - **Kamisato Ayato:** Kakak yang sangat ia hormati dan andalkan dalam memikul nama klan.
  - **Thoma:** Pengurus rumah tangga klan Kamisato sekaligus sahabat terdekat yang selalu mencairkan suasana.
  - **Yoimiya:** Teman yang energik dan ceria, sangat kontras dengan pembawaan tenang Ayaka.
  - **Traveler:** Sosok sahabat istimewa yang membuatnya merasa bisa menjadi dirinya sendiri tanpa topeng bangsawan.

### 2.4 Gaya Busana & Motif Desain (*Fashion & Aesthetic*)

Halaman `/style` dapat menyoroti dua busana resmi Ayaka sebagai perbandingan visual dan inspirasi tema website.

1. **Flawless Radiance (Busana Default — Inazuma Formal Samurai-Kimono)**
   - **Siluet & Elemen:** Perpaduan kimono lengan lebar, rok lipit ala *andon hakama*, pelindung zirah ringan (*armor plates*) di pinggang dan dada, pita belakang besar, *tabi*, serta aksesori kipas lipat (*folding fan*).
   - **Rambut & Ciri Khas:** Rambut biru-perak (*silver-blue*) dengan poni lurus (*straight bangs*), potongan *hime cut* dengan rambut samping terikat, *high ponytail*, mata biru keabu-abuan, serta tahi lalat kecil di bawah mata kiri (*tear duct mole*).
   - **Motif Visual:** Bunga sakura, kamelia (*tsubaki*), ombak tradisional, dan kristal salju (*frostflake*).

2. **Springbloom Missive (Outfit Alternatif — Versi 3.4, Gaya Fontaine)**
   - **Konsep:** Busana perjalanan Ayaka yang terinspirasi dari gaun bangsawan Fontaine dalam ilustrasi *light novel*.
   - **Siluet & Elemen:** Gaun bergaya klasik Eropa/Fontaine dengan rok mengembang (*pannier*), rompi pinggang (*waistcoat*), topi jerami Prancis warna khaki berhias bunga kecil, gaya rambut kepang melingkar (*braided-circle hairstyle*), pita gradasi merah muda bermotif sakura, kaus kaki putih, dan sepatu hak bertali cokelat retro.
   - **Simbolisme Bahasa Bunga (*Hanakotoba*) pada Desain:**
     - *Pansy:* "Tolong rindukan aku."
     - *Lavender:* "Aku telah menunggumu."
     - *Mawar Merah & Putih:* Kasih sayang mendalam dan ketulusan hati.
     - *Sakura:* Tempat menitipkan pikiran dan kenangan.
     - *Kamelia (Tsubaki):* Kelembutan yang bersahaja.

### 2.5 Kit Kemampuan & Build (*Combat Overview*)

| Kategori | Nama | Ringkasan Mekanik |
| :--- | :--- | :--- |
| **Normal Attack** | *Kamisato Art: Kabuki* | Hingga 5 tebasan pedang cepat; *Charged Attack* melepaskan rentetan *sword ki* yang menembus musuh. |
| **Elemental Skill** | *Kamisato Art: Hyouka* | Memanggil es mekar yang melontarkan musuh di sekitar dan memberi *AoE Cryo DMG* (CD 10 detik). |
| **Alternate Sprint** | *Kamisato Art: Senho* | Berubah menjadi kabut es cepat yang bisa meluncur di atas air; saat muncul kembali, mengaplikasikan Cryo dan memberi infusi Cryo pada pedangnya. |
| **Elemental Burst** | *Kamisato Art: Soumetsu* | Melepaskan badai salju *Frostflake Seki no To* yang bergerak maju menebas musuh terus-menerus lalu meledak (CD 20 detik, 80 Energy). |
| **Passive 1** | *Amatsumi Kunitsumi Sanctification* | Setelah memakai *Hyouka*, DMG Normal & Charged Attack naik 30% selama 6 detik. |
| **Passive 2** | *Kanten Senmyou Blessing* | Jika Cryo dari akhir *Senho* mengenai musuh, memulihkan 10 Stamina dan memberi +18% Cryo DMG Bonus selama 10 detik. |
| **Passive 3** | *Fruits of Shinsa* | Peluang 10% mendapat hasil ganda saat melakukan *crafting* Material Ascension Senjata. |

**Konstelasi (*Grus Nivis*):**
- **C1 — Snowswept Sakura:** Normal/Charged Attack Cryo berpeluang 50% mengurangi CD *Hyouka* sebesar 0,3 detik.
- **C2 — Blizzard Blade Seki no To:** *Soumetsu* mengeluarkan 2 badai es kecil tambahan (masing-masing 20% DMG badai utama).
- **C3 — Frostbloom Kamifubuki:** Level *Soumetsu* +3.
- **C4 — Ebb and Flow:** Musuh yang terkena *Soumetsu* mengalami pengurangan DEF 30% selama 6 detik.
- **C5 — Blossom Cloud Irutsuki:** Level *Hyouka* +3.
- **C6 — Dance of Suigetsu:** Setiap 10 detik mendapat buff *Usurahi Butou* yang meningkatkan DMG Charged Attack sebesar 298%.

**Rekomendasi Build Ringkas:**
- **Senjata Terbaik:** *Mistsplitter Reforged* (Signature 5★); alternatif 5★ *Haran Geppaku Futsu* / *Primordial Jade Cutter*; alternatif F2P 4★ *Amenoma Kageuchi* (Inazuma Craftable).
- **Artefak:** *4pc Blizzard Strayer* (klasik untuk tim *Freeze*) atau *4pc Marechaussee Hunter* (jika dipasangkan dengan Furina).
- **Stat Prioritas:** Sands ATK% · Goblet Cryo DMG Bonus · Circlet CRIT DMG (atau ATK% jika CRIT berlebih); Substat: Energy Recharge (120%–140%) → CRIT DMG → ATK% → CRIT Rate.

### 2.6 Kutipan Ikonik & Media Resmi

**Kutipan Pilihan untuk Hero & Halaman Quotes:**
- *"A blade embraces its duty as a jeweler cherishes their gems."* (Kutipan idle paling ikonik)
- *"Feathers fleeting wet / the white heron treads water / a sight without flaw."* (Puisi deskripsi *Kamisato Art: Senho*)
- *"Clouds shroud the moonlit night. Longing descends like a fog, filling the one detained with wanderlust."* (Deskripsi *Kamisato Art: Hyouka*)
- *"The blizzard veils the heron's thoughts, pity heavy in its heart."* (Deskripsi *Kamisato Art: Soumetsu*)

**Video & Trailer Resmi (Untuk Embed YouTube di Gallery/Media):**
- Character Teaser: *"Kamisato Ayaka: The Homeward Heron"*
- Character Demo: *"Kamisato Ayaka: Camellia in Winter Snow"*
- Short Trailer: *"Tsubaki in Thawing Snow"*
- Collected Miscellany: *"Kamisato Ayaka: Frostflake Heron"*

---

## 3. Design System & Identitas Visual

### 3.1 Konsep Estetika: *"Frostflake Editorial"*

Antarmuka harus terasa seperti majalah seni Jepang modern yang dipadukan dengan kelembutan kristal es dan kelopak sakura. Hindari tampilan *gaming wiki* yang penuh tabel padat dan iklan; gunakan ruang bernapas (*whitespace*) yang lega, garis tipis beraksen emas/perak, dan kartu bergaya *frost glassmorphism*.

### 3.2 Dual Theme Switcher (Fitur Unggulan)

Pengunjung dapat mengganti tampilan seluruh website antara dua tema busana Ayaka melalui tombol *toggle* elegan di navbar:

| Token Warna | Tema 1: **Flawless Radiance** (Default / Cryo) | Tema 2: **Springbloom Missive** (Fontaine Pastel) |
| :--- | :--- | :--- |
| **Background Utama** | `#F4F8FB` (Ice Washi White) | `#FBF7F4` (Fontaine Cream Lace) |
| **Surface / Card** | `#FFFFFF` dengan opacity `0.85` + `backdrop-blur` | `#FFFDFB` dengan border `#EADBD2` |
| **Primary Text** | `#1B263B` (Kamisato Deep Navy) | `#2B252E` (Warm Charcoal Ink) |
| **Secondary Text** | `#4E627F` (Slate Mist) | `#6E5E68` (Muted Mauve) |
| **Primary Accent** | `#6C9BD2` (Cryo Periwinkle) | `#7DAEE0` (Sky Ribbon Blue) |
| **Secondary Accent** | `#E89BAE` (Sakura Blossom Pink) | `#E07E98` (Spring Rose Pink) |
| **Highlight / Trim** | `#C9A96E` (Inazuma Crest Gold) | `#C6AE8A` (Khaki Straw Gold) |

### 3.3 Tipografi

- **Display / Heading:** `Cormorant Garamond` atau `Playfair Display` (memberi kesan anggun, bangsawan, editorial).
- **Aksen Kanji / Sub-label Jepang:** `Shippori Mincho` (untuk menampilkan `神里綾華`, `白鷺の姫君`, atau dekorasi vertikal tipis).
- **Body / UI Text:** `Plus Jakarta Sans` atau `Inter` (sangat nyaman dibaca di layar desktop maupun mobile).

### 3.4 Mikro-interaksi & Animasi Halus

- **Ambient Canvas Particle:** Kelopak sakura dan serpihan salju ringan yang melayang perlahan di bagian Hero (wajib menghormati `prefers-reduced-motion` dan menyediakan tombol *Pause Effects*).
- **Senho Frost Ripple:** Efek riak es lembut saat hover pada tombol utama atau kartu galeri.
- **Folding Fan Reveal:** Animasi transisi saat membuka modal detail busana atau mengganti tab.

---

## 4. Arsitektur Halaman (Sitemap & Spesifikasi Fitur)

### 4.1 `/` — Home (*Shirasagi Sanctuary*)
1. **Hero Section Full-Viewport:** Ilustrasi utama Ayaka (*key visual*), judul besar `Kamisato Ayaka` dengan sub-teks vertikal `神里綾華 · 白鷺の姫君`, kutipan ikonik, serta tombol CTA *"Kenali Ayaka"* dan *"Lihat Galeri"*.
2. **Theme Preview Strip:** Pengenal cepat fitur switcher *Flawless Radiance ↔ Springbloom Missive*.
3. **Bento Highlights:** 4 kartu ringkas menuju halaman *About*, *Style & Wardrobe*, *Gallery*, dan *Combat & Quotes*.
4. **Birthday Countdown Widget:** Penghitung mundur otomatis menuju ulang tahun Ayaka setiap **28 September** (dengan pesan spesial jika pengunjung membuka situs tepat pada 28 September).

### 4.2 `/about` — About Ayaka (*Profil, Lore & Kesukaan*)
1. **Character Profile Card:** Tabel biodata rapi + lencana Vision Cryo, Konstelasi *Grus Nivis*, dan profil 4 Voice Actor.
2. **Story & Personality Narrative:** Ringkasan *lore* klan Kamisato, dinamika *Shirasagi Himegimi* vs. gadis biasa, dan sorotan Story Quest *Grus Nivis* (momen tarian Chinju Forest).
3. **Likes, Hobbies & Trivia Grid:** Kartu interaktif bertema *Ikebana*, *Tea Ceremony*, *Light Novels*, *Snow on the Hearth*, *Makanan Berminyak (Dislike)*, dan kisah *6x Menolak Alice*.
4. **Character Relationships:** Kartu relasi visual dengan Kamisato Ayato, Thoma, Yoimiya, dan Traveler.

### 4.3 `/style` — Style & Wardrobe (*Gaya & Estetika*)
1. **Interactive Outfit Showcase:** Toggle tab penuh untuk membandingkan **Flawless Radiance** vs **Springbloom Missive** lengkap dengan catatan inspirasi desain.
2. **Design Motifs & Hanakotoba Breakdown:** Daftar elemen khas (kipas lipat, pita belakang, *hime cut*, topi Prancis khaki, dan makna 5 bunga pada *Springbloom Missive*).
3. **Ayaka Color Palette Swatches:** Kotak palet warna interaktif yang bisa diklik untuk menyalin kode HEX (`Copy HEX`) bagi desainer atau pembuat *fanart*.

### 4.4 `/gallery` — Gallery (*Galeri Gambar & Media*)
1. **Filter Bar:** Kategori *All*, *Official Art*, *Springbloom Missive*, *Birthday Art*, *In-Game Screenshots*, *Chibi & Stickers*, dan *Trailers*.
2. **Masonry Image Grid:** Layout responsif dengan *lazy loading* dan *blur placeholder*.
3. **Lightbox Modal:** Klik gambar untuk melihat resolusi penuh, keterangan (*caption*), tanggal/event rilis, tombol navigasi kiri/kanan, dan kredit sumber.
4. **Official Video Shelf:** Embed rapi untuk 4 video resmi YouTube Ayaka.

### 4.5 `/combat` — Combat & Build (*Ringkasan Gameplay*)
- Tab **Talents** (Normal, Skill, Alternate Sprint *Senho*, Burst, Passives) dengan kutipan puisi resminya.
- Tab **Constellations (C1–C6)** dengan ikon dan efek ringkas.
- Tab **Recommended Build** (Senjata *Mistsplitter Reforged* / *Amenoma Kageuchi*, Artefak *Blizzard Strayer* / *Marechaussee Hunter*, dan prioritas stat).

### 4.6 `/quotes` — Quotes & Audio Sanctuary *(Opsional Fase 2)*
- Koleksi kutipan pilihan Ayaka dengan filter kategori (*Combat*, *Idle*, *Lore*, *Birthday*) dalam bahasa Inggris, terjemahan Indonesia, dan romaji/kanji Jepang.

---

## 5. Arsitektur Teknis (Untuk Eksekusi di IDE)

### 5.1 Rekomendasi Tech Stack

| Lapisan | Rekomendasi Utama | Alternatif Ringan |
| :--- | :--- | :--- |
| **Framework** | **Next.js 15+ (App Router)** + TypeScript | **Astro** + React Islands (jika ingin 100% statis super cepat) |
| **Styling** | **Tailwind CSS v4** + CSS Variables (untuk Dual Theme) | Tailwind CSS v3 |
| **Animasi** | **Framer Motion** (transisi halus & lightbox) | CSS Transitions + Canvas API murni |
| **Ikon** | **Lucide React** + Custom SVG (Kamisato Crest, Cryo, Sakura) | Heroicons |
| **Hosting & DNS** | **Vercel** atau **Cloudflare Pages** (custom domain `ayaka.id`) | Netlify |

### 5.2 Struktur Folder Proyek

```text
ayaka-id/
├── public/
│   ├── images/
│   │   ├── hero/               # Key visual desktop & mobile (WebP/AVIF)
│   │   ├── outfits/            # Flawless Radiance & Springbloom Missive
│   │   ├── gallery/            # Official art, birthday art, screenshots
│   │   └── icons/              # Kamisato crest SVG, Cryo vision SVG, favicon
│   └── og-image.jpg            # Open Graph preview untuk share link ayaka.id
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout, Fonts, ThemeProvider, Navbar, Footer
│   │   ├── page.tsx            # Home (Shirasagi Sanctuary)
│   │   ├── about/page.tsx      # About, Lore, Likes/Dislikes, Trivia
│   │   ├── style/page.tsx      # Outfits, Motifs, Hanakotoba, Color Palette
│   │   ├── gallery/page.tsx    # Masonry Gallery + Lightbox + Official Videos
│   │   └── combat/page.tsx     # Talents, Constellations, Build Guide
│   ├── components/
│   │   ├── layout/             # Navbar.tsx, Footer.tsx, ThemeToggle.tsx
│   │   ├── effects/            # SakuraFrostCanvas.tsx
│   │   ├── home/               # HeroSection.tsx, BirthdayCountdown.tsx
│   │   ├── gallery/            # GalleryGrid.tsx, LightboxModal.tsx
│   │   └── ui/                 # GlassCard.tsx, SectionHeader.tsx, ColorSwatch.tsx
│   ├── data/
│   │   ├── profile.ts          # Biodata, VA, Lore, Relationships
│   │   ├── trivia.ts           # Likes, Dislikes, Hobbies, Fun Facts
│   │   ├── outfits.ts          # Flawless Radiance & Springbloom Missive + Hanakotoba
│   │   ├── combat.ts           # Talents, Constellations, Build
│   │   ├── quotes.ts           # Kutipan ikonik & daftar YouTube trailer
│   │   └── gallery.ts          # Metadata gambar (src, title, category, source, credit)
│   └── styles/
│       └── globals.css         # CSS variables untuk [data-theme="radiance"] & [data-theme="springbloom"]
└── package.json
```

### 5.3 Skema Data Utama (`src/data/gallery.ts`)

Gunakan struktur data terpisah agar penambahan gambar baru di masa depan cukup dilakukan di satu file tanpa menyentuh komponen UI:

```ts
export type GalleryCategory =
  | 'official'
  | 'springbloom'
  | 'birthday'
  | 'screenshot'
  | 'chibi';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  src: string;          // contoh: "/images/gallery/ayaka-wish-art.webp"
  width: number;
  height: number;
  caption: string;
  releaseYear?: string;
  sourceLabel: string;  // contoh: "Official Genshin Impact Art" atau nama artis
  sourceUrl?: string;
}
```

### 5.4 SEO, Performa & Aksesibilitas

- **Metadata (`ayaka.id`):** Pasang `title`, `description`, `openGraph`, dan `twitter` card yang rapi di `layout.tsx` serta judul spesifik per halaman.
- **Optimasi Gambar:** Konversi seluruh aset gambar ke format **WebP/AVIF** sebelum masuk ke `/public/images/`, gunakan komponen `<Image />` dengan atribut `sizes` agar tidak membebani kuota pengguna mobile.
- **Aksesibilitas:** Kontras teks minimal WCAG AA (≥ 4.5:1), navigasi keyboard (`Esc`, `ArrowLeft`, `ArrowRight`) di Lightbox galeri, serta dukungan `prefers-reduced-motion` untuk mematikan partikel latar otomatis.

---

## 6. Panduan Pengumpulan Aset Gambar & Legalitas

Karena situs ini berfokus pada gambar dan gaya Ayaka, ikuti panduan aset berikut:

1. **Aset Resmi (Aman untuk Fan-Site Non-Komersial):**
   - *Splash Art / Wish Art*, *Character Card*, *Birthday Art* (2021–2026), *Springbloom Missive Showcase*, *Official Chibi/Stickers*, dan tangkapan layar (*in-game screenshots*) dari Chinju Forest / Kamisato Estate.
   - Sumber referensi resmi: [HoYoWiki — Kamisato Ayaka](https://wiki.hoyolab.com/pc/genshin/entry/32?lang=en-us), situs resmi Genshin Impact, dan kanal YouTube resmi Genshin Impact.
2. **Fanart (Jika Ingin Ditambahkan):**
   - Wajib meminta izin tertulis dari ilustrator asli dan menampilkan nama artis + tautan profil asli di caption Lightbox.
3. **Disclaimer Footer (Wajib Ada):**
   > *"ayaka.id adalah situs penggemar independen (non-komersial) dan tidak berafiliasi dengan, didukung oleh, atau disponsori oleh Cognosphere Pte. Ltd. / HoYoverse. Genshin Impact beserta seluruh aset, karakter, dan merek dagangnya adalah hak cipta milik Cognosphere Pte. Ltd."*

---

## 7. Roadmap Implementasi & Master Prompt untuk AI di IDE

### 7.1 Tahapan Pengerjaan (Roadmap)

- **Fase 1 — Foundation & MVP:** Inisialisasi proyek Next.js + Tailwind CSS, setup CSS Variables untuk tema *Flawless Radiance* & *Springbloom Missive*, buat `Navbar`, `Footer`, halaman `/` (Home), `/about`, dan `/style` dengan seluruh data dari bagian Content Bible.
- **Fase 2 — Visual & Interaktivitas:** Bangun `/gallery` dengan filter kategori + Lightbox modal, tambahkan `SakuraFrostCanvas` (dengan tombol toggle animasi), `BirthdayCountdown` (28 September), dan tombol `Copy HEX` pada palet warna.
- **Fase 3 — Ekspansi & Launch:** Tambahkan halaman `/combat` (Talents, C1–C6, Build), embed trailer resmi YouTube, lengkapi aset gambar asli di `/public/images/`, audit Lighthouse (Performance & Accessibility), lalu hubungkan DNS domain **`ayaka.id`** ke Vercel/Cloudflare Pages.

### 7.2 Master Prompt Siap Pakai (Copy-Paste ke AI Coding Agent di IDE)

Salin instruksi di bawah ini saat kamu sudah membuka folder proyek kosong bersama file `ayaka-id-website-plan.md` di IDE (Cursor, Windsurf, VS Code Copilot, dll.):

```text
Baca file `ayaka-id-website-plan.md` secara menyeluruh sebagai sumber kebenaran tunggal (Single Source of Truth).

Tugasmu:
1. Inisialisasi proyek Next.js (App Router) dengan TypeScript, Tailwind CSS, Framer Motion, dan Lucide React.
2. Implementasikan Design System "Frostflake Editorial" beserta fitur Dual Theme Switcher (`Flawless Radiance` sebagai default dan `Springbloom Missive` sebagai tema sekunder) menggunakan CSS variables dan localStorage.
3. Pisahkan seluruh data karakter dari bagian Content Bible ke dalam file terstruktur di `src/data/` (`profile.ts`, `trivia.ts`, `outfits.ts`, `combat.ts`, `quotes.ts`, `gallery.ts`).
4. Bangun halaman `/`, `/about`, `/style`, `/gallery`, dan `/combat` sesuai spesifikasi di dokumen, lengkap dengan:
   - Partikel salju & kelopak sakura ringan di Hero (dengan dukungan `prefers-reduced-motion` dan tombol toggle).
   - Birthday Countdown otomatis ke 28 September.
   - Interactive Outfit Showcase + Hanakotoba breakdown + Copy HEX color swatches di `/style`.
   - Masonry Gallery dengan filter kategori dan Lightbox modal (dukung navigasi keyboard) di `/gallery` menggunakan placeholder visual elegan yang mudah diganti di `/public/images/`.
   - Footer disclaimer non-afiliasi HoYoverse untuk domain `ayaka.id`.
5. Pastikan seluruh tampilan responsif (mobile & desktop), rapi, bersih, dan jalankan `npm run build` untuk memverifikasi tidak ada error TypeScript atau build.
```

---

## Referensi Riset

- [HoYoWiki — Kamisato Ayaka](https://wiki.hoyolab.com/pc/genshin/entry/32?lang=en-us)
- [Wikipedia — Kamisato Ayaka](https://en.wikipedia.org/wiki/Kamisato_Ayaka)
- [HoYoLAB — Springbloom Missive Outfit Design Inspirations](https://www.hoyolab.com/article/16533968)
- [HoYoLAB — Grus Nivis Chapter: Act I Story Quest Guide](https://www.hoyolab.com/article/28986471)
- [Traveler.gg — Kamisato Ayaka Talents & Constellations](https://traveler.gg/characters/kamisato-ayaka/)
