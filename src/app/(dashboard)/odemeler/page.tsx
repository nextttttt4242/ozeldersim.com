"use client";

import { useState } from "react";
import {
  IconCurrencyLira,
  IconArrowUpRight,
  IconClock,
  IconCheck,
  IconDotsVertical,
  IconReceipt,
  IconCreditCard,
  IconBuildingBank,
  IconPlus,
  IconDownload,
} from "@tabler/icons-react";

// ===== MOCK DATA =====

type PaymentStatus = "completed" | "pending" | "failed" | "refunded";
type PaymentType = "nakit" | "havale" | "kart";

interface Payment {
  id: number;
  student: string;
  initials: string;
  color: string;
  subject: string;
  date: string;
  amount: number;
  type: PaymentType;
  status: PaymentStatus;
  note?: string;
}

const payments: Payment[] = [
  { id: 1, student: "Elif Yıldırım", initials: "EY", color: "#4F46E5", subject: "Matematik", date: "10 May 2026", amount: 1400, type: "havale", status: "completed", note: "Mayıs paketi" },
  { id: 2, student: "Ahmet Demir", initials: "AD", color: "#059669", subject: "Geometri", date: "9 May 2026", amount: 700, type: "nakit", status: "completed" },
  { id: 3, student: "Selin Kaya", initials: "SK", color: "#D97706", subject: "Matematik", date: "8 May 2026", amount: 1600, type: "kart", status: "completed", note: "12 ders paketi" },
  { id: 4, student: "Mert Öztürk", initials: "MÖ", color: "#7C3AED", subject: "Fizik", date: "7 May 2026", amount: 700, type: "havale", status: "pending" },
  { id: 5, student: "Zeynep Arslan", initials: "ZA", color: "#DC2626", subject: "Matematik", date: "6 May 2026", amount: 600, type: "nakit", status: "completed" },
  { id: 6, student: "Can Yılmaz", initials: "CY", color: "#0891B2", subject: "Geometri", date: "5 May 2026", amount: 350, type: "kart", status: "failed", note: "Kart reddedildi" },
  { id: 7, student: "Buse Şahin", initials: "BŞ", color: "#BE185D", subject: "Matematik", date: "4 May 2026", amount: 1600, type: "havale", status: "completed", note: "Nisan iadesi" },
  { id: 8, student: "Deniz Korkmaz", initials: "DK", color: "#9333EA", subject: "Fizik", date: "3 May 2026", amount: 700, type: "nakit", status: "refunded", note: "2 ders iptal" },
];

const statusConfig: Record<PaymentStatus, { label: string; color: string; bg: string; icon: React.ElementType }> = {
  completed: { label: "Tamamlandı", color: "var(--success)", bg: "rgba(5, 150, 105, 0.1)", icon: IconCheck },
  pending:   { label: "Bekliyor",    color: "var(--warning)", bg: "rgba(217, 119, 6, 0.1)",  icon: IconClock },
  failed:    { label: "Başarısız",   color: "var(--danger)",  bg: "rgba(220, 38, 38, 0.1)",  icon: IconX },
  refunded:  { label: "İade",        color: "var(--ink-muted)", bg: "rgba(155, 161, 179, 0.1)", icon: IconArrowUpRight },
};

const typeConfig: Record<PaymentType, { label: string; icon: React.ElementType }> = {
  nakit:  { label: "Nakit",         icon: IconCurrencyLira },
  havale: { label: "Havale/EFT",    icon: IconBuildingBank },
  kart:   { label: "Kredi Kartı",   icon: IconCreditCard },
};

function IconX({ size = 12, ...props }: { size?: number; [key: string]: any }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M18 6 6 18M6 6l12 12"/>
    </svg>
  );
}

function PaymentRow({ payment, onSelect }: { payment: Payment; onSelect: () => void }) {
  const sc = statusConfig[payment.status];
  const tc = typeConfig[payment.type];
  return (
    <tr
      onClick={onSelect}
      style={{ cursor: "pointer", transition: "background 0.1s" }}
      onMouseEnter={(e) => e.currentTarget.style.background = "var(--accent-soft)"}
      onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
    >
      <td style={{ padding: "12px 16px" }}>
        <span style={{ fontSize: 13, color: "var(--ink)" }}>{payment.date}</span>
      </td>
      <td style={{ padding: "12px 16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: payment.color, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 11, fontWeight: 700, flexShrink: 0 }}>
            {payment.initials}
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "var(--ink)" }}>{payment.student}</div>
            <div style={{ fontSize: 11, color: "var(--ink-muted)" }}>{payment.subject}</div>
          </div>
        </div>
      </td>
      <td style={{ padding: "12px 16px" }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: "var(--ink)" }}>₺{payment.amount.toLocaleString("tr-TR")}</span>
      </td>
      <td style={{ padding: "12px 16px" }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12, color: "var(--ink-muted)" }}>
          <tc.icon size={13} />
          {tc.label}
        </span>
      </td>
      <td style={{ padding: "12px 16px" }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "3px 9px", borderRadius: 99, fontSize: 11, fontWeight: 600, background: sc.bg, color: sc.color }}>
          <sc.icon size={11} />
          {sc.label}
        </span>
      </td>
      <td style={{ padding: "12px 16px", textAlign: "right" }}>
        <button onClick={(e) => e.stopPropagation()} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--ink-faint)", padding: 4, borderRadius: 6 }}>
          <IconDotsVertical size={15} />
        </button>
      </td>
    </tr>
  );
}

