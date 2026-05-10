"use client";

import { useState } from "react";
import {
  IconUser,
  IconCreditCard,
  IconBook2,
  IconCheck,
  IconX,
} from "@tabler/icons-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

// ===== SECTIONS =====

function SectionCard({
  title,
  icon: IconDef,
  children,
}: {
  title: string;
  icon: React.ComponentType<{ size?: number | string; color?: string; strokeWidth?: number | string }>;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: 12,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          padding: "14px 20px",
          borderBottom: "1px solid var(--border-subtle)",
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <IconDef size={16} color="var(--ink-muted)" strokeWidth={1.75} />
        <h3
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: "var(--ink)",
          }}
        >
          {title}
        </h3>
      </div>
      <div style={{ padding: "20px" }}>{children}</div>
    </div>
  );
}

function FormField({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <Label
        style={{
          fontSize: 12,
          fontWeight: 600,
          color: "var(--ink)",
          letterSpacing: "0.01em",
        }}
      >
        {label}
      </Label>
      {children}
      {hint && (
        <p style={{ fontSize: 11, color: "var(--ink-faint)" }}>{hint}</p>
      )}
    </div>
  );
}

// ===== PROFILE FORM =====

function ProfileForm() {
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    name: "Ahmet Kaya",
    email: "ahmet.kaya@gmail.com",
    phone: "0532 123 45 67",
    bio: "Matematik ve geometri alanında 8 yıllık deneyim. Lise ve üniversite sınavlarına hazırlık.",
    city: "İstanbul",
    district: "Kadıköy",
  });

  const handleChange = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <SectionCard title="Profil Bilgileri" icon={IconUser}>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            paddingBottom: 16,
            borderBottom: "1px solid var(--border-subtle)",
          }}
        >
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: "50%",
              background: "var(--accent-soft)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              fontWeight: 700,
              color: "var(--accent)",
              flexShrink: 0,
            }}
          >
            AK
          </div>
          <div>
            <p style={{ fontSize: 13, fontWeight: 600, color: "var(--ink)" }}>
              Profil Fotoğrafı
            </p>
            <p style={{ fontSize: 11, color: "var(--ink-faint)", marginTop: 2 }}>
              JPG veya PNG, maks 2MB
            </p>
            <button
              style={{
                marginTop: 8,
                fontSize: 11,
                fontWeight: 500,
                color: "var(--accent)",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: 0,
              }}
            >
              Değiştir
            </button>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
          }}
        >
          <FormField label="Ad Soyad">
            <Input
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              style={{ fontSize: 13 }}
            />
          </FormField>
          <FormField label="E-posta">
            <Input
              type="email"
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
              style={{ fontSize: 13 }}
            />
          </FormField>
          <FormField label="Telefon">
            <Input
              value={form.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              style={{ fontSize: 13 }}
            />
          </FormField>
          <FormField label="İl">
            <Input
              value={form.city}
              onChange={(e) => handleChange("city", e.target.value)}
              style={{ fontSize: 13 }}
            />
          </FormField>
        </div>

        <FormField label="İlçe">
          <Input
            value={form.district}
            onChange={(e) => handleChange("district", e.target.value)}
            style={{ fontSize: 13 }}
          />
        </FormField>

        <FormField label="Biyografi">
          <textarea
            value={form.bio}
            onChange={(e) => handleChange("bio", e.target.value)}
            rows={3}
            style={{
              width: "100%",
              border: "1px solid var(--border)",
              borderRadius: 8,
              padding: "8px 10px",
              fontSize: 13,
              color: "var(--ink)",
              background: "var(--surface)",
              resize: "vertical",
              outline: "none",
              fontFamily: "inherit",
              lineHeight: 1.5,
            }}
          />
        </FormField>

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            gap: 12,
          }}
        >
          {saved && (
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: 4,
                fontSize: 12,
                color: "var(--success)",
                fontWeight: 500,
              }}
            >
              <IconCheck size={13} />
              Kaydedildi
            </span>
          )}
          <button
            onClick={handleSave}
            style={{
              padding: "7px 16px",
              borderRadius: 8,
              background: "var(--accent)",
              color: "#fff",
              fontSize: 12,
              fontWeight: 600,
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 4,
            }}
          >
            Kaydet
          </button>
        </div>
      </div>
    </SectionCard>
  );
}

// ===== IBAN FORM =====

