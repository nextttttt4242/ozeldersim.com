"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { IconSchool, IconEye, IconEyeOff } from "@tabler/icons-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => window.location.href = "/", 1000);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--bg)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        fontFamily: "var(--font-body)",
      }}
    >
      {/* Background grid */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          backgroundImage: `
            linear-gradient(var(--border-subtle) 1px, transparent 1px),
            linear-gradient(90deg, var(--border-subtle) 1px, transparent 1px)
          `,
          backgroundSize: "32px 32px",
          opacity: 0.6,
          pointerEvents: "none",
        }}
      />

      {/* Floating orbs */}
      <div style={{ position: "fixed", top: 80, right: 120, width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, var(--accent-soft) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "fixed", bottom: 100, left: 80, width: 250, height: 250, borderRadius: "50%", background: "radial-gradient(circle, #F3E8FF 0%, transparent 70%)", pointerEvents: "none" }} />

      {/* Card */}
      <div
        className="animate-fade-in"
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 400,
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: 16,
          padding: 40,
          boxShadow: "0 1px 3px rgba(0,0,0,0.04), 0 8px 32px rgba(0,0,0,0.06)",
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 32 }}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <IconSchool size={22} color="#fff" strokeWidth={1.75} />
          </div>
          <div>
            <div style={{ fontSize: 17, fontWeight: 800, color: "var(--ink)", letterSpacing: "-0.02em" }}>ÖzelDersim</div>
            <div style={{ fontSize: 11, color: "var(--ink-faint)", fontWeight: 500 }}>Öğretmen Paneli</div>
          </div>
        </div>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <h1 style={{ fontSize: 20, fontWeight: 700, color: "var(--ink)", letterSpacing: "-0.02em", marginBottom: 6 }}>
            Hoş geldiniz
          </h1>
          <p style={{ fontSize: 13.5, color: "var(--ink-muted)" }}>
            Öğrencilerinizi ve derslerinizi yönetmek için giriş yapın
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div>
            <Label htmlFor="email" style={{ fontSize: 13, fontWeight: 600, color: "var(--ink)", marginBottom: 6, display: "block" }}>
              E-posta
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="ogretmen@ozeldersim.com"
              defaultValue="ayse.yilmaz@ozeldersim.com"
              style={{ fontSize: 14, height: 40 }}
              required
            />
          </div>

          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <Label htmlFor="password" style={{ fontSize: 13, fontWeight: 600, color: "var(--ink)" }}>
                Şifre
              </Label>
              <a href="#" style={{ fontSize: 12, color: "var(--accent)", fontWeight: 500, textDecoration: "none" }}>
                Şifremi unuttum
              </a>
            </div>
            <div style={{ position: "relative" }}>
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                defaultValue="demo1234"
                style={{ fontSize: 14, height: 40, paddingRight: 40 }}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "var(--ink-faint)", display: "flex" }}
              >
                {showPassword ? <IconEyeOff size={16} /> : <IconEye size={16} />}
              </button>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <input type="checkbox" id="remember" defaultChecked style={{ accentColor: "var(--accent)", width: 14, height: 14 }} />
            <label htmlFor="remember" style={{ fontSize: 13, color: "var(--ink-muted)", cursor: "pointer" }}>
              Oturumumu açık tut
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              height: 42,
              background: loading ? "var(--accent-soft)" : "var(--accent)",
              color: loading ? "var(--accent)" : "#fff",
              border: "none",
              borderRadius: 10,
              fontSize: 14,
              fontWeight: 600,
              cursor: loading ? "not-allowed" : "pointer",
              fontFamily: "var(--font-body)",
              transition: "all 0.2s",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            }}
          >
            {loading ? (
              <>
                <span style={{ width: 16, height: 16, border: "2px solid var(--accent)", borderTopColor: "transparent", borderRadius: "50%", display: "inline-block", animation: "spin 0.8s linear infinite" }} />
                Giriş yapılıyor...
              </>
            ) : "Giriş yap"}
          </button>
        </form>

        {/* Demo hint */}
        <div style={{ marginTop: 20, padding: "12px 14px", background: "var(--accent-soft)", borderRadius: 10, fontSize: 12, color: "var(--accent-text)", textAlign: "center" }}>
          <strong>Demo:</strong> E-posta ve şifre otomatik doldurulmuştur
        </div>

        <p style={{ marginTop: 20, textAlign: "center", fontSize: 13, color: "var(--ink-muted)" }}>
          Hesabınız yok mu?{" "}
          <Link href="/auth/register" style={{ color: "var(--accent)", fontWeight: 600, textDecoration: "none" }}>
            Ücretsiz kaydol
          </Link>
        </p>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}