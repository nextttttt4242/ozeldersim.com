"use client";

import {
  IconUsers,
  IconCalendarTime,
  IconCurrencyLira,
  IconArrowUpRight,
  IconArrowDownRight,
  IconChevronRight,
  IconStar,
} from "@tabler/icons-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

// ===== DATA =====

const revenueData = [
  { month: "Oca", revenue: 18400, lessons: 62 },
  { month: "Şub", revenue: 22600, lessons: 74 },
  { month: "Mar", revenue: 19800, lessons: 68 },
  { month: "Nis", revenue: 25400, lessons: 82 },
  { month: "May", revenue: 27100, lessons: 88 },
  { month: "Haz", revenue: 23900, lessons: 79 },
  { month: "Tem", revenue: 31200, lessons: 98 },
];

const weeklyHours = [
  { day: "Pzt", hours: 6.5 },
  { day: "Sal", hours: 5.0 },
  { day: "Çar", hours: 7.0 },
  { day: "Per", hours: 4.5 },
  { day: "Cum", hours: 6.0 },
  { day: "Cmt", hours: 3.0 },
  { day: "Paz", hours: 1.5 },
];

const statusData = [
  { name: "Tamamlandı", value: 78, color: "#059669" },
  { name: "Planlandı", value: 15, color: "#4F46E5" },
  { name: "İptal", value: 7, color: "#DC2626" },
];

const upcomingLessons = [
  { student: "Elif Yıldırım", subject: "Matematik", time: "09:00", duration: 60, status: "confirmed" },
  { student: "Ahmet Demir", subject: "Geometri", time: "11:00", duration: 60, status: "confirmed" },
  { student: "Selin Kaya", subject: "Matematik", time: "14:00", duration: 90, status: "pending" },
  { student: "Mert Öztürk", subject: "Fizik", time: "16:30", duration: 60, status: "confirmed" },
];

const recentStudents = [
  { name: "Zeynep Arslan", subject: "Matematik", sessions: 12, last: "2 gün önce", rating: 4.9 },
  { name: "Can Yılmaz", subject: "Geometri", sessions: 8, last: "4 gün önce", rating: 5.0 },
  { name: "Buse Şahin", subject: "Matematik", sessions: 20, last: "1 hafta önce", rating: 4.8 },
];

const statCards = [
  {
    label: "Toplam Öğrenci",
    value: "24",
    delta: "+3",
    deltaDir: "up",
    icon: IconUsers,
    color: "#4F46E5",
    bg: "#EEF2FF",
  },
  {
    label: "Bu Ay Ders",
    value: "98",
    delta: "+12",
    deltaDir: "up",
    icon: IconCalendarTime,
    color: "#059669",
    bg: "#ECFDF5",
  },
  {
    label: "Bu Ay Gelir",
    value: "₺31.200",
    delta: "+18%",
    deltaDir: "up",
    icon: IconCurrencyLira,
    color: "#D97706",
    bg: "#FFFBEB",
  },
  {
    label: "Ortalama Puan",
    value: "4.9",
    delta: "+0.1",
    deltaDir: "up",
    icon: IconStar,
    color: "#7C3AED",
    bg: "#F5F3FF",
  },
];

// ===== CHART COMPONENTS =====

function CustomTooltip({ active, payload, label }: any) {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 8, padding: "10px 14px", fontSize: 12, boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }}>
        <p style={{ fontWeight: 600, color: "var(--ink)", marginBottom: 4 }}>{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color, fontWeight: 500 }}>
            {p.name === "revenue" ? "Gelir: " : "Ders: "}{p.name === "revenue" ? "₺" : ""}{p.value.toLocaleString("tr-TR")}
          </p>
        ))}
      </div>
    );
  }
  return null;
}

function MiniPieTooltip({ active, payload }: any) {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 8, padding: "8px 12px", fontSize: 12 }}>
        <p style={{ fontWeight: 600, color: "var(--ink)" }}>{payload[0].name}</p>
        <p style={{ color: "var(--ink-muted)", marginTop: 2 }}>%{payload[0].value}</p>
      </div>
    );
  }
  return null;
}

function StatCard({ label, value, delta, deltaDir, icon: Icon, color, bg }: {
  label: string; value: string; delta: string; deltaDir: string;
  icon: any; color: string; bg: string;
}) {
  return (
    <div className="animate-fade-in" style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: "20px", display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={{ width: 36, height: 36, borderRadius: 8, background: bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon size={18} color={color} strokeWidth={1.75} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, fontWeight: 600, color: deltaDir === "up" ? "var(--success)" : "var(--danger)" }}>
          {deltaDir === "up" ? <IconArrowUpRight size={13} /> : <IconArrowDownRight size={13} />}
          {delta}
        </div>
      </div>
      <div>
        <div style={{ fontSize: 26, fontWeight: 800, color: "var(--ink)", letterSpacing: "-0.03em", lineHeight: 1 }}>{value}</div>
        <div style={{ fontSize: 12, color: "var(--ink-muted)", marginTop: 4, fontWeight: 500 }}>{label}</div>
      </div>
    </div>
  );
}

