"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Users, BookOpen, Star, ArrowRight, ChevronRight } from "lucide-react";

const SUBJECT_CATEGORIES = [
  {
    category: "Fen Bilimleri",
    color: "#2563EB",
    colorSoft: "#EFF6FF",
    subjects: [
      { name: "Matematik", icon: "∞", teachers: 342, avgRating: 4.8 },
      { name: "Fizik", icon: "⚛", teachers: 187, avgRating: 4.7 },
      { name: "Kimya", icon: "⚗", teachers: 134, avgRating: 4.6 },
      { name: "Biyoloji", icon: "🌿", teachers: 121, avgRating: 4.7 },
      { name: "Geometri", icon: "△", teachers: 98, avgRating: 4.5 },
      { name: "Analitik Geometri", icon: "📐", teachers: 67, avgRating: 4.6 },
    ],
  },
  {
    category: "Dil & Edebiyat",
    color: "#7C3AED",
    colorSoft: "#F5F3FF",
    subjects: [
      { name: "Türkçe", icon: "📖", teachers: 203, avgRating: 4.8 },
      { name: "İngilizce", icon: "✦", teachers: 289, avgRating: 4.9 },
      { name: "Almanca", icon: "◆", teachers: 112, avgRating: 4.6 },
      { name: "Fransızca", icon: "♦", teachers: 78, avgRating: 4.5 },
      { name: "Edebiyat", icon: "📚", teachers: 145, avgRating: 4.7 },
      { name: "Dil Bilgisi", icon: "✏", teachers: 88, avgRating: 4.6 },
    ],
  },
  {
    category: "Sosyal Bilimler",
    color: "#B8651E",
    colorSoft: "#FEF3E2",
    subjects: [
      { name: "Tarih", icon: "⌛", teachers: 156, avgRating: 4.7 },
      { name: "Coğrafya", icon: "🌍", teachers: 102, avgRating: 4.6 },
      { name: "Felsefe", icon: "💡", teachers: 64, avgRating: 4.8 },
      { name: "Psikoloji", icon: "🧠", teachers: 43, avgRating: 4.7 },
      { name: "Mantık", icon: "⟶", teachers: 39, avgRating: 4.5 },
    ],
  },
  {
    category: "Sınav Hazırlık",
    color: "#2D5F4F",
    colorSoft: "#E8F0EB",
    subjects: [
      { name: "TOEFL", icon: "🌐", teachers: 94, avgRating: 4.9 },
      { name: "IELTS", icon: "✈", teachers: 87, avgRating: 4.9 },
      { name: "SAT", icon: "🎯", teachers: 71, avgRating: 4.8 },
      { name: "ACT", icon: "📋", teachers: 48, avgRating: 4.7 },
      { name: "YKS / LGS", icon: "🏆", teachers: 312, avgRating: 4.6 },
      { name: "DGS", icon: "📝", teachers: 63, avgRating: 4.5 },
    ],
  },
  {
    category: "Üniversite Dersleri",
    color: "#3D7A4F",
    colorSoft: "#F0F7F1",
    subjects: [
      { name: "İstatistik", icon: "📊", teachers: 76, avgRating: 4.6 },
      { name: "Calculus", icon: "∑", teachers: 94, avgRating: 4.7 },
      { name: "Lineer Cebir", icon: "▫", teachers: 58, avgRating: 4.5 },
      { name: "Makro İktisat", icon: "💰", teachers: 42, avgRating: 4.6 },
      { name: "Finansal Muhasebe", icon: "📃", teachers: 35, avgRating: 4.7 },
    ],
  },
  {
    category: "Yetişkin Eğitimi",
    color: "#9C9A94",
    colorSoft: "#F7F6F3",
    subjects: [
      { name: "İş İngilizcesi", icon: "💼", teachers: 58, avgRating: 4.8 },
      { name: "Klavyeye Yazma", icon: "⌨", teachers: 29, avgRating: 4.5 },
      { name: "Sunum Becerileri", icon: "🎤", teachers: 22, avgRating: 4.7 },
    ],
  },
];

const STATS = [
  { label: "Farklı ders", value: "45+", icon: BookOpen },
  { label: "Doğrulanmış öğretmen", value: "2.400+", icon: Users },
  { label: "Ortalama puan", value: "4.8", icon: Star },
];

