"use client";

import Link from "next/link";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { GraduationCap, Eye, EyeOff, ArrowRight, CheckCircle2 } from "lucide-react";

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [role, setRole] = useState<"student" | "teacher">("student");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const passwordStrong =
    form.password.length >= 8 &&
    /[A-Z]/.test(form.password) &&
    /[0-9]/.test(form.password);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) {
      newErrors.name = "Ad soyad gerekli.";
    } else if (form.name.trim().length < 2) {
      newErrors.name = "En az 2 karakter gir.";
    }
    if (!form.email) {
      newErrors.email = "E-posta adresi gerekli.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Geçerli bir e-posta adresi gir.";
    }
    if (!form.password) {
      newErrors.password = "Şifre gerekli.";
    } else if (!passwordStrong) {
      newErrors.password = "Şifre en az 8 karakter, 1 büyük harf ve 1 rakam içermeli.";
    }
    if (!form.confirm) {
      newErrors.confirm = "Şifre tekrarı gerekli.";
    } else if (form.password !== form.confirm) {
      newErrors.confirm = "Şifreler eşleşmiyor.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
    }
  };

  const set = (key: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  return (
    <div
      style={{
        background: "var(--bg)",
        minHeight: "100vh",
        color: "var(--ink)",
        display: "flex",
        flexDirection: "column",
      }}
    >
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
              { href: "/how-it-works", label: "Nasıl çalışır" },
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                style={{ color: "var(--ink-muted)" }}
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

      {/* ── MAIN ── */}
      <main className="flex-1 flex items-center justify-center py-12 px-6">
        {/* Decorative glow */}
        <div
          className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, var(--accent-soft) 0%, transparent 70%)",
            transform: "translate(-15%, -20%)",
            opacity: 0.5,
          }}
        />

        <div className="relative w-full animate-fade-up" style={{ maxWidth: "480px" }}>
          {/* Eyebrow */}
          <div className="text-center mb-8">
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm mb-5"
              style={{
                background: "var(--accent-soft)",
                color: "var(--accent)",
                border: "1px solid rgba(45, 95, 79, 0.15)",
              }}
            >
              <CheckCircle2 size={13} strokeWidth={2} />
              <span className="font-medium">Ücretsiz kayıt · 2 dakikada başla</span>
            </div>

            <h1
              className="text-3xl md:text-4xl font-bold tracking-tight mb-3"
              style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
            >
              Hesap oluştur
            </h1>
            <p className="text-sm" style={{ color: "var(--ink-muted)" }}>
              {role === "student"
                ? "Öğretmen bulmaya hemen başla."
                : "Binlerce öğrenciye ulaş."}
            </p>
          </div>

          {/* Role selector */}
          <div
            className="grid grid-cols-2 rounded-[var(--radius)] overflow-hidden mb-6 border"
            style={{
              borderColor: "var(--border)",
              background: "var(--surface)",
            }}
          >
            {(["student", "teacher"] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                className="py-2.5 text-sm font-medium transition-all"
                style={{
                  background: role === r ? "var(--accent)" : "transparent",
                  color: role === r ? "#fff" : "var(--ink-muted)",
                  fontFamily: "var(--font-body)",
                }}
              >
                {r === "student" ? "Öğrenciyim" : "Öğretmenim"}
              </button>
            ))}
          </div>

          {/* Form card */}
          <Card
            className="border-[var(--border)] shadow-[var(--shadow-md)] bg-[var(--surface)]"
            style={{ boxShadow: "var(--shadow-md)" }}
          >
            <CardContent className="p-8">
              {submitted ? (
                /* ── SUCCESS STATE ── */
                <div className="text-center py-4 animate-fade-up">
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
                    style={{ background: "var(--success-soft)" }}
                  >
                    <CheckCircle2
                      size={28}
                      style={{ color: "var(--success)" }}
                      strokeWidth={1.5}
                    />
                  </div>
                  <h2
                    className="text-xl font-bold mb-2"
                    style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
                  >
                    Kayıt başarılı
                  </h2>
                  <p className="text-sm mb-3" style={{ color: "var(--ink-muted)" }}>
                    {role === "student"
                      ? "Öğrenci hesabın oluşturuldu. Öğretmen bulmaya başla!"
                      : "Öğretmen hesabın oluşturuldu. Öğrenciler artık seni bulabilir!"}
                  </p>
                  <p className="text-xs mb-6" style={{ color: "var(--ink-faint)" }}>
                    {form.email} adresine doğrulama bağlantısı gönderildi.
                  </p>
                  <Link
                    href={role === "student" ? "/teachers" : "/teachers"}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-[var(--radius)] font-medium text-white transition-all text-sm"
                    style={{ background: "var(--accent)" }}
                  >
                    {role === "student" ? "Öğretmenleri gör" : "Profilini tamamla"}
                    <ArrowRight size={14} strokeWidth={1.5} />
                  </Link>
                </div>
              ) : (
                /* ── REGISTER FORM ── */
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium mb-1.5"
                      style={{ color: "var(--ink)" }}
                    >
                      Ad soyad
                    </label>
                    <Input
                      id="name"
                      type="text"
                      placeholder={role === "student" ? "Örn. Zeynep Kaya" : "Örn. Ayşe Yılmaz"}
                      value={form.name}
                      onChange={set("name")}
                      className="w-full"
                      style={{
                        background: "var(--bg)",
                        borderColor: errors.name ? "var(--danger)" : "var(--border)",
                        color: "var(--ink)",
                        fontFamily: "var(--font-body)",
                        fontSize: "14px",
                      }}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs" style={{ color: "var(--danger)" }}>
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium mb-1.5"
                      style={{ color: "var(--ink)" }}
                    >
                      E-posta
                    </label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="ornek@email.com"
                      value={form.email}
                      onChange={set("email")}
                      className="w-full"
                      style={{
                        background: "var(--bg)",
                        borderColor: errors.email ? "var(--danger)" : "var(--border)",
                        color: "var(--ink)",
                        fontFamily: "var(--font-body)",
                        fontSize: "14px",
                      }}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs" style={{ color: "var(--danger)" }}>
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Password */}
                  <div>
                    <label
                      htmlFor="password"
                      className="block text-sm font-medium mb-1.5"
                      style={{ color: "var(--ink)" }}
                    >
                      Şifre
                    </label>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="En az 8 karakter"
                        value={form.password}
                        onChange={set("password")}
                        className="w-full pr-10"
                        style={{
                          background: "var(--bg)",
                          borderColor: errors.password ? "var(--danger)" : "var(--border)",
                          color: "var(--ink)",
                          fontFamily: "var(--font-body)",
                          fontSize: "14px",
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
                        style={{ color: "var(--ink-faint)" }}
                        aria-label={showPassword ? "Şifreyi gizle" : "Şifreyi göster"}
                      >
                        {showPassword ? (
                          <EyeOff size={15} strokeWidth={1.5} />
                        ) : (
                          <Eye size={15} strokeWidth={1.5} />
                        )}
                      </button>
                    </div>
                    {errors.password && (
                      <p className="mt-1.5 text-xs" style={{ color: "var(--danger)" }}>
                        {errors.password}
                      </p>
                    )}
                    {/* Password strength indicator */}
                    {form.password.length > 0 && (
                      <div className="mt-2 flex items-center gap-2 flex-wrap">
                        {[
                          { ok: form.password.length >= 8, label: "8+ karakter" },
                          { ok: /[A-Z]/.test(form.password), label: "Büyük harf" },
                          { ok: /[0-9]/.test(form.password), label: "Rakam" },
                        ].map(({ ok, label }) => (
                          <span
                            key={label}
                            className="flex items-center gap-1 text-[10px] font-medium"
                            style={{ color: ok ? "var(--success)" : "var(--ink-faint)" }}
                          >
                            {ok ? (
                              <CheckCircle2 size={10} strokeWidth={2} />
                            ) : (
                              <span
                                className="w-2.5 h-2.5 rounded-full inline-block"
                                style={{
                                  border: "1px solid var(--ink-faint)",
                                  background: "transparent",
                                }}
                              />
                            )}
                            {label}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label
                      htmlFor="confirm"
                      className="block text-sm font-medium mb-1.5"
                      style={{ color: "var(--ink)" }}
                    >
                      Şifre tekrarı
                    </label>
                    <div className="relative">
                      <Input
                        id="confirm"
                        type={showConfirm ? "text" : "password"}
                        placeholder="Şifrenizi tekrar girin"
                        value={form.confirm}
                        onChange={set("confirm")}
                        className="w-full pr-10"
                        style={{
                          background: "var(--bg)",
                          borderColor: errors.confirm ? "var(--danger)" : "var(--border)",
                          color: "var(--ink)",
                          fontFamily: "var(--font-body)",
                          fontSize: "14px",
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirm(!showConfirm)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
                        style={{ color: "var(--ink-faint)" }}
                        aria-label={showConfirm ? "Şifreyi gizle" : "Şifreyi göster"}
                      >
                        {showConfirm ? (
                          <EyeOff size={15} strokeWidth={1.5} />
                        ) : (
                          <Eye size={15} strokeWidth={1.5} />
                        )}
                      </button>
                    </div>
                    {errors.confirm && (
                      <p className="mt-1.5 text-xs" style={{ color: "var(--danger)" }}>
                        {errors.confirm}
                      </p>
                    )}
                  </div>

                  {/* Terms */}
                  <div className="flex items-start gap-2">
                    <input
                      id="terms"
                      type="checkbox"
                      className="w-4 h-4 rounded mt-0.5"
                      style={{ accentColor: "var(--accent)" }}
                      required
                    />
                    <label
                      htmlFor="terms"
                      className="text-xs leading-relaxed"
                      style={{ color: "var(--ink-muted)" }}
                    >
                     {" "}
                     {"Kullanım şartlarını ve "}
                      <Link href="#" style={{ color: "var(--accent)" }}>
                        gizlilik politikasını
                      </Link>{" "}
                      kabul ediyorum.
                    </label>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-[var(--radius)] font-medium text-white transition-all flex items-center justify-center gap-2 text-sm"
                    style={{
                      background: "var(--accent)",
                      fontFamily: "var(--font-body)",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.background = "var(--accent-hover)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.background = "var(--accent)";
                    }}
                  >
                    {role === "student" ? "Öğrenci olarak kaydol" : "Öğretmen olarak kaydol"}
                    <ArrowRight size={14} strokeWidth={1.5} />
                  </button>

                  {/* Divider */}
                  <div className="relative">
                    <div
                      className="absolute inset-0 flex items-center"
                      style={{ top: "50%", transform: "translateY(-50%)" }}
                    >
                      <div className="w-full h-px" style={{ background: "var(--border)" }} />
                    </div>
                    <div className="relative flex justify-center">
                      <span
                        className="px-3 text-xs"
                        style={{
                          background: "var(--surface)",
                          color: "var(--ink-faint)",
                        }}
                      >
                        veya
                      </span>
                    </div>
                  </div>

                  {/* Social logins */}
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      className="flex items-center justify-center gap-2 py-2.5 rounded-[var(--radius)] text-sm transition-all border"
                      style={{
                        background: "var(--bg)",
                        borderColor: "var(--border)",
                        color: "var(--ink)",
                        fontFamily: "var(--font-body)",
                      }}
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24">
                        <path
                          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                          fill="#4285F4"
                        />
                        <path
                          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                          fill="#34A853"
                        />
                        <path
                          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                          fill="#FBBC05"
                        />
                        <path
                          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                          fill="#EA4335"
                        />
                      </svg>
                      Google
                    </button>
                    <button
                      type="button"
                      className="flex items-center justify-center gap-2 py-2.5 rounded-[var(--radius)] text-sm transition-all border"
                      style={{
                        background: "var(--bg)",
                        borderColor: "var(--border)",
                        color: "var(--ink)",
                        fontFamily: "var(--font-body)",
                      }}
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="#050505">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                      </svg>
                      GitHub
                    </button>
                  </div>
                </form>
              )}
            </CardContent>
          </Card>

          {/* Login link */}
          <p className="text-center mt-6 text-sm" style={{ color: "var(--ink-muted)" }}>
            Zaten hesabın var mı?{" "}
            <Link
              href="/auth/login"
              className="font-medium transition-colors"
              style={{ color: "var(--accent)" }}
            >
              Giriş yap
            </Link>
          </p>
        </div>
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
            <Link href="/how-it-works" style={{ color: "var(--ink-faint)" }}>
              Nasıl çalışır
            </Link>
            <Link href="/teachers" style={{ color: "var(--ink-faint)" }}>
              Öğretmenler
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}