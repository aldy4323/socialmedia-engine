import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Ban,
  Brush,
  CalendarClock,
  Check,
  Clock,
  Layers,
  PenLine,
  PlayCircle,
  Rocket,
  ShieldCheck,
  Sparkles,
  SpellCheck,
  Type,
  Wand2,
  X,
} from "lucide-react";

import heroDashboard from "@/assets/hero-dashboard.jpg";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SocialEngine AI — Konten Sosial Media Otomatis Tanpa Typo" },
      {
        name: "description",
        content:
          "SocialEngine AI membuat carousel 0% typo, caption khas Indonesia, dan publish langsung ke Instagram, Facebook, Threads, dan TikTok. Hemat 80% waktu konten.",
      },
      { property: "og:title", content: "SocialEngine AI — Mesin Konten Sosial Media Otomatis" },
      {
        property: "og:description",
        content:
          "Carousel dijamin bebas typo, tone of voice brand terkunci, dan auto-publish ke 4 platform via API resmi.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const navLinks = [
  { label: "Masalah", href: "#masalah" },
  { label: "Fitur", href: "#fitur" },
  { label: "Cara Kerja", href: "#cara-kerja" },
  { label: "Perbandingan", href: "#perbandingan" },
  { label: "FAQ", href: "#faq" },
];

const metrics = [
  { value: "80%+", label: "Waktu produksi konten dipangkas" },
  { value: "0%", label: "Typo pada teks slide carousel" },
  { value: "4", label: "Platform terbit sekaligus" },
  { value: "99%", label: "Keberhasilan auto-posting API" },
];

const pains = [
  {
    icon: SpellCheck,
    title: "Tulisan di gambar AI salah eja",
    body: "Slide sudah cantik, tapi headline-nya berbunyi “Prodktivitas”. Satu typo cukup untuk membuat brand Anda terlihat asal-asalan di feed.",
  },
  {
    icon: Ban,
    title: "Caption kaku dan robotik",
    body: "“Di era digital ini…”, “Yuk simak…”. Audiens Indonesia langsung tahu itu bukan Anda yang menulis, lalu scroll lewat.",
  },
  {
    icon: Brush,
    title: "Desain berantakan, brand kit diabaikan",
    body: "Warna berubah tiap postingan, font ikut mood generator. Feed jadi kehilangan identitas visual yang sedang Anda bangun.",
  },
  {
    icon: Layers,
    title: "Lelah gonta-ganti empat aplikasi",
    body: "ChatGPT untuk ide, Canva untuk desain, Midjourney untuk gambar, scheduler untuk tayang. Copy-paste tanpa henti setiap hari.",
  },
];

const pillars = [
  {
    tag: "Pilar 01",
    icon: Type,
    name: "Hybrid Visual Renderer",
    headline: "Carousel estetis dengan jaminan 0% typo",
    body: "AI hanya mengerjakan latar visual dan ilustrasi. Seluruh teks slide dirender terpisah lewat engine HTML/Canvas presisi, jadi setiap huruf persis seperti naskah yang Anda setujui — bukan tebakan model gambar.",
    directive: ["Template cover, split screen, quote, listicle", "Ekspor 1:1 1080px & 4:5 1350px"],
  },
  {
    tag: "Pilar 02",
    icon: ShieldCheck,
    name: "Brand Persona Guardrail",
    headline: "Gaya bahasa brand Anda, dikunci permanen",
    body: "Simpan tone of voice (santai, empatis, edukatif), profil audiens, contoh konten terbaik, serta daftar kata terlarang. Setiap draf melewati filter itu sebelum sampai ke tangan Anda.",
    directive: ["Forbidden words filter", "Brand kit warna & font"],
  },
  {
    tag: "Pilar 03",
    icon: Wand2,
    name: "Native Caption Engine",
    headline: "Satu ide, empat caption yang terasa asli",
    body: "Instagram dapat caption rapi dengan spacing dan hashtag terkurasi. Facebook lebih panjang dan memancing diskusi. Threads pendek dan santai. TikTok dibuka hook tiga detik pertama.",
    directive: ["IG · FB · Threads · TikTok", "Tab preview per platform"],
  },
  {
    tag: "Pilar 04",
    icon: Rocket,
    name: "Review Studio & Auto-Publish",
    headline: "Kontrol penuh, lalu satu klik terbit",
    body: "Geser swiper preview seperti aplikasi aslinya, perbaiki teks langsung inline, atau minta AI membuat ulang slide dan caption. Setuju? Publish sekarang atau jadwalkan lewat API resmi.",
    directive: ["Mode draft review atau full auto", "Scheduler dengan retry otomatis"],
  },
];