function IbanForm() {
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    iban: "TR33 0006 2001 2378 0006 2998 34",
    accountHolder: "Ahmet Kaya",
    bank: "Ziraat Bankası",
  });

  const handleChange = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const formatIban = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 26);
    return digits.replace(/(.{4})/g, "$1 ").trim();
  };

  return (
    <SectionCard title="Ödeme Bilgileri" icon={IconCreditCard}>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div
          style={{
            padding: "14px 16px",
            background: "var(--accent-soft)",
            borderRadius: 10,
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              background: "var(--accent)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <IconCreditCard size={16} color="#fff" />
          </div>
          <div>
            <p
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: "var(--ink)",
              }}
            >
              banknote / Havale ile Ödeme
            </p>
            <p style={{ fontSize: 11, color: "var(--ink-muted)", marginTop: 1 }}>
              Öğrenciler IBAN numaranıza doğrudan ödeme yapabilir
            </p>
          </div>
        </div>

        <FormField label="IBAN Numarası" hint="TR ile başlayan 26 karakter girin">
          <Input
            value={form.iban}
            onChange={(e) => {
              const formatted = formatIban(e.target.value);
              setForm((prev) => ({ ...prev, iban: formatted }));
              setSaved(false);
            }}
            placeholder="TR00 0000 0000 0000 0000 0000 00"
            style={{ fontSize: 14, fontFamily: "monospace", letterSpacing: "0.05em" }}
          />
        </FormField>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
          }}
        >
          <FormField label="Hesap Sahibi">
            <Input
              value={form.accountHolder}
              onChange={(e) => handleChange("accountHolder", e.target.value)}
              style={{ fontSize: 13 }}
            />
          </FormField>
          <FormField label="Banka">
            <Input
              value={form.bank}
              onChange={(e) => handleChange("bank", e.target.value)}
              style={{ fontSize: 13 }}
            />
          </FormField>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            gap: 12,
          }}
        >
          {saved && (
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: 4,
                fontSize: 12,
                color: "var(--success)",
                fontWeight: 500,
              }}
            >
              <IconCheck size={13} />
              Kaydedildi
            </span>
          )}
          <button
            onClick={handleSave}
            style={{
              padding: "7px 16px",
              borderRadius: 8,
              background: "var(--accent)",
              color: "#fff",
              fontSize: 12,
              fontWeight: 600,
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 4,
            }}
          >
            Kaydet
          </button>
        </div>
      </div>
    </SectionCard>
  );
}

// ===== LESSON DEFAULTS =====

