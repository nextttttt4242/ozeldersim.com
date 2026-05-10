"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import {
  GraduationCap,
  Search,
  MessageCircle,
  Shield,
  CheckCircle2,
  Star,
  Users,
  BookOpen,
  ArrowRight,
  Clock,
  Globe,
  Award,
  Video,
  MapPin,
} from "lucide-react";

const STEPS = [
  {
    number: "01",
    icon: Search,
    title: "Öğretmeni ara",
    desc: "Ders ve şehir seçerek binlerce doğrulanmış öğretmen arasından en uygununu bul.",
    detail: "Matematik, Fizik, İngilizce... 20+ farklı ders dalında filtrele.",
  },
  {
    number: "02",
    icon: MessageCircle,
    title: "WhatsApp ile yaz",
    desc: "Beğendiğin öğretmene doğrudan WhatsApp üzerinden mesaj at, hemen yanıt al.",
    detail: "Ortalamada 15 dakika içinde yanıt alırsın.",
  },
  {
    number: "03",
    icon: CheckCircle2,
    title: "Dersi ayarla",
    desc: "Fiyat, gün, saat ve format (online/yüz yüze) konusunda anlaş.",
    detail: "Ders ücreti doğrudan öğretmene ödenir, aracı yok.",
  },
];

const FEATURES = [
  {
    icon: Shield,
    title: "Doğrulanmış öğretmenler",
    desc: "Her öğretmen kimlik ve diploma kontrolünden geçiyor. Güvenle seçim yap.",
  },
  {
    icon: MessageCircle,
    title: "Doğrudan iletişim",
    desc: "Aracı olmadan, istediğin öğretmenle doğrudan konuş ve anlaş.",
  },
  {
    icon: Star,
    title: "Gerçek değerlendirmeler",
    desc: "Diğer öğrencilerin yorumlarını oku. Sahte değerlendirme yok.",
  },
];

const MODES = [
  {
    icon: Video,
    title: "Online ders",
    desc: "Video konferans ile evinden bağlan. Kayıt imkanı.",
    emoji: null,
    accent: true,
  },
  {
    icon: MapPin,
    title: "Yüz yüze ders",
    desc: "Öğretmenin evinde veya belirlediğin yerde. Şehir içi.",
    emoji: null,
    accent: false,
  },
];

const FAQS = [
  {
    q: "Ödeme nasıl yapılıyor?",
    a: "Ders ücreti doğrudan öğretmene WhatsApp üzerinden havale/EFT ile yapılır. ÖzelDersim herhangi bir komisyon almaz.",
  },
  {
    q: "İlk ders ücretsiz mi?",
    a: "Bu tamamen öğretmenin insiyatifinde. Çoğu öğretmen tanışma için kısa bir ücretsiz görüşme öneriyor.",
  },
  {
    q: "Öğretmenler doğrulanmış mı?",
    a: "Evet. Tüm öğretmenlerin kimlik ve diploma bilgilerini kontrol ediyoruz. Doğrulanmış öğretmenlerde yeşil rozet görünür.",
  },
  {
    q: "Online ders için ne gerekli?",
    a: "İyi bir internet bağlantısı ve Zoom/Google Meet gibi bir video aracı yeterli. Kayıt imkanı sunan öğretmenler de var.",
  },
  {
    q: "Ders iptal edilirse ne olur?",
    a: "İptal koşulları size ve öğretmene bağlıdır. WhatsApp üzerinden anlaşarak çözersiniz. ÖzelDersim bu süreçte aracılık yapmaz.",
  },
  {
    q: "Her yaş için öğretmen var mı?",
    a: "Evet. İlkokuldan üniversiteye, LGS/YKS hazırlıktan yetişkin eğitimine kadar geniş bir yelpaze mevcut.",
  },
];

