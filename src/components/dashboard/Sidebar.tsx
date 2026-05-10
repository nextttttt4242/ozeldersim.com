"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  IconLayoutDashboard,
  IconUsers,
  IconCalendarTime,
  IconReceipt2,
  IconMessageCircle,
  IconSettings,
  IconLogout,
  IconChevronRight,
  IconSchool,
} from "@tabler/icons-react";

const navItems = [
  { href: "/students", label: "Öğrenciler", icon: IconUsers },
  { href: "/lessons", label: "Dersler", icon: IconCalendarTime },
  { href: "/payments", label: "Ödemeler", icon: IconReceipt2 },
  { href: "/messages", label: "Mesajlar", icon: IconMessageCircle },
  { href: "/settings", label: "Ayarlar", icon: IconSettings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      style={{
        width: "var(--sidebar-w)",
        height: "100vh",
        position: "fixed",
        top: 0,
        left: 0,
        background: "var(--surface)",
        borderRight: "1px solid var(--border)",
        display: "flex",
        flexDirection: "column",
        zIndex: 40,
      }}
    >
      {/* Logo */}
      <div
        style={{
          height: "var(--topbar-h)",
          display: "flex",
          alignItems: "center",
          padding: "0 20px",
          borderBottom: "1px solid var(--border-subtle)",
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
          <IconSchool size={18} color="#fff" strokeWidth={2} />
        </div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: "var(--ink)", letterSpacing: "-0.02em" }}>
            ÖzelDersim
          </div>
          <div style={{ fontSize: 11, color: "var(--ink-faint)", fontWeight: 500 }}>
            Öğretmen Paneli
          </div>
        </div>
      </div>

      {/* Nav Items */}
      <nav style={{ flex: 1, padding: "12px 10px", overflowY: "auto" }}>
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 12px",
            borderRadius: 8,
            fontSize: 13,
            fontWeight: 500,
            textDecoration: "none",
            transition: "all 0.15s",
            marginBottom: 2,
            background: pathname === "/" ? "var(--accent-soft)" : "transparent",
            color: pathname === "/" ? "var(--accent-text)" : "var(--ink-muted)",
          }}
        >
          <IconLayoutDashboard size={17} strokeWidth={1.75} />
          <span>Dashboard</span>
          {pathname === "/" && (
            <IconChevronRight size={14} style={{ marginLeft: "auto", opacity: 0.5 }} />
          )}
        </Link>

        <div style={{ marginTop: 20, marginBottom: 8 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: "var(--ink-faint)", letterSpacing: "0.06em", padding: "0 12px", textTransform: "uppercase", marginBottom: 6 }}>
            Menü
          </div>
          {navItems.map(({ href, label, icon: Icon }) => {
            const active = pathname === href || pathname.startsWith(href + "/");
            return (
              <Link
                key={href}
                href={href}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "8px 12px",
                  borderRadius: 8,
                  fontSize: 13,
                  fontWeight: active ? 600 : 500,
                  textDecoration: "none",
                  transition: "all 0.15s",
                  marginBottom: 2,
                  background: active ? "var(--accent-soft)" : "transparent",
                  color: active ? "var(--accent-text)" : "var(--ink-muted)",
                }}
              >
                <Icon size={17} strokeWidth={active ? 2 : 1.75} />
                <span>{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Bottom: Profile + Logout */}
      <div style={{ padding: "12px 10px", borderTop: "1px solid var(--border-subtle)" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 12px",
            borderRadius: 8,
            cursor: "pointer",
          }}
        >
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              background: "linear-gradient(135deg, var(--accent) 0%, #7C3AED 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontSize: 12,
              fontWeight: 700,
              flexShrink: 0,
            }}
          >
            AY
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "var(--ink)", overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>
              Ayşe Yılmaz
            </div>
            <div style={{ fontSize: 11, color: "var(--ink-faint)" }}>
              Matematik Öğretmeni
            </div>
          </div>
          <button
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "var(--ink-faint)",
              display: "flex",
              alignItems: "center",
              padding: 4,
              borderRadius: 6,
            }}
            title="Çıkış yap"
          >
            <IconLogout size={15} strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </aside>
  );
}