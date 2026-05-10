"use client";

import { useState, useMemo, useCallback } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Search,
  GraduationCap,
  Star,
  MapPin,
  Filter,
  X,
  ChevronLeft,
  ChevronRight,
  Users,
  BookOpen,
  Clock,
  CheckCircle2,
  SlidersHorizontal,
} from "lucide-react";

// ─── Mock Data ───────────────────────────────────────────────────────────────

const ALL_CITIES = ["İstanbul", "Ankara", "İzmir", "Bursa", "Antalya", "Adana", "Konya", "Gaziantep"];
const ALL_SUBJECTS = ["Matematik", "Fizik", "Kimya", "Biyoloji", "İngilizce", "Almanca", "Türkçe", "Tarih", "Coğrafya", "Felsefe", "Geometri", "Analitik Geometri", "İstatistik", "TOEFL", "IELTS", "SAT", "ACT"];

const TEACHERS = [
  {
    id: "1",
    name: "Ayşe Yılmaz",
    avatar: "https://i.pravatar.cc/150?img=47",
    title: "Boğaziçi Üniversitesi Matematik Öğretmeni",
    bio: "15 yıllık deneyim, LGS ve YKS öğrencileriyle çalışıyorum. Öğrencilerimin %92'si hedeflerine ulaştı.",
    subjects: ["Matematik", "Geometri", "Analitik Geometri"],
    rating: 4.9,
    reviews: 127,
    rate: 350,
    city: "İstanbul",
    verified: true,
    lessons: 312,
    mode: ["online", "yüzyüze"] as const,
    whatsappUrl: "https://wa.me/905551234567?text=Merhaba%2C%20ÖzelDersim%20üzerinden%20ulasıyorum.",
    yearsExp: 15,
    education: "Boğaziçi Üniversitesi",
  },
  {
    id: "2",
    name: "Mehmet Kaya",
    avatar: "https://i.pravatar.cc/150?img=12",
    title: "ODTÜ Fizik Yüksek Lisans",
    bio: "Fizik ve matematikte zorlanan öğrencilere anlaşılır, pratik çözümler sunuyorum.",
    subjects: ["Fizik", "Matematik"],
    rating: 4.8,
    reviews: 89,
    rate: 300,
    city: "Ankara",
    verified: true,
    lessons: 198,
    mode: ["online", "yüzyüze"] as const,
    whatsappUrl: "https://wa.me/905551234568?text=Merhaba%2C%20ÖzelDersim%20üzerinden%20ulasıyorum.",
    yearsExp: 8,
    education: "Orta Doğu Teknik Üniversitesi",
  },
  {
    id: "3",
    name: "Zeynep Demir",
    avatar: "https://i.pravatar.cc/150?img=44",
    title: "İstanbul Üniversitesi İngilizce Öğretmeni",
    bio: "TOEFL 113, IELTS 8.5. Yurtdışı başvurusu ve sınav hazırlığında uzman.",
    subjects: ["İngilizce", "TOEFL", "IELTS"],
    rating: 5.0,
    reviews: 64,
    rate: 400,
    city: "İstanbul",
    verified: true,
    lessons: 156,
    mode: ["online"] as const,
    whatsappUrl: "https://wa.me/905551234569?text=Merhaba%2C%20ÖzelDersim%20üzerinden%20ulasıyorum.",
    yearsExp: 12,
    education: "İstanbul Üniversitesi",
  },
  {
    id: "4",
    name: "Emre Şahin",
    avatar: "https://i.pravatar.cc/150?img=33",
    title: "Hacettepe Üniversitesi Kimya",
    bio: "AYT Kimya'da 15'ten fazla öğrencimi 35+ net yaptırdım. Eğlenceli, anlaşılır dersler.",
    subjects: ["Kimya", "Biyoloji"],
    rating: 4.7,
    reviews: 53,
    rate: 280,
    city: "Ankara",
    verified: true,
    lessons: 142,
    mode: ["yüzyüze", "online"] as const,
    whatsappUrl: "https://wa.me/905551234570?text=Merhaba%2C%20ÖzelDersim%20üzerinden%20ulasıyorum.",
    yearsExp: 6,
    education: "Hacettepe Üniversitesi",
  },
  {
    id: "5",
    name: "Selin Öztürk",
    avatar: "https://i.pravatar.cc/150?img=48",
    title: "Koç Üniversitesi Almanca & Dil Eğitimi",
    bio: "Goethe Institüt sertifikalı. Başlangıçtan ileri seviyeye, iş Almanca'sına kadar.",
    subjects: ["Almanca", "İngilizce"],
    rating: 4.9,
    reviews: 41,
    rate: 320,
    city: "İstanbul",
    verified: false,
    lessons: 98,
    mode: ["online"] as const,
    whatsappUrl: "https://wa.me/905551234571?text=Merhaba%2C%20ÖzelDersim%20üzerinden%20ulasıyorum.",
    yearsExp: 9,
    education: "Koç Üniversitesi",
  },
  {
    id: "6",
    name: "Burak Yıldırım",
    avatar: "https://i.pravatar.cc/150?img=57",
    title: "İTÜ Matematik Mühendisliği",
    bio: "Problem çözme odaklı yaklaşım. TYT-AYT matematiğin en zor konularını bile basitleştiriyorum.",
    subjects: ["Matematik", "İstatistik"],
    rating: 4.6,
    reviews: 76,
    rate: 260,
    city: "İstanbul",
    verified: true,
    lessons: 204,
    mode: ["yüzyüze", "online"] as const,
    whatsappUrl: "https://wa.me/905551234572?text=Merhaba%2C%20ÖzelDersim%20üzerinden%20ulasıyorum.",
    yearsExp: 7,
    education: "İstanbul Teknik Üniversitesi",
  },
  {
    id: "7",
    name: "Elif Çelik",
    avatar: "https://i.pravatar.cc/150?img=25",
    title: "Gazi Üniversitesi Edebiyat Öğretmenliği",
    bio: "Türkçe ve edebiyatı sade ve etkili anlatırım. Yazılıya hazırlık ve okuma anlama uzmanıyım.",
    subjects: ["Türkçe", "Felsefe", "Tarih"],
    rating: 4.8,
    reviews: 38,
    rate: 240,
    city: "Ankara",
    verified: true,
    lessons: 115,
    mode: ["yüzyüze"] as const,
    whatsappUrl: "https://wa.me/905551234573?text=Merhaba%2C%20ÖzelDersim%20üzerinden%20ulasıyorum.",
    yearsExp: 11,
    education: "Gazi Üniversitesi",
  },
  {
    id: "8",
    name: "Deniz Aydın",
    avatar: "https://i.pravatar.cc/150?img=18",
    title: "ODTÜ Bilgisayar Mühendisliği — SAT/ACT",
    bio: "SAT 1530, ACT 35. ABD üniversiteleri için sınav hazırlığında 5 yıllık tecrübe.",
    subjects: ["SAT", "ACT", "Matematik"],
    rating: 5.0,
    reviews: 29,
    rate: 500,
    city: "Ankara",
    verified: true,
    lessons: 67,
    mode: ["online"] as const,
    whatsappUrl: "https://wa.me/905551234574?text=Merhaba%2C%20ÖzelDersim%20üzerinden%20ulasıyorum.",
    yearsExp: 5,
    education: "Orta Doğu Teknik Üniversitesi",
  },
  {
    id: "9",
    name: "Melis Arslan",
    avatar: "https://i.pravatar.cc/150?img=36",
    title: "Ege Üniversitesi Biyoloji",
    bio: "AYT Biyoloji'de 40+ net hedefleyenler için kapsamlı ders programı. Görsel hafıza teknikleri.",
    subjects: ["Biyoloji", "Kimya"],
    rating: 4.7,
    reviews: 62,
    rate: 270,
    city: "İzmir",
    verified: true,
    lessons: 189,
    mode: ["yüzyüze", "online"] as const,
    whatsappUrl: "https://wa.me/905551234575?text=Merhaba%2C%20ÖzelDersim%20üzerinden%20ulasıyorum.",
    yearsExp: 10,
    education: "Ege Üniversitesi",
  },
];

