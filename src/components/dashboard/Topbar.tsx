"use client";

import { useState } from "react";
import {
  IconSearch,
  IconBell,
  IconPlus,
  IconChevronDown,
} from "@tabler/icons-react";

const quickActions = [
  { label: "Yeni öğrenci ekle", href: "/students?new=true" },
  { label: "Ders planla", href: "/lessons?new=true" },
  { label: "Fatura oluştur", href: "/payments?new=true" },
];

export default function Topbar({ title }: { title: string }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [actionOpen, setActionOpen] = useState(false);

  return (
    <header
      style={{
        height: "var(--topbar-h)",
        background: "var(--surface)",
        borderBottom: "1px solid var(--border)",
        display: "flex",
        alignItems: "center",
        padding: "0 24px",
        gap: 16,
        position: "sticky",
        top: 0,
        zIndex: 30,
      }}
    >
      {/* Page title */}
      <div style={{ flex: 1 }}>
        <h1 style={{ fontSize: 15, fontWeight: 600, color: "var(--ink)", letterSpacing: "-0.01em" }}>
          {title}
        </h1>
      </div>

      {/* Search */}
      <div style={{ position: "relative" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            background: "var(--bg)",
            border: "1px solid var(--border)",
            borderRadius: 8,
            padding: "6px 12px",
            width: 220,
            cursor: "pointer",
            transition: "all 0.15s",
          }}
        >
          <IconSearch size={14} color="var(--ink-faint)" strokeWidth={1.75} />
          <span style={{ fontSize: 13, color: "var(--ink-faint)" }}>Ara...</span>
          <span style={{ marginLeft: "auto", fontSize: 11, color: "var(--ink-faint)", background: "var(--border)", padding: "1px 5px", borderRadius: 4, fontFamily: "var(--font-mono)" }}>
            ⌘K
          </span>
        </div>
      </div>

      {/* Notifications */}
      <button
        style={{
          position: "relative",
          background: "var(--bg)",
          border: "1px solid var(--border)",
          borderRadius: 8,
          width: 36,
          height: 36,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          color: "var(--ink-muted)",
          transition: "all 0.15s",
        }}
      >
        <IconBell size={16} strokeWidth={1.75} />
        <span
          style={{
            position: "absolute",
            top: 6,
            right: 6,
            width: 7,
            height: 7,
            borderRadius: "50%",
            background: "var(--danger)",
            border: "1.5px solid var(--surface)",
          }}
        />
      </button>

      {/* Quick Action button */}
      <div style={{ position: "relative" }}>
        <button
          onClick={() => setActionOpen(!actionOpen)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            background: "var(--accent)",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            padding: "6px 14px",
            fontSize: 13,
            fontWeight: 600,
            cursor: "pointer",
            fontFamily: "var(--font-body)",
            transition: "background 0.15s",
          }}
        >
          <IconPlus size={15} strokeWidth={2.5} />
          Yeni
          <IconChevronDown size={13} strokeWidth={2} />
        </button>

        {actionOpen && (
          <div
            style={{
              position: "absolute",
              top: "calc(100% + 6px)",
              right: 0,
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: 10,
              padding: 6,
              minWidth: 180,
              boxShadow: "0 8px 24px rgba(0,0,0,0.08), 0 2px 8px rgba(0,0,0,0.04)",
              zIndex: 50,
              animation: "fade-in 0.15s ease",
            }}
          >
            {quickActions.map((a) => (
              <a
                key={a.label}
                href={a.href}
                style={{
                  display: "block",
                  padding: "8px 12px",
                  borderRadius: 6,
                  fontSize: 13,
                  fontWeight: 500,
                  color: "var(--ink)",
                  textDecoration: "none",
                  transition: "background 0.1s",
                  cursor: "pointer",
                }}
              >
                {a.label}
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Avatar */}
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
          cursor: "pointer",
          border: "2px solid var(--accent-soft)",
        }}
      >
        AY
      </div>
    </header>
  );
}