const steps = [
  {
    icon: PenLine,
    step: "01",
    title: "Tentukan arah kontennya",
    body: "Masukkan topik sendiri, misalnya “Tips mengatasi burnout”, atau ambil salah satu dari lima ide viral harian yang direkomendasikan AI sesuai niche Anda.",
  },
  {
    icon: Sparkles,
    step: "02",
    title: "Mesin menyusun paket konten",
    body: "Naskah carousel lengkap (hook, isi, penutup), slide yang sudah dirender rapi, plus empat caption platform-spesifik siap pakai.",
  },
  {
    icon: CalendarClock,
    step: "03",
    title: "Review, lalu tayang",
    body: "Periksa cepat di Review Studio, sunting bila perlu, kemudian jadwalkan atau publish langsung ke Instagram, Facebook, Threads, dan TikTok.",
  },
];

const comparison = [
  {
    aspect: "Konsistensi brand",
    old: "Berubah tiap postingan, tergantung mood generator",
    neo: "Terkunci brand kit: warna, font, tone of voice",
  },
  {
    aspect: "Risiko typo di gambar",
    old: "Tinggi — teks ikut dihasilkan model gambar",
    neo: "Nol — teks dirender engine HTML/Canvas",
  },
  {
    aspect: "Tone bahasa Indonesia",
    old: "Kaku, terasa hasil terjemahan",
    neo: "Natural, mengikuti contoh tulisan terbaik Anda",
  },
  {
    aspect: "Waktu eksekusi per konten",
    old: "45–90 menit lintas empat aplikasi",
    neo: "Di bawah 5 menit dari ide sampai siap tayang",
  },
  {
    aspect: "Integrasi publishing",
    old: "Manual unduh, unggah, ulangi per platform",
    neo: "Satu klik ke 4 platform via API resmi",
  },
];

const testimonials = [
  {
    quote:
      "Dulu satu carousel bisa makan satu malam penuh. Sekarang saya siapkan konten seminggu dalam sekali duduk, dan kualitas slide-nya justru lebih rapi dari buatan saya sendiri.",
    name: "Nadia Prameswari",
    role: "Content Creator & Solopreneur",
    focus: "Hemat waktu",
  },
  {
    quote:
      "Guardrail persona menyelamatkan tim saya. Tujuh klien, tujuh gaya bahasa, dan tidak ada lagi revisi karena caption terdengar seperti brand yang salah.",
    name: "Reza Aditama",
    role: "Founder, agensi digital di Bandung",
    focus: "Konsistensi brand klien",
  },
  {
    quote:
      "Saya jualan lewat Facebook dan TikTok. Sekali buat konten, dua-duanya langsung terbit dengan format yang pas — tanpa saya harus mengunggah ulang satu per satu.",
    name: "Sinta Oktaviani",
    role: "Owner toko online fashion",
    focus: "Multi-platform",
  },
];