export default function OdemelerPage() {
  const [tab, setTab] = useState<"all" | PaymentStatus>("all");

  const tabs: { key: typeof tab; label: string; count: number }[] = [
    { key: "all",       label: "Tümü",        count: payments.length },
    { key: "completed", label: "Tamamlandı",  count: payments.filter(p => p.status === "completed").length },
    { key: "pending",   label: "Bekliyor",    count: payments.filter(p => p.status === "pending").length },
    { key: "failed",    label: "Başarısız",   count: payments.filter(p => p.status === "failed").length },
    { key: "refunded",  label: "İade",        count: payments.filter(p => p.status === "refunded").length },
  ];

  const filtered = tab === "all" ? payments : payments.filter(p => p.status === tab);

  const totalIncome = payments.filter(p => p.status === "completed").reduce((s, p) => s + p.amount, 0);
  const pendingIncome = payments.filter(p => p.status === "pending").reduce((s, p) => s + p.amount, 0);
  const thisMonth = payments.filter(p => p.status === "completed" && p.date.includes("May")).reduce((s, p) => s + p.amount, 0);

  const stats = [
    { label: "Toplam Tahsilat", value: `₺${totalIncome.toLocaleString("tr-TR")}`, sub: `${payments.filter(p => p.status === "completed").length} ödeme`, icon: IconCurrencyLira, accent: "var(--success)" },
    { label: "Bu Ay",          value: `₺${thisMonth.toLocaleString("tr-TR")}`,    sub: "Mayıs 2026",          icon: IconReceipt,        accent: "var(--accent)" },
    { label: "Bekleyen",       value: `₺${pendingIncome.toLocaleString("tr-TR")}`,  sub: `${payments.filter(p => p.status === "pending").length} ödeme bekliyor`, icon: IconClock,            accent: "var(--warning)" },
    { label: "Başarısız",      value: `${payments.filter(p => p.status === "failed").length}`,              sub: "₺" + payments.filter(p => p.status === "failed").reduce((s, p) => s + p.amount, 0).toLocaleString("tr-TR") + " kayıp", icon: IconX, accent: "var(--danger)" },
  ];

  return (
    <div>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: "var(--ink)", letterSpacing: "-0.02em" }}>Ödemeler</h2>
          <p style={{ fontSize: 13, color: "var(--ink-muted)", marginTop: 2 }}>8 ödeme, ₺{totalIncome.toLocaleString("tr-TR")} tahsilat</p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button style={{ display: "flex", alignItems: "center", gap: 6, background: "var(--surface)", color: "var(--ink)", border: "1px solid var(--border)", borderRadius: 8, padding: "8px 14px", fontSize: 13, fontWeight: 500, cursor: "pointer" }}>
            <IconDownload size={15} />
            Rapor indir
          </button>
          <button style={{ display: "flex", alignItems: "center", gap: 6, background: "var(--accent)", color: "#fff", border: "none", borderRadius: 8, padding: "8px 16px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
            <IconPlus size={15} strokeWidth={2.5} />
            Yeni ödeme
          </button>
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 20 }}>
        {stats.map((s) => (
          <div key={s.label} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: "16px 20px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
              <span style={{ fontSize: 12, fontWeight: 500, color: "var(--ink-muted)" }}>{s.label}</span>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: s.accent + "18", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <s.icon size={16} color={s.accent} />
              </div>
            </div>
            <div style={{ fontSize: 22, fontWeight: 800, color: "var(--ink)", letterSpacing: "-0.02em" }}>{s.value}</div>
            <div style={{ fontSize: 11, color: "var(--ink-faint)", marginTop: 4 }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Status filter tabs */}
      <div style={{ display: "flex", gap: 4, background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 10, padding: 4, width: "fit-content", marginBottom: 16 }}>
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "6px 14px",
              borderRadius: 7,
              fontSize: 13,
              fontWeight: tab === t.key ? 600 : 500,
              border: "none",
              cursor: "pointer",
              background: tab === t.key ? "var(--accent)" : "transparent",
              color: tab === t.key ? "#fff" : "var(--ink-muted)",
              transition: "all 0.15s",
            }}
          >
            {t.label}
            <span style={{
              background: tab === t.key ? "rgba(255,255,255,0.2)" : "var(--border)",
              color: tab === t.key ? "#fff" : "var(--ink-faint)",
              borderRadius: 99,
              padding: "0 6px",
              fontSize: 11,
              fontWeight: 700,
            }}>
              {t.count}
            </span>
          </button>
        ))}
      </div>

      {/* Payment table */}
      <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "var(--bg)" }}>
              {["Tarih", "Öğrenci", "Tutar", "Yöntem", "Durum", ""].map((h) => (
                <th key={h} style={{ padding: "10px 16px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "var(--ink-faint)", textTransform: "uppercase", letterSpacing: "0.05em", borderBottom: "1px solid var(--border)" }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ padding: "48px 16px", textAlign: "center" }}>
                  <div style={{ color: "var(--ink-faint)", fontSize: 14 }}>Bu filtreye uygun ödeme bulunamadı.</div>
                </td>
              </tr>
            ) : (
              filtered.map((p) => <PaymentRow key={p.id} payment={p} onSelect={() => {}} />)
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}