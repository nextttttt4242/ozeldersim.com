"use client";

import Topbar from "@/components/dashboard/Topbar";
import { useState } from "react";
import {
  IconPlus,
  IconCalendarTime,
  IconCheck,
  IconX,
  IconClock,
  IconUser,
  IconCurrencyLira,
  IconDotsVertical,
  IconRefresh,
  IconVideo,
} from "@tabler/icons-react";

const lessons = [
  { id: 1, student: "Elif Yıldırım", initials: "EY", subject: "Matematik", color: "#4F46E5", date: "Bugün", day: "Pazartesi", time: "09:00 – 10:00", duration: 60, rate: 350, status: "completed", note: "Türev konusu işlendi, ödev verildi." },
  { id: 2, student: "Ahmet Demir", initials: "AD", subject: "Geometri", color: "#059669", date: "Bugün", day: "Pazartesi", time: "11:00 – 12:00", duration: 60, rate: 350, status: "completed", note: "Üçgen eşitsizliği tamamlandı." },
  { id: 3, student: "Selin Kaya", initials: "SK", subject: "Matematik", color: "#D97706", date: "Bugün", day: "Pazartesi", time: "14:00 – 15:30", duration: 90, rate: 400, status: "in-progress", note: "İntegral konusuna başlandı." },
  { id: 4, student: "Mert Öztürk", initials: "MÖ", subject: "Fizik", color: "#7C3AED", date: "Yarın", day: "Salı", time: "16:30 – 17:30", duration: 60, rate: 350, status: "upcoming", note: "" },
  { id: 5, student: "Zeynep Arslan", initials: "ZA", subject: "Matematik", color: "#DC2626", date: "Yarın", day: "Salı", time: "10:00 – 11:00", duration: 60, rate: 300, status: "upcoming", note: "" },
  { id: 6, student: "Buse Şahin", initials: "BŞ", subject: "Matematik", color: "#BE185D", date: "14 May", day: "Çarşamba", time: "15:00 – 16:30", duration: 90, rate: 400, status: "upcoming", note: "" },
  { id: 7, student: "Can Yılmaz", initials: "CY", subject: "Geometri", color: "#0891B2", date: "10 May", day: "Cumartesi", time: "11:00 – 12:00", duration: 60, rate: 350, status: "cancelled", note: "Öğrenci iptal etti" },
  { id: 8, student: "Deniz Korkmaz", initials: "DK", subject: "Fizik", color: "#9333EA", date: "8 May", day: "Perşembe", time: "14:00 – 15:00", duration: 60, rate: 350, status: "completed", note: "Newton kanunları tekrar." },
];

const statusConfig: Record<string, { label: string; color: string; bg: string; icon: any }> = {
  completed: { label: "Tamamlandı", color: "var(--success)", bg: "var(--success-soft)", icon: IconCheck },
  "in-progress": { label: "Devam ediyor", color: "var(--accent)", bg: "var(--accent-soft)", icon: IconRefresh },
  upcoming: { label: "Planlandı", color: "#4F46E5", bg: "#EEF2FF", icon: IconClock },
  cancelled: { label: "İptal edildi", color: "var(--danger)", bg: "var(--danger-soft)", icon: IconX },
};

