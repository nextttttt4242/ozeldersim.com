"use client";

import { useState } from "react";
import {
  IconSearch,
  IconPlus,
  IconDotsVertical,
  IconStar,
  IconCurrencyLira,
  IconX,
  IconSend,
  IconCalendarTime,
  IconPhone,
  IconMail,
} from "@tabler/icons-react";

// ===== MOCK DATA =====

const students = [
  { id: 1, name: "Elif Yıldırım", initials: "EY", subject: "Matematik", grade: "11. sınıf", phone: "+90 533 123 45 67", email: "elif.yildirim@mail.com", sessions: 14, next: "Yarın 09:00", rate: 350, color: "#4F46E5", status: "active", last: "2 gün önce" },
  { id: 2, name: "Ahmet Demir", initials: "AD", subject: "Geometri", grade: "10. sınıf", phone: "+90 535 234 56 78", email: "ahmet.demir@mail.com", sessions: 8, next: "Perşembe 11:00", rate: 350, color: "#059669", status: "active", last: "1 gün önce" },
  { id: 3, name: "Selin Kaya", initials: "SK", subject: "Matematik", grade: "12. sınıf", phone: "+90 537 345 67 89", email: "selin.kaya@mail.com", sessions: 22, next: "Yarın 14:00", rate: 400, color: "#D97706", status: "active", last: "Bugün" },
  { id: 4, name: "Mert Öztürk", initials: "MÖ", subject: "Fizik", grade: "11. sınıf", phone: "+90 536 456 78 90", email: "mert.ozturk@mail.com", sessions: 6, next: "Cuma 16:30", rate: 350, color: "#7C3AED", status: "active", last: "3 gün önce" },
  { id: 5, name: "Zeynep Arslan", initials: "ZA", subject: "Matematik", grade: "9. sınıf", phone: "+90 538 567 89 01", email: "zeynep.arslan@mail.com", sessions: 18, next: "Salı 10:00", rate: 300, color: "#DC2626", status: "active", last: "5 gün önce" },
  { id: 6, name: "Can Yılmaz", initials: "CY", subject: "Geometri", grade: "10. sınıf", phone: "+90 539 678 90 12", email: "can.yilmaz@mail.com", sessions: 5, next: "—", rate: 350, color: "#0891B2", status: "paused", last: "2 hafta önce" },
  { id: 7, name: "Buse Şahin", initials: "BŞ", subject: "Matematik", grade: "12. sınıf", phone: "+90 541 789 01 23", email: "buse.sahin@mail.com", sessions: 31, next: "Çarşamba 15:00", rate: 400, color: "#BE185D", status: "active", last: "1 hafta önce" },
  { id: 8, name: "Deniz Korkmaz", initials: "DK", subject: "Fizik", grade: "11. sınıf", phone: "+90 542 890 12 34", email: "deniz.korkmaz@mail.com", sessions: 3, next: "—", rate: 350, color: "#9333EA", status: "new", last: "1 gün önce" },
];

const subjects = ["Tümü", "Matematik", "Geometri", "Fizik"];
const grades = ["Tümü", "9. sınıf", "10. sınıf", "11. sınıf", "12. sınıf"];
const statuses = ["Tümü", "Aktif", "Duraklatıldı", "Yeni"];

// ===== COMPONENTS =====

function Badge({ children, color }: { children: React.ReactNode; color: string }) {
  return (
    <span style={{
      display: "inline-flex",
      alignItems: "center",
      padding: "2px 8px",
      borderRadius: 99,
      fontSize: 11,
      fontWeight: 600,
      background: color + "18",
      color: color,
    }}>
      {children}
    </span>
  );
}