const faqs = [
  {
    q: "Apakah akun sosial media saya aman jika disambungkan?",
    a: "Ya. Koneksi memakai Instagram Business Graph API, Facebook Page API, Threads Graph API, dan TikTok Content Posting API resmi — tanpa bot login atau password Anda. Token akses disimpan terenkripsi di vault dan bisa Anda cabut kapan saja dari pengaturan platform maupun dari akun sosial Anda.",
  },
  {
    q: "Apakah teks di dalam slide carousel dijamin tidak typo?",
    a: "Dijamin. Model gambar hanya membuat latar belakang. Teks slide dirender terpisah oleh engine HTML/Canvas dari naskah yang Anda lihat dan setujui, sehingga hasil akhirnya identik karakter per karakter dengan naskah tersebut.",
  },
  {
    q: "Bisakah gaya bahasanya disesuaikan dengan bahasa santai khas brand saya?",
    a: "Bisa. Anda mengatur tone of voice, profil audiens, dan mengunggah 3–5 contoh konten terbaik sebagai acuan. Tambahkan juga daftar kata terlarang, misalnya “Di era digital ini” atau “Yuk simak”, dan AI tidak akan memakainya lagi.",
  },
  {
    q: "Apakah postingan bisa diedit manual dulu sebelum di-publish?",
    a: "Tentu. Mode Draft Review menahan setiap konten sampai Anda menekan Approve. Di Review Studio ada inline editor untuk teks slide dan caption, plus tombol regenerate caption atau gambar bila hasilnya belum pas. Kalau sudah percaya, aktifkan Full Auto-Publish.",
  },
  {
    q: "Tools apa saja yang bisa digantikan platform ini?",
    a: "Alur ChatGPT untuk naskah, Midjourney atau DALL·E untuk visual, Canva untuk layout slide, dan scheduler pihak ketiga untuk penerbitan — keempatnya berjalan dalam satu alur kerja di sini.",
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-primary">
        {eyebrow}
      </span>
      <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl md:text-[2.75rem]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">{description}</p>
      ) : null}
    </div>
  );
}

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-xl">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="#top" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Sparkles className="h-4 w-4" />
            </span>
            <span className="font-display text-lg font-bold tracking-tight">SocialEngine AI</span>
          </a>
          <div className="hidden items-center gap-7 md:flex">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
          </div>
          <Button variant="hero" size="default" asChild>
            <a href="#daftar">Mulai Uji Coba Gratis</a>
          </Button>
        </nav>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="relative overflow-hidden">
          <div className="grid-backdrop absolute inset-0 opacity-60" aria-hidden="true" />
          <div
            className="absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-primary/12 blur-[130px]"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-20 md:pt-28">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary">
                <BadgeCheck className="h-3.5 w-3.5" />
                Teknologi Hybrid Visual Renderer — generasi baru otomasi konten
              </span>
              <h1 className="mt-7 text-4xl font-bold leading-[1.08] sm:text-5xl md:text-6xl">
                Konten sosial media <span className="text-gradient">sebulan penuh</span>, selesai
                sebelum kopi Anda dingin
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                SocialEngine AI adalah mesin konten untuk creator, pemilik bisnis, dan agensi di
                Indonesia. Satu ide diubah menjadi carousel bebas typo dan empat caption bergaya
                asli brand Anda, lalu terbit sendiri ke Instagram, Facebook, Threads, dan TikTok.
                Waktu produksi turun 80%+ tanpa konten yang terasa murahan.
              </p>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button variant="hero" size="xl" asChild>
                  <a href="#daftar">
                    Mulai Uji Coba Gratis <ArrowRight className="h-4 w-4" />
                  </a>
                </Button>
                <Button variant="heroOutline" size="xl" asChild>
                  <a href="#cara-kerja">
                    <PlayCircle className="h-4 w-4" /> Lihat Demo 1 Menit
                  </a>
                </Button>
              </div>
              <p className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-primary" /> Meta Graph API resmi
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-primary" /> TikTok Content Posting API
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-primary" /> Tanpa kartu kredit
                </span>
              </p>
            </div>

            <div className="relative mx-auto mt-14 max-w-5xl">
              <div className="surface-panel glow-ring overflow-hidden rounded-2xl p-2">
                <img
                  src={heroDashboard}
                  alt="Dashboard SocialEngine AI menampilkan preview carousel dan status publikasi empat platform"
                  width={1408}
                  height={1008}
                  className="w-full rounded-xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* METRICS */}
        <section className="border-y border-border bg-surface/40">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-5 py-12 md:grid-cols-4">
            {metrics.map((m) => (
              <div key={m.label} className="text-center">
                <p className="font-display text-3xl font-bold text-primary md:text-4xl">{m.value}</p>
                <p className="mt-2 text-sm leading-snug text-muted-foreground">{m.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* PROBLEM */}
        <section id="masalah" className="mx-auto max-w-6xl px-5 py-24">
          <SectionHeading
            eyebrow="Akar masalahnya"
            title="Kenapa AI generik bikin konten Anda terlihat murahan?"
            description="Bukan karena AI-nya kurang canggih, tapi karena tidak ada satu pun pengaman antara model bahasa dan feed Anda."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {pains.map((p) => (
              <div
                key={p.title}
                className="surface-panel rounded-2xl p-7 transition-colors hover:border-primary/40"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-destructive/12 text-destructive">
                  <p.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-xl font-semibold">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{p.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SOLUTION PILLARS */}
        <section id="fitur" className="border-y border-border bg-surface/30 py-24">
          <div className="mx-auto max-w-6xl px-5">
            <SectionHeading
              eyebrow="Empat pilar"
              title="Pengaman di setiap titik rawan, bukan sekadar prompt yang lebih panjang"
              description="Masing-masing pilar dibangun untuk menutup satu kelemahan spesifik otomasi konten generik."
            />
            <div className="mt-14 space-y-5">
              {pillars.map((p) => (
                <div
                  key={p.name}
                  className="surface-panel grid gap-7 rounded-2xl p-8 md:grid-cols-[1.1fr_1fr] md:items-center"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                        <p.icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs uppercase tracking-[0.18em] text-primary">{p.tag}</p>
                        <p className="font-display text-sm font-semibold">{p.name}</p>
                      </div>
                    </div>
                    <h3 className="mt-5 text-2xl font-bold leading-snug">{p.headline}</h3>
                    <p className="mt-3 leading-relaxed text-muted-foreground">{p.body}</p>
                  </div>
                  <div className="rounded-xl border border-border bg-background/60 p-6">
                    <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                      Di dalam produk
                    </p>
                    <ul className="mt-4 space-y-3">
                      {p.directive.map((d) => (
                        <li key={d} className="flex items-start gap-3 text-sm">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="cara-kerja" className="mx-auto max-w-6xl px-5 py-24">
          <SectionHeading
            eyebrow="Cara kerja"
            title="Tiga langkah dari ide kosong ke postingan tayang"
          />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.step} className="surface-panel relative rounded-2xl p-7">
                <span className="font-display absolute right-6 top-5 text-4xl font-bold text-primary/15">
                  {s.step}
                </span>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <s.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* COMPARISON */}
        <section id="perbandingan" className="border-y border-border bg-surface/30 py-24">
          <div className="mx-auto max-w-5xl px-5">
            <SectionHeading eyebrow="Perbandingan" title="Cara lama vs SocialEngine AI" />
            <div className="surface-panel mt-14 overflow-hidden rounded-2xl">
              <div className="grid grid-cols-1 border-b border-border bg-background/50 px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground md:grid-cols-[1fr_1.2fr_1.2fr]">
                <span>Aspek</span>
                <span className="hidden md:block">Cara lama (tools terpisah + AI biasa)</span>
                <span className="hidden md:block text-primary">SocialEngine AI</span>
              </div>
              {comparison.map((row) => (
                <div
                  key={row.aspect}
                  className="grid grid-cols-1 gap-3 border-b border-border px-6 py-5 last:border-b-0 md:grid-cols-[1fr_1.2fr_1.2fr] md:items-start md:gap-6"
                >
                  <p className="font-semibold">{row.aspect}</p>
                  <p className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                    {row.old}
                  </p>
                  <p className="flex items-start gap-2.5 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {row.neo}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="mx-auto max-w-6xl px-5 py-24">
          <SectionHeading
            eyebrow="Studi kasus"
            title="Tiga cara orang memakainya setiap hari"
            description="Skenario penggunaan yang paling sering muncul dari creator, agensi, dan pemilik toko online."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="surface-panel flex flex-col rounded-2xl p-7">
                <span className="w-fit rounded-full bg-primary/12 px-3 py-1 text-xs font-medium text-primary">
                  {t.focus}
                </span>
                <blockquote className="mt-5 flex-1 leading-relaxed text-foreground/90">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-border pt-5">
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-sm text-muted-foreground">{t.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-y border-border bg-surface/30 py-24">
          <div className="mx-auto max-w-3xl px-5">
            <SectionHeading eyebrow="FAQ" title="Pertanyaan yang wajar Anda curigai" />
            <Accordion type="single" collapsible className="mt-12 w-full">
              {faqs.map((f, i) => (
                <AccordionItem
                  key={f.q}
                  value={`item-${i}`}
                  className="surface-panel mb-3 rounded-xl px-6"
                >
                  <AccordionTrigger className="text-left text-base font-semibold hover:no-underline">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* FINAL CTA */}
        <section id="daftar" className="relative overflow-hidden py-24">
          <div
            className="absolute left-1/2 top-1/2 h-[380px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/12 blur-[130px]"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-3xl px-5 text-center">
            <h2 className="text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
              Setiap minggu tanpa otomasi adalah{" "}
              <span className="text-gradient">enam jam kerja</span> yang tidak akan kembali
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Enam jam itu bisa jadi tiga produk baru, sepuluh percakapan dengan calon pembeli, atau
              satu hari libur yang Anda tunda sejak lama. Serahkan produksi kontennya, ambil kembali
              waktunya.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button variant="hero" size="xl" asChild>
                <a href="#daftar">
                  Mulai Uji Coba Gratis Sekarang <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button variant="heroOutline" size="xl" asChild>
                <a href="#cara-kerja">Jadwalkan Demo</a>
              </Button>
            </div>
            <p className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
              <span>Tanpa kartu kredit</span>
              <span aria-hidden="true">·</span>
              <span>Akses instan</span>
              <span aria-hidden="true">·</span>
              <span>Setup brand persona di bawah 10 menit</span>
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-surface/40">
        <div className="mx-auto max-w-6xl px-5 py-12">
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div className="max-w-sm">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Sparkles className="h-4 w-4" />
                </span>
                <span className="font-display text-lg font-bold">SocialEngine AI</span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Mesin konten sosial media dan auto-publisher multi-platform untuk brand Indonesia.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
              <div>
                <p className="text-sm font-semibold">Produk</p>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                  <li>
                    <a href="#fitur" className="hover:text-foreground">
                      Fitur
                    </a>
                  </li>
                  <li>
                    <a href="#cara-kerja" className="hover:text-foreground">
                      Cara kerja
                    </a>
                  </li>
                  <li>
                    <a href="#perbandingan" className="hover:text-foreground">
                      Perbandingan
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <p className="text-sm font-semibold">Dukungan</p>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                  <li>
                    <a href="#faq" className="hover:text-foreground">
                      FAQ
                    </a>
                  </li>
                  <li>
                    <a href="#daftar" className="hover:text-foreground">
                      Uji coba gratis
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <p className="text-sm font-semibold">Kepatuhan</p>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                  <li>Kebijakan privasi</li>
                  <li>Syarat layanan</li>
                  <li>Keamanan data & enkripsi token</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 SocialEngine AI. Seluruh hak cipta dilindungi.</p>
            <p>
              Integrasi resmi Meta Graph API & TikTok Content Posting API. Token akses tersimpan
              terenkripsi dan dapat dicabut kapan saja.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