export default function HowItWorksPage() {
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
              { href: "/subjects", label: "Dersler" },
              { href: "/how-it-works", label: "Nasıl çalışır", active: true },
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
        <section className="relative overflow-hidden py-20 md:py-28">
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
            <div className="mx-auto max-w-2xl text-center">
              {/* Eyebrow */}
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm mb-6 animate-fade-up"
                style={{
                  background: "var(--accent-soft)",
                  color: "var(--accent)",
                  border: "1px solid rgba(45, 95, 79, 0.15)",
                }}
              >
                <Clock size={14} strokeWidth={2} />
                <span className="font-medium">5 dakikada ders ayarla</span>
              </div>

              <h1
                className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-5 animate-fade-up"
                style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
              >
                Nasıl{" "}
                <span style={{ color: "var(--accent)" }}>çalışır?</span>
              </h1>

              <p
                className="text-lg md:text-xl leading-relaxed animate-fade-up animate-fade-up-1"
                style={{ color: "var(--ink-muted)" }}
              >
                ÖzelDersim&apos;de öğretmen bulmak ve ders ayarlamak sandığın kadar kolay. Üç basit adımda hayalindeki öğretmene ulaş.
              </p>
            </div>
          </div>
        </section>

        {/* ── STEPS ── */}
        <section className="py-16 md:py-24">
          <div className="mx-auto px-6" style={{ maxWidth: "1280px" }}>
            <div className="mb-12 text-center">
              <h2
                className="text-2xl md:text-3xl font-bold mb-3"
                style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
              >
                Üç adımda başla
              </h2>
              <p className="text-base" style={{ color: "var(--ink-muted)" }}>
                WhatsApp ile doğrudan iletişime geç, aracı yok, bekleme yok.
              </p>
            </div>

            <div
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
              style={{ maxWidth: "960px", margin: "0 auto" }}
            >
              {STEPS.map((step, i) => (
                <div
                  key={step.number}
                  className="relative animate-fade-up"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  {/* Connector line (desktop only) */}
                  {i < STEPS.length - 1 && (
                    <div
                      className="hidden md:block absolute top-10 left-[calc(50%+40px)] w-[calc(100%-80px)] h-px"
                      style={{
                        background: `linear-gradient(to right, var(--border), var(--accent-soft))`,
                        opacity: 0.6,
                      }}
                    />
                  )}

                  <Card
                    className="border-[var(--border)] shadow-[var(--shadow-sm)] bg-[var(--surface)] hover-lift"
                    style={{ boxShadow: "var(--shadow-sm)" }}
                  >
                    <CardContent className="p-6">
                      {/* Number badge */}
                      <div
                        className="w-12 h-12 rounded-[var(--radius)] flex items-center justify-center mb-4 text-xl font-bold"
                        style={{
                          background: "var(--accent)",
                          color: "#fff",
                          fontFamily: "var(--font-mono)",
                        }}
                      >
                        {step.number}
                      </div>

                      <div
                        className="w-9 h-9 rounded-[var(--radius)] flex items-center justify-center mb-3"
                        style={{ background: "var(--accent-soft)" }}
                      >
                        <step.icon
                          size={18}
                          style={{ color: "var(--accent)" }}
                          strokeWidth={1.5}
                        />
                      </div>

                      <h3
                        className="text-base font-semibold mb-2"
                        style={{
                          fontFamily: "var(--font-display)",
                          color: "var(--ink)",
                        }}
                      >
                        {step.title}
                      </h3>
                      <p className="text-sm mb-3" style={{ color: "var(--ink-muted)" }}>
                        {step.desc}
                      </p>
                      <p
                        className="text-xs px-2 py-1 rounded"
                        style={{
                          background: "var(--bg)",
                          color: "var(--ink-faint)",
                          border: "1px solid var(--border)",
                        }}
                      >
                        {step.detail}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── DERS FORMATLARI ── */}
        <section className="py-16" style={{ background: "var(--surface)" }}>
          <div className="mx-auto px-6" style={{ maxWidth: "1280px" }}>
            <div className="mb-10 text-center">
              <h2
                className="text-2xl md:text-3xl font-bold mb-3"
                style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
              >
                Ders formatı ne olsun?
              </h2>
              <p className="text-base" style={{ color: "var(--ink-muted)" }}>
                Tercihine göre online veya yüz yüze ders seç.
              </p>
            </div>

            <div
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
              style={{ maxWidth: "720px", margin: "0 auto" }}
            >
              {MODES.map((mode, i) => (
                <div
                  key={mode.title}
                  className="animate-fade-up"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <Card
                    className="border-[var(--border)] shadow-[var(--shadow-sm)] bg-[var(--bg)] hover-lift"
                  >
                    <CardContent className="p-6 flex items-start gap-4">
                      <div
                        className="w-10 h-10 rounded-[var(--radius)] flex items-center justify-center shrink-0"
                        style={{
                          background: mode.accent ? "var(--accent)" : "var(--bg)",
                          color: mode.accent ? "#fff" : "var(--ink-muted)",
                          border: mode.accent ? "none" : "1px solid var(--border)",
                        }}
                      >
                        <mode.icon size={18} strokeWidth={1.5} />
                      </div>
                      <div>
                        <h3
                          className="font-semibold text-sm mb-1"
                          style={{ color: "var(--ink)" }}
                        >
                          {mode.title}
                        </h3>
                        <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
                          {mode.desc}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FEATURES ── */}
        <section className="py-16 md:py-24">
          <div className="mx-auto px-6" style={{ maxWidth: "1280px" }}>
            <div className="mb-12 text-center">
              <h2
                className="text-2xl md:text-3xl font-bold mb-3"
                style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
              >
                Neden ÖzelDersim?
              </h2>
            </div>

            <div
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
              style={{ maxWidth: "960px", margin: "0 auto" }}
            >
              {FEATURES.map((f, i) => (
                <div
                  key={f.title}
                  className="animate-fade-up text-center"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <div
                    className="w-12 h-12 rounded-[var(--radius)] flex items-center justify-center mx-auto mb-4"
                    style={{ background: "var(--accent-soft)" }}
                  >
                    <f.icon
                      size={20}
                      style={{ color: "var(--accent)" }}
                      strokeWidth={1.5}
                    />
                  </div>
                  <h3
                    className="font-semibold text-sm mb-2"
                    style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
                  >
                    {f.title}
                  </h3>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--ink-muted)" }}>
                    {f.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="py-16" style={{ background: "var(--surface)" }}>
          <div className="mx-auto px-6" style={{ maxWidth: "720px" }}>
            <div className="mb-10 text-center">
              <h2
                className="text-2xl md:text-3xl font-bold mb-3"
                style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
              >
                Sıkça sorulan sorular
              </h2>
            </div>

            <div className="space-y-3">
              {FAQS.map((faq, i) => (
                <div
                  key={i}
                  className="animate-fade-up rounded-[var(--radius)] p-4"
                  style={{
                    background: "var(--bg)",
                    border: "1px solid var(--border)",
                    animationDelay: `${i * 60}ms`,
                  }}
                >
                  <h3
                    className="font-semibold text-sm mb-2"
                    style={{ color: "var(--ink)" }}
                  >
                    {faq.q}
                  </h3>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--ink-muted)" }}>
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-20">
          <div className="mx-auto px-6 text-center" style={{ maxWidth: "720px" }}>
            <h2
              className="text-3xl md:text-4xl font-bold mb-4"
              style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
            >
              Hemen öğretmen ara
            </h2>
            <p className="text-base mb-8" style={{ color: "var(--ink-muted)" }}>
              2.400+ doğrulanmış öğretmen arasından sana en uygununu bul.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/teachers"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-[var(--radius)] font-medium text-white transition-all"
                style={{ background: "var(--accent)" }}
              >
                <Users size={16} strokeWidth={1.5} />
                Öğretmenleri incele
              </Link>
              <Link
                href="/subjects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-[var(--radius)] font-medium transition-all"
                style={{
                  background: "var(--accent-soft)",
                  color: "var(--accent)",
                }}
              >
                <BookOpen size={16} strokeWidth={1.5} />
                Dersleri keşfet
              </Link>
            </div>
          </div>
        </section>

      </main>

      {/* ── FOOTER ── */}
      <footer
        style={{ borderTop: "1px solid var(--border)" }}
      >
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