function StudentRow({ student, onSelect }: { student: typeof students[0]; onSelect: () => void }) {
  const statusColors: Record<string, string> = {
    active: "var(--success)",
    paused: "var(--warning)",
    new: "var(--accent)",
  };
  return (
    <tr
      onClick={onSelect}
      style={{ cursor: "pointer", transition: "background 0.1s" }}
      onMouseEnter={(e) => e.currentTarget.style.background = "var(--accent-soft)"}
      onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
    >
      <td style={{ padding: "12px 16px", display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{
          width: 34,
          height: 34,
          borderRadius: "50%",
          background: student.color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          fontSize: 11,
          fontWeight: 700,
          flexShrink: 0,
        }}>
          {student.initials}
        </div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 600, color: "var(--ink)" }}>{student.name}</div>
          <div style={{ fontSize: 11, color: "var(--ink-muted)" }}>{student.email}</div>
        </div>
      </td>
      <td style={{ padding: "12px 16px" }}>
        <span style={{ fontSize: 13, color: "var(--ink)" }}>{student.subject}</span>
      </td>
      <td style={{ padding: "12px 16px" }}>
        <span style={{ fontSize: 13, color: "var(--ink-muted)" }}>{student.grade}</span>
      </td>
      <td style={{ padding: "12px 16px" }}>
        <span style={{ fontSize: 13, color: "var(--ink-muted)" }}>{student.sessions} ders</span>
      </td>
      <td style={{ padding: "12px 16px" }}>
        <span style={{ fontSize: 12, fontWeight: 500, color: student.next === "—" ? "var(--ink-faint)" : "var(--ink)" }}>
          {student.next}
        </span>
      </td>
      <td style={{ padding: "12px 16px" }}>
        <Badge color={statusColors[student.status]}>{student.status === "active" ? "Aktif" : student.status === "paused" ? "Duraklatıldı" : "Yeni"}</Badge>
      </td>
      <td style={{ padding: "12px 16px", textAlign: "right" }}>
        <button
          onClick={(e) => { e.stopPropagation(); }}
          style={{ background: "none", border: "none", cursor: "pointer", color: "var(--ink-faint)", padding: 4, borderRadius: 6 }}
        >
          <IconDotsVertical size={15} />
        </button>
      </td>
    </tr>
  );
}