function SectionCard({ title, action, children }: { title: string; action?: string; children: React.ReactNode }) {
  return (
    <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden" }}>
      <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border-subtle)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3 style={{ fontSize: 13, fontWeight: 600, color: "var(--ink)" }}>{title}</h3>
        {action && (
          <a href="#" style={{ fontSize: 12, color: "var(--accent)", fontWeight: 500, textDecoration: "none", display: "flex", alignItems: "center", gap: 2 }}>
            {action} <IconChevronRight size={13} />
          </a>
        )}
      </div>
      {children}
    </div>
  );
}

// ===== MAIN PAGE =====

export default function DashboardHome() {
  return (
    <div>
      {/* Welcome */}
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: "var(--ink)", letterSpacing: "-0.02em" }}>
          Günaydın, Ahmet 👋
        </h2>
        <p style={{ fontSize: 14, color: "var(--ink-muted)", marginTop: 4 }}>
          Bugün 4 dersiniz ve 3 ödeme bekliyor.
        </p>
      </div>

      {/* Stat Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        {statCards.map((s) => <StatCard key={s.label} {...s} />)}
      </div>

      {/* Charts row */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16, marginBottom: 16 }}>
        {/* Revenue chart */}
        <SectionCard title="Gelir Trendi" action="Detaylı rapor">
          <div style={{ padding: "16px 16px 8px" }}>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={revenueData} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#4F46E5" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "var(--ink-faint)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "var(--ink-faint)" }} axisLine={false} tickLine={false} tickFormatter={(v) => `₺${(v / 1000).toFixed(0)}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="revenue" name="revenue" stroke="#4F46E5" strokeWidth={2} fill="url(#revGrad)" dot={false} activeDot={{ r: 4, fill: "#4F46E5", stroke: "#fff", strokeWidth: 2 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        {/* Status pie */}
        <SectionCard title="Ders Durumu" action="Tümü">
          <div style={{ padding: "16px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
              <ResponsiveContainer width={100} height={100}>
                <PieChart>
                  <Pie data={statusData} cx="50%" cy="50%" innerRadius={30} outerRadius={45} paddingAngle={4} dataKey="value">
                    {statusData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<MiniPieTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ flex: 1 }}>
                {statusData.map((d) => (
                  <div key={d.name} style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
                    <div style={{ width: 8, height: 8, borderRadius: 2, background: d.color }} />
                    <span style={{ fontSize: 12, color: "var(--ink-muted)", flex: 1 }}>{d.name}</span>
                    <span style={{ fontSize: 12, fontWeight: 600, color: "var(--ink)" }}>%{d.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SectionCard>
      </div>

      {/* Bottom row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
        {/* Weekly hours */}
        <SectionCard title="Haftalık Ders Saatleri" action="Takvim">
          <div style={{ padding: "16px" }}>
            <ResponsiveContainer width="100%" height={140}>
              <BarChart data={weeklyHours} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: "var(--ink-faint)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "var(--ink-faint)" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}h`} />
                <Tooltip contentStyle={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} formatter={(v: any) => [`${v}h`, "Saat"]} />
                <Bar dataKey="hours" fill="#4F46E5" radius={[4, 4, 0, 0]} opacity={0.85} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        {/* Upcoming lessons */}
        <SectionCard title="Yaklaşan Dersler" action="Tümü">
          <div style={{ display: "flex", flexDirection: "column" }}>
            {upcomingLessons.map((l, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 20px", borderBottom: i < upcomingLessons.length - 1 ? "1px solid var(--border-subtle)" : "none" }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "var(--ink)" }}>{l.student}</div>
                  <div style={{ fontSize: 11, color: "var(--ink-muted)", marginTop: 1 }}>{l.subject}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: "var(--ink)" }}>{l.time}</div>
                  <div style={{ fontSize: 11, color: "var(--ink-faint)" }}>{l.duration}dk</div>
                </div>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: l.status === "confirmed" ? "var(--success)" : "var(--warning)", flexShrink: 0 }} />
              </div>
            ))}
          </div>
        </SectionCard>

        {/* Recent students */}
        <SectionCard title="Son Öğrenciler" action="Öğrenciler">
          <div style={{ display: "flex", flexDirection: "column" }}>
            {recentStudents.map((s, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 20px", borderBottom: i < recentStudents.length - 1 ? "1px solid var(--border-subtle)" : "none" }}>
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: "var(--accent-soft)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "var(--accent)", flexShrink: 0 }}>
                  {s.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "var(--ink)" }}>{s.name}</div>
                  <div style={{ fontSize: 11, color: "var(--ink-muted)", marginTop: 1 }}>{s.subject} · {s.sessions} ders</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <IconStar size={11} fill="var(--warning)" color="var(--warning)" />
                  <span style={{ fontSize: 12, fontWeight: 600, color: "var(--ink)" }}>{s.rating}</span>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}