function LessonDefaults() {
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    defaultDuration: "60",
    defaultPrice: "400",
    currency: "TRY",
    cancellationHours: "24",
    autoConfirm: true,
    sendReminder: true,
  });

  const handleChange = (key: string, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <SectionCard title="Ders Varsayılanları" icon={IconBook2}>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 16,
          }}
        >
          <FormField label="Varsayılan Süre (dk)">
            <select
              value={form.defaultDuration}
              onChange={(e) => handleChange("defaultDuration", e.target.value)}
              style={{
                width: "100%",
                height: 32,
                border: "1px solid var(--border)",
                borderRadius: 8,
                padding: "0 10px",
                fontSize: 13,
                color: "var(--ink)",
                background: "var(--surface)",
                outline: "none",
                cursor: "pointer",
              }}
            >
              <option value="30">30 dakika</option>
              <option value="45">45 dakika</option>
              <option value="60">60 dakika</option>
              <option value="90">90 dakika</option>
              <option value="120">120 dakika</option>
            </select>
          </FormField>
          <FormField label="Varsayılan Ücret (₺/saat)">
            <Input
              type="number"
              value={form.defaultPrice}
              onChange={(e) => handleChange("defaultPrice", e.target.value)}
              style={{ fontSize: 13 }}
            />
          </FormField>
          <FormField label="İptal Süresi (saat)">
            <select
              value={form.cancellationHours}
              onChange={(e) => handleChange("cancellationHours", e.target.value)}
              style={{
                width: "100%",
                height: 32,
                border: "1px solid var(--border)",
                borderRadius: 8,
                padding: "0 10px",
                fontSize: 13,
                color: "var(--ink)",
                background: "var(--surface)",
                outline: "none",
                cursor: "pointer",
              }}
            >
              <option value="12">12 saat önce</option>
              <option value="24">24 saat önce</option>
              <option value="48">48 saat önce</option>
              <option value="72">72 saat önce</option>
            </select>
          </FormField>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 12,
            padding: "14px 16px",
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: 10,
          }}
        >
          <p
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: "var(--ink)",
              marginBottom: 4,
            }}
          >
            Otomatik Ayarlar
          </p>
          {[
            {
              key: "autoConfirm",
              label: "Dersleri otomatik onayla",
              desc: "Yeni ders istekleri otomatik olarak onaylansın",
            },
            {
              key: "sendReminder",
              label: "Hatırlatma gönder",
              desc: "Öğrencilere ders öncesi otomatik hatırlatma yap",
            },
          ].map(({ key, label, desc }) => (
            <label
              key={key}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                cursor: "pointer",
              }}
            >
              <div
                onClick={() => handleChange(key, !form[key as keyof typeof form])}
                style={{
                  width: 36,
                  height: 20,
                  borderRadius: 10,
                  background:
                    form[key as keyof typeof form]
                      ? "var(--accent)"
                      : "var(--border)",
                  position: "relative",
                  transition: "background 0.2s",
                  cursor: "pointer",
                  flexShrink: 0,
                }}
              >
                <div
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: "50%",
                    background: "#fff",
                    position: "absolute",
                    top: 3,
                    left: form[key as keyof typeof form] ? 19 : 3,
                    transition: "left 0.2s",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
                  }}
                />
              </div>
              <div>
                <p
                  style={{ fontSize: 13, fontWeight: 500, color: "var(--ink)" }}
                >
                  {label}
                </p>
                <p
                  style={{ fontSize: 11, color: "var(--ink-muted)", marginTop: 1 }}
                >
                  {desc}
                </p>
              </div>
            </label>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            gap: 12,
          }}
        >
          {saved && (
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: 4,
                fontSize: 12,
                color: "var(--success)",
                fontWeight: 500,
              }}
            >
              <IconCheck size={13} />
              Kaydedildi
            </span>
          )}
          <button
            onClick={handleSave}
            style={{
              padding: "7px 16px",
              borderRadius: 8,
              background: "var(--accent)",
              color: "#fff",
              fontSize: 12,
              fontWeight: 600,
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 4,
            }}
          >
            Kaydet
          </button>
        </div>
      </div>
    </SectionCard>
  );
}

// ===== DANGER ZONE =====

function DangerZone() {
  return (
    <div
      style={{
        background: "var(--surface)",
        border: "1px solid var(--danger)",
        borderRadius: 12,
        overflow: "hidden",
        opacity: 0.9,
      }}
    >
      <div
        style={{
          padding: "14px 20px",
          borderBottom: "1px solid var(--border-subtle)",
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <span
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: "var(--danger)",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
          }}
        >
          Tehlikeli Bölge
        </span>
      </div>
      <div style={{ padding: "20px", display: "flex", gap: 16, alignItems: "center" }}>
        <div style={{ flex: 1 }}>
          <p style={{ fontSize: 13, fontWeight: 600, color: "var(--ink)" }}>
            Hesabı Sil
          </p>
          <p style={{ fontSize: 11, color: "var(--ink-muted)", marginTop: 2 }}>
            Hesabınızı ve tüm verilerinizi kalıcı olarak siler. Bu işlem geri alınamaz.
          </p>
        </div>
        <button
          style={{
            padding: "7px 14px",
            borderRadius: 8,
            background: "transparent",
            color: "var(--danger)",
            fontSize: 12,
            fontWeight: 600,
            border: "1px solid var(--danger)",
            cursor: "pointer",
            whiteSpace: "nowrap",
          }}
        >
          Hesabı Sil
        </button>
      </div>
    </div>
  );
}

// ===== MAIN PAGE =====

export default function SettingsPage() {
  return (
    <div
      style={{ maxWidth: 720, margin: "0 auto" }}
    >
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <h2
          style={{
            fontSize: 20,
            fontWeight: 700,
            color: "var(--ink)",
            letterSpacing: "-0.02em",
          }}
        >
          Ayarlar
        </h2>
        <p style={{ fontSize: 13, color: "var(--ink-muted)", marginTop: 4 }}>
          Profilinizi, ödeme bilgilerinizi ve ders varsayılanlarınızı yönetin.
        </p>
      </div>

      {/* Sections */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        <ProfileForm />
        <IbanForm />
        <LessonDefaults />
        <DangerZone />
      </div>
    </div>
  );
}