function StudentModal({ student, onClose }: { student: typeof students[0]; onClose: () => void }) {
  return (
    <div
      onClick={onClose}
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.35)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 24, backdropFilter: "blur(4px)" }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-fade-in"
        style={{ background: "var(--surface)", borderRadius: 16, padding: 0, width: "100%", maxWidth: 480, overflow: "hidden", border: "1px solid var(--border)", boxShadow: "0 20px 60px rgba(0,0,0,0.12)" }}
      >
        {/* Header */}
        <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border-subtle)", display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 48, height: 48, borderRadius: "50%", background: student.color, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 16, fontWeight: 700 }}>
            {student.initials}
          </div>
          <div style={{ flex: 1 }}>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: "var(--ink)" }}>{student.name}</h2>
            <p style={{ fontSize: 13, color: "var(--ink-muted)", marginTop: 2 }}>{student.subject} · {student.grade}</p>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--ink-faint)", padding: 4 }}>
            <IconX size={18} />
          </button>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", borderBottom: "1px solid var(--border-subtle)" }}>
          {[
            { label: "Toplam Ders", value: student.sessions, icon: IconCalendarTime },
            { label: "Paket Ücreti", value: `₺${student.rate}/saat`, icon: IconCurrencyLira },
            { label: "Son Ders", value: student.last, icon: IconCalendarTime },
          ].map((s) => (
            <div key={s.label} style={{ padding: "16px", textAlign: "center", borderRight: "1px solid var(--border-subtle)" }}>
              <s.icon size={16} color="var(--ink-faint)" style={{ marginBottom: 4 }} />
              <div style={{ fontSize: 15, fontWeight: 700, color: "var(--ink)" }}>{s.value}</div>
              <div style={{ fontSize: 11, color: "var(--ink-muted)", marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Contact */}
        <div style={{ padding: "16px 24px" }}>
          <h4 style={{ fontSize: 12, fontWeight: 600, color: "var(--ink-muted)", marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.05em" }}>İletişim</h4>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <a href={`tel:${student.phone}`} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13, color: "var(--ink)", textDecoration: "none", padding: "8px 12px", borderRadius: 8, background: "var(--bg)" }}>
              <IconPhone size={15} color="var(--accent)" />
              {student.phone}
            </a>
            <a href={`mailto:${student.email}`} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13, color: "var(--ink)", textDecoration: "none", padding: "8px 12px", borderRadius: 8, background: "var(--bg)" }}>
              <IconMail size={15} color="var(--accent)" />
              {student.email}
            </a>
          </div>
        </div>

        {/* Actions */}
        <div style={{ padding: "16px 24px", borderTop: "1px solid var(--border-subtle)", display: "flex", gap: 10 }}>
          <button style={{ flex: 1, height: 36, background: "var(--accent)", color: "#fff", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
            Ders planla
          </button>
          <button style={{ flex: 1, height: 36, background: "var(--bg)", color: "var(--ink)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: "pointer" }}>
            Mesaj gönder
          </button>
        </div>
      </div>
    </div>
  );
}

// ===== PAGE =====

export default function StudentsPage() {
  const [search, setSearch] = useState("");
  const [subject, setSubject] = useState("Tümü");
  const [grade, setGrade] = useState("Tümü");
  const [status, setStatus] = useState("Tümü");
  const [selected, setSelected] = useState<typeof students[0] | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  const filtered = students
    .filter((s) => {
      if (search && !s.name.toLowerCase().includes(search.toLowerCase())) return false;
      if (subject !== "Tümü" && s.subject !== subject) return false;
      if (grade !== "Tümü" && s.grade !== grade) return false;
      return true;
    })
    .sort((a, b) => sortDir === "desc" ? b.sessions - a.sessions : a.sessions - b.sessions);

  return (
    <div>
      {/* Header row */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: "var(--ink)", letterSpacing: "-0.02em" }}>Öğrenci Listesi</h2>
            <p style={{ fontSize: 13, color: "var(--ink-muted)", marginTop: 2 }}>{students.length} öğrenci, 24 aktif</p>
          </div>
          <button style={{ display: "flex", alignItems: "center", gap: 6, background: "var(--accent)", color: "#fff", border: "none", borderRadius: 8, padding: "8px 16px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
            <IconPlus size={15} strokeWidth={2.5} />
            Yeni öğrenci
          </button>
        </div>

        {/* Filters */}
        <div style={{ display: "flex", gap: 12, marginBottom: 16, flexWrap: "wrap" }}>
          <div style={{ position: "relative", flex: 1, minWidth: 200 }}>
            <IconSearch size={14} color="var(--ink-faint)" style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)" }} />
            <input
              type="text"
              placeholder="Öğrenci ara..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                width: "100%",
                height: 36,
                paddingLeft: 32,
                paddingRight: 12,
                fontSize: 13,
                border: "1px solid var(--border)",
                borderRadius: 8,
                background: "var(--surface)",
                color: "var(--ink)",
                outline: "none",
                fontFamily: "var(--font-body)",
              }}
            />
          </div>
          {[
            { val: subject, set: setSubject, opts: subjects },
            { val: grade, set: setGrade, opts: grades },
            { val: status, set: setStatus, opts: statuses },
          ].map(({ val, set, opts }, i) => (
            <select
              key={i}
              value={val}
              onChange={(e) => set(e.target.value)}
              style={{
                height: 36,
                padding: "0 32px 0 12px",
                fontSize: 13,
                border: "1px solid var(--border)",
                borderRadius: 8,
                background: "var(--surface)",
                color: "var(--ink)",
                outline: "none",
                fontFamily: "var(--font-body)",
                cursor: "pointer",
                appearance: "none",
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%239BA1B3' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
                backgroundRepeat: "no-repeat",
                backgroundPosition: "right 10px center",
              }}
            >
              {opts.map((o) => <option key={o}>{o}</option>)}
            </select>
          ))}
        </div>

        {/* Table */}
        <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "var(--bg)" }}>
                {["Öğrenci", "Ders", "Sınıf", "Ders sayısı", "Son ders", "Durum", ""].map((h) => (
                  <th key={h} style={{ padding: "10px 16px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "var(--ink-faint)", textTransform: "uppercase", letterSpacing: "0.05em", borderBottom: "1px solid var(--border)" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => (
                <StudentRow key={s.id} student={s} onSelect={() => setSelected(s)} />
              ))}
            </tbody>
          </table>
        </div>

      {selected && <StudentModal student={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}