function LessonRow({ lesson, onSelect }: { lesson: typeof lessons[0]; onSelect: () => void }) {
  const cfg = statusConfig[lesson.status];
  return (
    <tr
      onClick={onSelect}
      style={{ cursor: "pointer", transition: "background 0.1s" }}
      onMouseEnter={(e) => e.currentTarget.style.background = "var(--accent-soft)"}
      onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
    >
      <td style={{ padding: "12px 16px" }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: lesson.date === "Bugün" ? "var(--accent)" : lesson.date === "Yarın" ? "var(--warning)" : "var(--ink-muted)" }}>
          {lesson.date}
        </div>
        <div style={{ fontSize: 11, color: "var(--ink-faint)" }}>{lesson.day}</div>
      </td>
      <td style={{ padding: "12px 16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: lesson.color, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 11, fontWeight: 700, flexShrink: 0 }}>
            {lesson.initials}
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "var(--ink)" }}>{lesson.student}</div>
            <div style={{ fontSize: 11, color: "var(--ink-muted)" }}>{lesson.subject}</div>
          </div>
        </div>
      </td>
      <td style={{ padding: "12px 16px" }}>
        <span style={{ fontSize: 13, color: "var(--ink)" }}>{lesson.time}</span>
      </td>
      <td style={{ padding: "12px 16px" }}>
        <span style={{ fontSize: 12, color: "var(--ink-muted)" }}>{lesson.duration} dk</span>
      </td>
      <td style={{ padding: "12px 16px" }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: "var(--ink)" }}>₺{lesson.rate}</span>
      </td>
      <td style={{ padding: "12px 16px" }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "3px 9px", borderRadius: 99, fontSize: 11, fontWeight: 600, background: cfg.bg, color: cfg.color }}>
          <cfg.icon size={11} />
          {cfg.label}
        </span>
      </td>
      <td style={{ padding: "12px 16px", textAlign: "right" }}>
        <button onClick={(e) => e.stopPropagation()} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--ink-faint)", padding: 4 }}>
          <IconDotsVertical size={15} />
        </button>
      </td>
    </tr>
  );
}

export default function LessonsPage() {
  const [tab, setTab] = useState<"all" | "upcoming" | "completed">("all");
  const [selected, setSelected] = useState<typeof lessons[0] | null>(null);

  const tabs = [
    { key: "all" as const, label: "Tümü", count: lessons.length },
    { key: "upcoming" as const, label: "Planlandı", count: lessons.filter(l => l.status === "upcoming").length },
    { key: "completed" as const, label: "Tamamlandı", count: lessons.filter(l => l.status === "completed").length },
  ];

  const filtered = tab === "all" ? lessons : lessons.filter((l) => l.status === tab);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: "var(--ink)", letterSpacing: "-0.02em" }}>Ders Takvimi</h2>
            <p style={{ fontSize: 13, color: "var(--ink-muted)", marginTop: 2 }}>Bu hafta 12 ders, ₺4.200 beklenen gelir</p>
          </div>
          <button style={{ display: "flex", alignItems: "center", gap: 6, background: "var(--accent)", color: "#fff", border: "none", borderRadius: 8, padding: "8px 16px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
            <IconPlus size={15} strokeWidth={2.5} />
            Yeni ders planla
          </button>
        </div>

        {/* Tabs */}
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

        {/* Weekly overview */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 8, marginBottom: 16 }}>
          {[
            { day: "Pzt", lessons: 4, active: true },
            { day: "Sal", lessons: 2, active: true },
            { day: "Çar", lessons: 1, active: false },
            { day: "Per", lessons: 0, active: false },
            { day: "Cum", lessons: 3, active: false },
            { day: "Cmt", lessons: 2, active: false },
            { day: "Paz", lessons: 0, active: false },
          ].map((d) => (
            <div key={d.day} style={{ background: d.active ? "var(--accent-soft)" : "var(--surface)", border: `1px solid ${d.active ? "var(--accent)" : "var(--border)"}`, borderRadius: 10, padding: "12px 10px", textAlign: "center" }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: d.active ? "var(--accent-text)" : "var(--ink-muted)", marginBottom: 6 }}>{d.day}</div>
              <div style={{ fontSize: 20, fontWeight: 800, color: d.active ? "var(--accent)" : "var(--ink)" }}>{d.lessons}</div>
              <div style={{ fontSize: 10, color: "var(--ink-faint)", marginTop: 2 }}>ders</div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "var(--bg)" }}>
                {["Tarih", "Öğrenci", "Saat", "Süre", "Ücret", "Durum", ""].map((h) => (
                  <th key={h} style={{ padding: "10px 16px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "var(--ink-faint)", textTransform: "uppercase", letterSpacing: "0.05em", borderBottom: "1px solid var(--border)" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((l) => (
                <LessonRow key={l.id} lesson={l} onSelect={() => setSelected(l)} />
              ))}
            </tbody>
          </table>
        </div>
    </div>
  );
}