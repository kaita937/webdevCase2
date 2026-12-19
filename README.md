# Website Portofolio — Zaki Yamani Quthub

Proyek Website Portofolio untuk **Soal 2: Studi Kasus I (GDGoC Universitas Sriwijaya)**. Dibangun menggunakan React 19, TypeScript, Vite, dan Tailwind CSS v4.

## Fitur Utama

- **Struktur HTML Semantik:** Menggunakan `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<figure>`, `<figcaption>`, `<dl>`, `<time>`, dan `<footer>` beserta dukungan navigasi keyboard (`Esc`, panah kiri/kanan pada galeri modal).
- **Filter & Pencarian Proyek:** Menyaring proyek berdasarkan kategori (`Semua`, `Full-Stack`, `AI / ML`, `Research`) dan kata kunci stack teknologi secara langsung.
- **Detail Proyek & Galeri:** Modal pratinjau tangkapan layar proyek, ringkasan implementasi, dan tautan repositori/situs.
- **Perbandingan Riset ARS 2026:** Visualisasi interaktif hasil eksperimen *negation violation rate* pada riset SPECTER2 beserta galeri dokumentasi.
- **Mode Terang & Gelap:** Tersimpan di `localStorage` dan mengikuti preferensi sistem pengguna.

## Tech Stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS v4
- Lucide React

## Menjalankan Secara Lokal

```bash
cd webdevCase2
npm install
npm run dev
```

Untuk membuat build produksi:

```bash
npm run build
npm run preview
```

## Struktur Proyek

```text
webdevCase2/
├── public/
│   ├── images/                     # Foto profil, tangkapan layar proyek, & sertifikat
│   ├── CV_Zaki_Yamani_Quthub.pdf
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── layout/                 # Navbar.tsx, Footer.tsx
│   │   ├── sections/               # Hero, FeaturedResearch, Projects, Skills, Experience, Honors, Contact
│   │   └── ui/                     # Badge.tsx, SectionHeading.tsx, ProjectCard.tsx, ProjectModal.tsx
│   ├── data/portfolioData.ts       # Data profil, riset, proyek, keahlian, pengalaman, & penghargaan
│   ├── hooks/                      # useActiveSection.ts, useTheme.ts
│   └── types/portfolio.ts          # Definisi tipe TypeScript
├── ScreenshotPenggunaanAgents/
├── deployment.txt
├── github.txt
└── README.md
```