export default function SubjectsPage() {
  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh", color: "var(--ink)" }}>

      {/* ── HEADER ── */}
      <header
        className="sticky top-0 z-50 w-full"
        style={{
          background: "rgba(250, 250, 247, 0.92)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div
          className="mx-auto flex h-14 items-center justify-between px-6"
          style={{ maxWidth: "1280px" }}
        >
          <Link href="/" className="flex items-center gap-2.5">
            <div
              className="w-8 h-8 rounded-[var(--radius)] flex items-center justify-center"
              style={{ background: "var(--accent)" }}
            >
              <GraduationCap size={17} style={{ color: "#fff" }} strokeWidth={2} />
            </div>
            <span
              className="text-lg font-bold tracking-tight"
              style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
            >
              ÖzelDersim
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm">
            {[
              { href: "/teachers", label: "Öğretmenler" },
              { href: "/subjects", label: "Dersler", active: true },
              { href: "/how-it-works", label: "Nasıl çalışır" },
            ].map(({ href, label, active }) => (
              <Link
                key={href}
                href={href}
                className="transition-colors"
                style={{
                  color: active ? "var(--ink)" : "var(--ink-muted)",
                  fontWeight: active ? 600 : 400,
                  borderBottom: active ? "2px solid var(--accent)" : "2px solid transparent",
                  paddingBottom: "2px",
                }}
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/auth/login"
              className="text-sm px-3 py-1.5 rounded-[var(--radius)]"
              style={{ color: "var(--ink-muted)" }}
            >
              Giriş yap
            </Link>
            <Link
              href="/auth/register"
              className="text-sm font-medium px-4 py-1.5 rounded-[var(--radius)] transition-all"
              style={{ background: "var(--accent)", color: "#fff" }}
            >
              Ücretsiz kaydol
            </Link>
          </div>
        </div>
      </header>

      <main>

        {/* ── HERO ── */}
        <section className="relative overflow-hidden py-16 md:py-22">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, var(--border) 1px, transparent 0)`,
              backgroundSize: "32px 32px",
              opacity: 0.4,
            }}
          />
          <div
            className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
            style={{
              background: "radial-gradient(circle, var(--accent-soft) 0%, transparent 70%)",
              transform: "translate(20%, -30%)",
              opacity: 0.6,
            }}
          />

          <div className="mx-auto px-6 relative" style={{ maxWidth: "1280px" }}>
            <div className="mx-auto max-w-2xl text-center mb-12">
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm mb-6 animate-fade-up"
                style={{
                  background: "var(--accent-soft)",
                  color: "var(--accent)",
                  border: "1px solid rgba(45, 95, 79, 0.15)",
                }}
              >
                <BookOpen size={14} strokeWidth={2} />
                <span className="font-medium">45+ farklı ders dalı</span>
              </div>

              <h1
                className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-4 animate-fade-up"
                style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
              >
                Hangi dersi{" "}
                <span style={{ color: "var(--accent)" }}>arıyorsun?</span>
              </h1>

              <p
                className="text-base md:text-lg leading-relaxed animate-fade-up animate-fade-up-1"
                style={{ color: "var(--ink-muted)" }}
              >
                İlkokuldan üniversiteye, sınav hazırlığından yetişkin eğitimine kadar geniş ders yelpazesinde kendine uygun öğretmeni bul.
              </p>
            </div>

            {/* Stats row */}
            <div
              className="grid grid-cols-3 gap-4 mb-12"
              style={{ maxWidth: "480px", margin: "0 auto" }}
            >
              {STATS.map((stat, i) => (
                <div
                  key={stat.label}
                  className="text-center animate-fade-up"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <stat.icon
                    size={16}
                    className="mx-auto mb-1.5"
                    style={{ color: "var(--accent)", strokeWidth: 1.5 }}
                  />
                  <div
                    className="text-xl font-bold mb-0.5"
                    style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-xs" style={{ color: "var(--ink-muted)" }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SUBJECT CATEGORIES ── */}
        <section className="pb-20">
          <div className="mx-auto px-6" style={{ maxWidth: "1280px" }}>
            <div className="space-y-10">
              {SUBJECT_CATEGORIES.map((cat) => (
                <div key={cat.category}>
                  {/* Category header */}
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ background: cat.color }}
                    />
                    <h2
                      className="text-base font-semibold"
                      style={{
                        fontFamily: "var(--font-display)",
                        color: "var(--ink)",
                      }}
                    >
                      {cat.category}
                    </h2>
                    <div
                      className="flex-1 h-px"
                      style={{ background: "var(--border)" }}
                    />
                  </div>

                  {/* Subject cards */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                    {cat.subjects.map((subject, i) => (
                      <div
                        key={subject.name}
                        className="animate-fade-up"
                        style={{ animationDelay: `${i * 40}ms` }}
                      >
                        <Link
                          href={`/teachers?subject=${encodeURIComponent(subject.name)}`}
                          className="block group"
                        >
                          <Card
                            className="border-[var(--border)] shadow-[var(--shadow-sm)] bg-[var(--surface)] hover-lift transition-all"
                            style={{ "--hover-bg": cat.colorSoft } as React.CSSProperties}
                          >
                            <CardContent className="p-4 text-center">
                              {/* Icon placeholder */}
                              <div
                                className="w-9 h-9 rounded-[var(--radius)] flex items-center justify-center mx-auto mb-2.5 text-base"
                                style={{
                                  background: cat.colorSoft,
                                  color: cat.color,
                                }}
                              >
                                {subject.icon}
                              </div>

                              <h3
                                className="text-sm font-semibold mb-2"
                                style={{ color: "var(--ink)" }}
                              >
                                {subject.name}
                              </h3>

                              <div className="flex items-center justify-center gap-2 text-xs" style={{ color: "var(--ink-muted)" }}>
                                <div className="flex items-center gap-1">
                                  <Users size={10} strokeWidth={1.5} />
                                  <span style={{ fontFamily: "var(--font-mono)" }}>
                                    {subject.teachers}
                                  </span>
                                </div>
                                <div
                                  className="w-px h-3"
                                  style={{ background: "var(--border)" }}
                                />
                                <div className="flex items-center gap-1">
                                  <Star
                                    size={10}
                                    strokeWidth={2}
                                    fill="#D97706"
                                    color="#D97706"
                                  />
                                  <span style={{ fontFamily: "var(--font-mono)" }}>
                                    {subject.avgRating}
                                  </span>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── POPULAR BANNER ── */}
        <section className="py-12" style={{ background: "var(--surface)" }}>
          <div className="mx-auto px-6" style={{ maxWidth: "1280px" }}>
            <div
              className="rounded-[var(--radius-lg)] p-8 flex flex-col md:flex-row items-center gap-8"
              style={{
                background: "var(--accent)",
                color: "#fff",
              }}
            >
              <div className="flex-1">
                <h2
                  className="text-2xl md:text-3xl font-bold mb-2"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  En çok aranan dersler
                </h2>
                <p className="text-sm opacity-80">
                  Öğrencilerin en sık tercih ettiği dersler. Hemen bir öğretmen bul.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  "Matematik", "İngilizce", "Fizik", "Kimya",
                  "TOEFL", "SAT", "Almanca", "Türkçe",
                ].map((name) => (
                  <Link
                    key={name}
                    href={`/teachers?subject=${encodeURIComponent(name)}`}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-opacity hover:opacity-80"
                    style={{
                      background: "rgba(255,255,255,0.15)",
                      color: "#fff",
                    }}
                  >
                    {name}
                    <ChevronRight size={12} strokeWidth={2} />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-20">
          <div className="mx-auto px-6 text-center" style={{ maxWidth: "640px" }}>
            <h2
              className="text-3xl md:text-4xl font-bold mb-4"
              style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
            >
              Dersini seç, öğretmenini bul
            </h2>
            <p className="text-base mb-8" style={{ color: "var(--ink-muted)" }}>
              İstediğin dersi seç, binlerce doğrulanmış öğretmen arasından sana en uygununu bul.
            </p>
            <Link
              href="/teachers"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[var(--radius)] font-medium text-white transition-all"
              style={{ background: "var(--accent)" }}
            >
              Tüm öğretmenleri gör
              <ArrowRight size={16} strokeWidth={1.5} />
            </Link>
          </div>
        </section>

      </main>

      {/* ── FOOTER ── */}
      <footer style={{ borderTop: "1px solid var(--border)" }}>
        <div
          className="mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 py-6 px-6"
          style={{ maxWidth: "1280px" }}
        >
          <div className="flex items-center gap-2">
            <div
              className="w-6 h-6 rounded-[var(--radius-sm)] flex items-center justify-center"
              style={{ background: "var(--accent)" }}
            >
              <GraduationCap size={13} style={{ color: "#fff" }} strokeWidth={2} />
            </div>
            <span
              className="text-sm font-semibold"
              style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
            >
              ÖzelDersim
            </span>
          </div>
          <p className="text-xs" style={{ color: "var(--ink-faint)" }}>
            © 2025 ÖzelDersim.com — Türkiye&apos;nin en güvenilir özel ders platformu.
          </p>
          <div className="flex items-center gap-4 text-xs" style={{ color: "var(--ink-faint)" }}>
            <Link href="/how-it-works" style={{ color: "var(--ink-faint)" }}>Nasıl çalışır</Link>
            <Link href="/teachers" style={{ color: "var(--ink-faint)" }}>Öğretmenler</Link>
          </div>
        </div>
      </footer>

    </div>
  );
}