const ITEMS_PER_PAGE = 6;

// ─── WhatsApp SVG Icon ────────────────────────────────────────────────────────

function WhatsAppIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

// ─── Star Rating ──────────────────────────────────────────────────────────────

function StarRating({ rating, reviews }: { rating: number; reviews: number }) {
  return (
    <div className="flex items-center gap-1">
      <Star size={14} strokeWidth={2} fill="#D97706" color="#D97706" />
      <span className="font-semibold text-sm" style={{ color: "var(--ink)" }}>
        {rating.toFixed(1)}
      </span>
      <span className="text-xs" style={{ color: "var(--ink-muted)" }}>
        ({reviews} değerlendirme)
      </span>
    </div>
  );
}

// ─── Teacher Card ─────────────────────────────────────────────────────────────

function TeacherCard({ teacher, index }: { teacher: typeof TEACHERS[0]; index: number }) {
  const [waHover, setWaHover] = useState(false);

  return (
    <div
      className="animate-fade-up"
      style={{ animationDelay: `${(index % ITEMS_PER_PAGE) * 60}ms` }}
    >
      <Card
        className="border-[var(--border)] shadow-[var(--shadow-sm)] bg-[var(--surface)] hover-lift transition-all duration-200 group flex flex-col h-full"
        style={{ boxShadow: "var(--shadow-sm)" }}
      >
        <CardContent className="p-5 flex flex-col flex-1">

          {/* Header row */}
          <div className="flex items-start gap-3 mb-4">
            <div className="relative">
              <Avatar
                className="w-12 h-12 border-2"
                style={{ borderColor: "var(--accent-soft)" }}
              >
                <AvatarImage src={teacher.avatar} alt={teacher.name} />
                <AvatarFallback
                  className="font-semibold text-sm"
                  style={{ background: "var(--accent-soft)", color: "var(--accent)" }}
                >
                  {teacher.name.split(" ").map((n) => n[0]).join("")}
                </AvatarFallback>
              </Avatar>
              {teacher.verified && (
                <div
                  className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center"
                  style={{ background: "var(--accent)" }}
                >
                  <CheckCircle2 size={10} color="#fff" strokeWidth={2.5} />
                </div>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 mb-0.5">
                <span
                  className="font-semibold text-sm truncate"
                  style={{ color: "var(--ink)" }}
                >
                  {teacher.name}
                </span>
              </div>
              <p className="text-xs truncate" style={{ color: "var(--ink-muted)" }}>
                {teacher.title}
              </p>
              <p className="text-xs mt-1 line-clamp-2" style={{ color: "var(--ink-muted)", fontSize: "11px", lineHeight: "1.4" }}>
                {teacher.bio}
              </p>
            </div>
          </div>

          {/* Subjects */}
          <div className="flex flex-wrap gap-1 mb-3">
            {teacher.subjects.map((s) => (
              <span
                key={s}
                className="text-[11px] px-2 py-0.5 rounded-sm font-medium"
                style={{
                  background: "var(--bg)",
                  color: "var(--accent)",
                  border: "1px solid var(--accent-soft)",
                  fontFamily: "var(--font-body)",
                }}
              >
                {s}
              </span>
            ))}
          </div>

          {/* Meta stats */}
          <div className="flex items-center gap-3 mb-3 text-xs" style={{ color: "var(--ink-muted)" }}>
            <div className="flex items-center gap-1">
              <MapPin size={11} strokeWidth={1.5} />
              {teacher.city}
            </div>
            <div className="flex items-center gap-1">
              <BookOpen size={11} strokeWidth={1.5} />
              {teacher.lessons} ders
            </div>
            <div className="flex items-center gap-1">
              <Clock size={11} strokeWidth={1.5} />
              {teacher.yearsExp} yıl
            </div>
          </div>

          {/* Rating + Price */}
          <div className="flex items-center justify-between mb-4">
            <StarRating rating={teacher.rating} reviews={teacher.reviews} />
            <div className="text-right">
              <span
                className="font-bold"
                style={{ color: "var(--accent)", fontFamily: "var(--font-mono)" }}
              >
                ₺{teacher.rate}
              </span>
              <span className="text-xs ml-0.5" style={{ color: "var(--ink-muted)" }}>/saat</span>
            </div>
          </div>

          {/* Mode badges */}
          <div className="flex items-center gap-1.5 mb-4">
            {(teacher.mode as readonly string[]).includes("online") && (
              <span
                className="text-[10px] px-1.5 py-0.5 rounded font-medium"
                style={{
                  background: "var(--accent-soft)",
                  color: "var(--accent)",
                  fontFamily: "var(--font-body)",
                }}
              >
                Online
              </span>
            )}
            {(teacher.mode as readonly string[]).includes("yüzyüze") && (
              <span
                className="text-[10px] px-1.5 py-0.5 rounded font-medium"
                style={{
                  background: "var(--bg)",
                  color: "var(--ink-muted)",
                  border: "1px solid var(--border)",
                  fontFamily: "var(--font-body)",
                }}
              >
                Yüz yüze
              </span>
            )}
          </div>

          <div className="mt-auto pt-3" style={{ borderTop: "1px solid var(--border)" }}>
            <a
              href={teacher.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-[var(--radius)] font-medium text-sm text-white transition-all duration-150"
              style={{
                background: waHover ? "#20BD5A" : "#25D366",
                fontFamily: "var(--font-body)",
              }}
              onMouseEnter={() => setWaHover(true)}
              onMouseLeave={() => setWaHover(false)}
            >
              <WhatsAppIcon size={15} />
              WhatsApp ile İletişim
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

const TEACHER_STATS = [
  { label: "Aktif öğretmen", value: "2.400+", icon: GraduationCap },
  { label: "Tamamlanan ders", value: "18.000+", icon: BookOpen },
  { label: "Mutlu öğrenci", value: "9.500+", icon: Users },
];

export default function TeachersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState("Tüm Şehirler");
  const [selectedSubject, setSelectedSubject] = useState("Tüm Dersler");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredTeachers = useMemo(() => {
    return TEACHERS.filter((t) => {
      const matchesSearch =
        t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.subjects.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
        t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.bio.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCity =
        selectedCity === "Tüm Şehirler" || t.city === selectedCity;

      const matchesSubject =
        selectedSubject === "Tüm Dersler" ||
        t.subjects.includes(selectedSubject);

      return matchesSearch && matchesCity && matchesSubject;
    });
  }, [searchQuery, selectedCity, selectedSubject]);

  const totalPages = Math.ceil(filteredTeachers.length / ITEMS_PER_PAGE);

  const paginatedTeachers = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredTeachers.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredTeachers, currentPage]);

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const clearFilters = useCallback(() => {
    setSearchQuery("");
    setSelectedCity("Tüm Şehirler");
    setSelectedSubject("Tüm Dersler");
    setCurrentPage(1);
  }, []);

  const hasActiveFilters =
    searchQuery !== "" ||
    selectedCity !== "Tüm Şehirler" ||
    selectedSubject !== "Tüm Dersler";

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
              { href: "/teachers", label: "Öğretmenler", active: true },
              { href: "/subjects", label: "Dersler" },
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
              className="text-sm font-medium px-4 py-1.5 rounded-[var(--radius)]"
              style={{ background: "var(--accent)", color: "#fff" }}
            >
              Ücretsiz kaydol
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* ── PAGE HERO ── */}
        <section
          className="relative py-14 md:py-20 overflow-hidden"
          style={{ borderBottom: "1px solid var(--border)" }}
        >
          <div
            className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
            style={{
              background: "radial-gradient(circle, var(--accent-soft) 0%, transparent 70%)",
              transform: "translate(25%, -40%)",
              opacity: 0.5,
            }}
          />

          <div className="mx-auto px-6 relative" style={{ maxWidth: "1280px" }}>
            <div className="max-w-2xl">
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-5 animate-fade-up"
                style={{
                  background: "var(--accent-soft)",
                  color: "var(--accent)",
                  border: "1px solid rgba(45, 95, 79, 0.15)",
                }}
              >
                <Users size={12} strokeWidth={2} />
                <span>{TEACHERS.length} öğretmen listeleniyor</span>
              </div>

              <h1
                className="text-4xl md:text-5xl font-bold tracking-tight leading-[1.1] mb-4 animate-fade-up animate-fade-up-1"
                style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
              >
                Öğretmenlerini{" "}
                <span style={{ color: "var(--accent)" }}>keşfet</span>
              </h1>

              <p
                className="text-base leading-relaxed animate-fade-up animate-fade-up-2"
                style={{ color: "var(--ink-muted)", maxWidth: "520px" }}
              >
                Aradığın dersi, şehri veya ismi gir. WhatsApp ile istediğin öğretmene anında ulaş.
              </p>

              {/* Quick stats */}
              <div className="flex items-center gap-6 mt-6 animate-fade-up animate-fade-up-3">
                {TEACHER_STATS.map((stat) => (
                  <div key={stat.label} className="flex items-center gap-2">
                    <stat.icon size={14} style={{ color: "var(--accent)" }} strokeWidth={1.5} />
                    <span className="text-sm font-semibold" style={{ color: "var(--ink)" }}>
                      {stat.value}
                    </span>
                    <span className="text-xs" style={{ color: "var(--ink-muted)" }}>
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── FILTER BAR ── */}
        <section
          className="sticky top-14 z-40 py-4"
          style={{
            background: "rgba(250, 250, 247, 0.95)",
            backdropFilter: "blur(8px)",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <div className="mx-auto px-6" style={{ maxWidth: "1280px" }}>
            <div className="flex flex-col md:flex-row gap-3 md:items-center">

              {/* Search */}
              <div className="relative flex-1">
                <Search
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  style={{ color: "var(--ink-faint)" }}
                  strokeWidth={1.5}
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                  placeholder="İsim, ders veya konu ara..."
                  className="w-full h-10 pl-9 pr-4 rounded-[var(--radius)] text-sm border bg-[var(--surface)] focus:outline-none focus:ring-2 transition-all"
                  style={{
                    borderColor: "var(--border)",
                    color: "var(--ink)",
                    fontFamily: "var(--font-body)",
                    boxShadow: "var(--shadow-sm)",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
                  onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
                />
                {searchQuery && (
                  <button
                    onClick={() => { setSearchQuery(""); setCurrentPage(1); }}
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                    style={{ color: "var(--ink-faint)" }}
                  >
                    <X size={13} strokeWidth={2} />
                  </button>
                )}
              </div>

              {/* City dropdown */}
              <div className="relative">
                <MapPin
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  style={{ color: "var(--ink-faint)" }}
                  strokeWidth={1.5}
                />
                <select
                  value={selectedCity}
                  onChange={(e) => { setSelectedCity(e.target.value); setCurrentPage(1); }}
                  className="h-10 pl-8 pr-8 rounded-[var(--radius)] text-sm border bg-[var(--surface)] focus:outline-none appearance-none cursor-pointer"
                  style={{
                    borderColor: "var(--border)",
                    color: "var(--ink)",
                    fontFamily: "var(--font-body)",
                    boxShadow: "var(--shadow-sm)",
                    minWidth: "160px",
                  }}
                >
                  <option>Tüm Şehirler</option>
                  {ALL_CITIES.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
                <ChevronRight
                  size={13}
                  className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  style={{ color: "var(--ink-faint)", transform: "rotate(90deg)" }}
                  strokeWidth={2}
                />
              </div>

              {/* Subject dropdown */}
              <div className="relative">
                <Filter
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  style={{ color: "var(--ink-faint)" }}
                  strokeWidth={1.5}
                />
                <select
                  value={selectedSubject}
                  onChange={(e) => { setSelectedSubject(e.target.value); setCurrentPage(1); }}
                  className="h-10 pl-8 pr-8 rounded-[var(--radius)] text-sm border bg-[var(--surface)] focus:outline-none appearance-none cursor-pointer"
                  style={{
                    borderColor: "var(--border)",
                    color: "var(--ink)",
                    fontFamily: "var(--font-body)",
                    boxShadow: "var(--shadow-sm)",
                    minWidth: "160px",
                  }}
                >
                  <option>Tüm Dersler</option>
                  {ALL_SUBJECTS.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
                <ChevronRight
                  size={13}
                  className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  style={{ color: "var(--ink-faint)", transform: "rotate(90deg)" }}
                  strokeWidth={2}
                />
              </div>

              {/* Clear filters */}
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-[var(--radius)] transition-colors h-10 shrink-0"
                  style={{
                    color: "var(--ink-muted)",
                    fontFamily: "var(--font-body)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <X size={13} strokeWidth={2} />
                  Temizle
                </button>
              )}
            </div>

            {/* Active filter chips */}
            {hasActiveFilters && (
              <div className="flex flex-wrap items-center gap-2 mt-3">
                {searchQuery && (
                  <span className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full" style={{ background: "var(--accent-soft)", color: "var(--accent)" }}>
                    <span style={{ fontFamily: "var(--font-mono)" }}>&ldquo;{searchQuery}&rdquo;</span>
                    <button onClick={() => setSearchQuery("")}><X size={10} strokeWidth={2} /></button>
                  </span>
                )}
                {selectedCity !== "Tüm Şehirler" && (
                  <span className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full" style={{ background: "var(--accent-soft)", color: "var(--accent)" }}>
                    {selectedCity}
                    <button onClick={() => setSelectedCity("Tüm Şehirler")}><X size={10} strokeWidth={2} /></button>
                  </span>
                )}
                {selectedSubject !== "Tüm Dersler" && (
                  <span className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full" style={{ background: "var(--accent-soft)", color: "var(--accent)" }}>
                    {selectedSubject}
                    <button onClick={() => setSelectedSubject("Tüm Dersler")}><X size={10} strokeWidth={2} /></button>
                  </span>
                )}
                <span className="text-xs" style={{ color: "var(--ink-muted)" }}>
                  {filteredTeachers.length} sonuç
                </span>
              </div>
            )}
          </div>
        </section>

        {/* ── TEACHER GRID ── */}
        <section className="py-8 md:py-12">
          <div className="mx-auto px-6" style={{ maxWidth: "1280px" }}>

            {paginatedTeachers.length > 0 ? (
              <>
                <div
                  className="grid gap-5"
                  style={{
                    gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
                  }}
                >
                  {paginatedTeachers.map((teacher, idx) => (
                    <TeacherCard key={teacher.id} teacher={teacher} index={idx} />
                  ))}
                </div>

                {/* ── PAGINATION ── */}
                {totalPages > 1 && (
                  <div
                    className="flex items-center justify-center gap-2 mt-10"
                    style={{ animationDelay: "200ms" }}
                  >
                    {/* Prev */}
                    <button
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      className="flex items-center justify-center w-9 h-9 rounded-[var(--radius)] border transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                      style={{
                        borderColor: "var(--border)",
                        background: "var(--surface)",
                        color: "var(--ink-muted)",
                      }}
                    >
                      <ChevronLeft size={16} strokeWidth={1.5} />
                    </button>

                    {/* Page numbers */}
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                      const isActive = page === currentPage;
                      return (
                        <button
                          key={page}
                          onClick={() => handlePageChange(page)}
                          className="flex items-center justify-center w-9 h-9 rounded-[var(--radius)] text-sm font-medium transition-all"
                          style={
                            isActive
                              ? { background: "var(--accent)", color: "#fff" }
                              : {
                                  background: "var(--surface)",
                                  border: "1px solid var(--border)",
                                  color: "var(--ink-muted)",
                                }
                          }
                        >
                          {page}
                        </button>
                      );
                    })}

                    {/* Next */}
                    <button
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className="flex items-center justify-center w-9 h-9 rounded-[var(--radius)] border transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                      style={{
                        borderColor: "var(--border)",
                        background: "var(--surface)",
                        color: "var(--ink-muted)",
                      }}
                    >
                      <ChevronRight size={16} strokeWidth={1.5} />
                    </button>
                  </div>
                )}
              </>
            ) : (
              /* ── EMPTY STATE ── */
              <div className="text-center py-20">
                <div
                  className="w-16 h-16 rounded-full mx-auto mb-5 flex items-center justify-center"
                  style={{ background: "var(--accent-soft)" }}
                >
                  <Search size={24} style={{ color: "var(--accent)" }} strokeWidth={1.5} />
                </div>
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
                >
                  Sonuç bulunamadı
                </h3>
                <p className="text-sm mb-6" style={{ color: "var(--ink-muted)" }}>
                  Arama kriterlerine uygun öğretmen bulamadık. Filtreleri değiştirmeyi deneyin.
                </p>
                <button
                  onClick={clearFilters}
                  className="text-sm font-medium px-5 py-2 rounded-[var(--radius)] text-white transition-all"
                  style={{ background: "var(--accent)", fontFamily: "var(--font-body)" }}
                >
                  Filtreleri temizle
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* ── FOOTER ── */}
      <footer
        className="py-8 mt-8"
        style={{
          borderTop: "1px solid var(--border)",
          background: "var(--surface)",
        }}
      >
        <div
          className="mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ maxWidth: "1280px" }}
        >
          <div className="flex items-center gap-2">
            <div
              className="w-6 h-6 rounded-[var(--radius-sm)] flex items-center justify-center"
              style={{ background: "var(--accent)" }}
            >
              <GraduationCap size={12} style={{ color: "#fff" }} strokeWidth={2} />
            </div>
            <span
              className="text-sm font-bold"
              style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
            >
              ÖzelDersim
            </span>
          </div>
          <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
            © 2025 ÖzelDersim.com — Türkiye&apos;nin en güvenilir özel ders platformu.
          </p>
          <div className="flex items-center gap-4 text-xs" style={{ color: "var(--ink-muted)" }}>
            <Link href="/privacy" style={{ color: "inherit" }}>Gizlilik</Link>
            <Link href="/terms" style={{ color: "inherit" }}>Kullanım Şartları</Link>
            <Link href="/contact" style={{ color: "inherit" }}>İletişim</Link>
          </div>
        </div>
      </footer>

    </div>
  );
}