# Rifki Portfolio v2 — Animated

Portfolio website dengan animasi lengkap: custom cursor, typewriter, scroll reveal, parallax, dan hover effects.

## Setup

```bash
npm install
npm run dev
```

Buka: http://localhost:3000

---

## Animasi yang ada

| Fitur | Deskripsi |
|---|---|
| Custom cursor | Dot + ring yang ngelag smooth, glow ngikutin mouse |
| Typewriter | Teks role berubah-ubah di hero |
| Hero parallax | Name fade + gerak sedikit waktu scroll |
| Scroll reveal | Semua section fade-up waktu masuk viewport |
| Stagger delay | Elemen muncul satu-satu berurutan |
| Scan lines | Efek subtle noise + scan line di seluruh halaman |
| Navbar fade | Navbar muncul smooth pas pertama load |
| Active section | Nav link highlight sesuai posisi scroll |
| Hover effects | Tech tags float up, social links slide, border glow |
| Form focus | Input background & border berubah waktu focus |
| Scroll indicator | Animasi scroll mouse di bawah hero |

---

## Struktur

```
rifki-portfolio-v2/
├── app/
│   ├── globals.css     # Scroll reveal, cursor hide, scan lines, noise
│   ├── layout.tsx      # Root layout + SEO metadata
│   └── page.tsx        # Assembles semua komponen + scroll observer
├── components/
│   ├── Cursor.tsx      # Custom cursor dengan glow effect
│   ├── Navbar.tsx      # Sticky navbar + mobile menu + active section
│   ├── Hero.tsx        # Typewriter + parallax + scroll hint
│   ├── About.tsx       # Bio + stats + tech stack dengan scroll reveal
│   ├── Contact.tsx     # Form + social links dengan scroll reveal
│   └── Footer.tsx      # Footer minimal
├── package.json        # Next.js 14 + Framer Motion
└── tailwind.config.ts
```

---

## Custom

Ganti data personal di:
- `components/Hero.tsx` → nama, deskripsi, roles (typewriter)
- `components/About.tsx` → bio, stats, tech stack
- `components/Contact.tsx` → email, social links
- `app/layout.tsx` → metadata SEO

## Deploy ke Vercel

```bash
git init && git add . && git commit -m "init"
# Push ke GitHub → import di vercel.com
```
