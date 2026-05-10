"use client";

import { useState } from "react";
import {
  IconBrandWhatsapp,
  IconEdit,
  IconPlus,
  IconX,
  IconSend,
  IconUser,
  IconCalendarTime,
  IconCurrencyLira,
  IconCheck,
  IconMail,
  IconTrash,
  IconEye,
} from "@tabler/icons-react";

type Template = {
  id: number;
  name: string;
  category: string;
  content: string;
  usageCount: number;
  lastUsed: string;
  placeholderCount: number;
};

const templates: Template[] = [
  {
    id: 1,
    name: "Ders Hatırlatması",
    category: "Hatırlatma",
    content:
      "Merhaba {{ogrenci_adi}}! 👋\n\nYarın saat {{saat}}'te {{konu}} dersimiz var. Hazırlığını yapmayı unutma! 📚\n\nGörüşmek üzere!",
    usageCount: 47,
    lastUsed: "2 saat önce",
    placeholderCount: 3,
  },
  {
    id: 2,
    name: "Ödeme Hatırlatması",
    category: "Finans",
    content:
      "Merhaba {{ogrenci_adi}}, 📋\n\nBu ay {{tutar}}₺ tutarındaki ders ücretinin son ödeme tarihi {{tarih}}. Lütfen banka havalesi veya mobil ödeme ile yapabilirsin.\n\nTeşekkürler!",
    usageCount: 23,
    lastUsed: "1 gün önce",
    placeholderCount: 3,
  },
  {
    id: 3,
    name: "İlk Tanışma",
    category: "Genel",
    content:
      "Merhaba! Ben {{ogretmen_adi}}, özel matematik öğretmeniyim. 📐\n\nDerslerimiz online via Zoom yapılıyor. Her derste detaylı notlar ve ödevler veriyorum.\n\nUygun saatlerinizi paylaşır mısınız?",
    usageCount: 89,
    lastUsed: "3 gün önce",
    placeholderCount: 1,
  },
  {
    id: 4,
    name: "Ders İptali",
    category: "Yönetim",
    content:
      "Merhaba {{ogrenci_adi}}, ⚠️\n\nYarın saat {{saat}}'te planladığımız dersi maalesef iptal etmem gerekiyor. Engelleyen bir durum oluştu.\n\nYerine alternatif bir zaman önerebilir misin?",
    usageCount: 12,
    lastUsed: "5 gün önce",
    placeholderCount: 2,
  },
];

const categoryColors: Record<string, { bg: string; color: string }> = {
  Hatırlatma: { bg: "#EEF2FF", color: "#4F46E5" },
  Finans: { bg: "#ECFDF5", color: "#059669" },
  Genel: { bg: "#FEF3C7", color: "#D97706" },
  Yönetim: { bg: "#FEF2F2", color: "#DC2626" },
};

function TemplateCard({
  template,
  onEdit,
  onPreview,
}: {
  template: Template;
  onEdit: () => void;
  onPreview: () => void;
}) {
  const cat = categoryColors[template.category] || { bg: "#F3F4F6", color: "#6B7280" };
  return (
    <div
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: 12,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        transition: "box-shadow 0.15s",
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.boxShadow =
          "0 4px 16px rgba(0,0,0,0.08)")
      }
      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
    >
      {/* Card header */}
      <div
        style={{
          padding: "14px 16px 10px",
          borderBottom: "1px solid var(--border)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <div>
          <div
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: "var(--ink)",
              marginBottom: 4,
            }}
          >
            {template.name}
          </div>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              padding: "2px 8px",
              borderRadius: 99,
              fontSize: 11,
              fontWeight: 600,
              background: cat.bg,
              color: cat.color,
            }}
          >
            {template.category}
          </span>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
            background: "#25D366",
            color: "#fff",
            borderRadius: 8,
            padding: "4px 10px",
            fontSize: 12,
            fontWeight: 600,
          }}
        >
          <IconBrandWhatsapp size={14} />
          WhatsApp
        </div>
      </div>

      <div
          style={{
            padding: "12px 16px",
            flex: 1,
          }}
        >
          <div
            style={{
              fontSize: 12,
              color: "var(--ink-muted)",
              lineHeight: 1.5,
              maxHeight: 72,
              overflow: "hidden",
              position: "relative",
            }}
          >
            {template.content.split(/(\{\{[^}]+\}\})/g).map((part, i) =>
              part.startsWith("{{") ? (
                <span
                  key={i}
                  style={{
                    background: "#FEF3C7",
                    color: "#92400E",
                    borderRadius: 3,
                    padding: "0 2px",
                    fontSize: 11,
                  }}
                >
                  {part}
                </span>
              ) : (
                <span key={i}>{part}</span>
              )
            )}
          </div>
        </div>

      {/* Stats row */}
      <div
        style={{
          padding: "8px 16px",
          display: "flex",
          gap: 16,
          borderTop: "1px solid var(--border)",
          background: "var(--bg)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <IconSend size={12} style={{ color: "var(--ink-faint)" }} />
          <span style={{ fontSize: 11, color: "var(--ink-muted)" }}>
            {template.usageCount} kez
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <IconCalendarTime size={12} style={{ color: "var(--ink-faint)" }} />
          <span style={{ fontSize: 11, color: "var(--ink-muted)" }}>
            {template.lastUsed}
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <IconUser size={12} style={{ color: "var(--ink-faint)" }} />
          <span style={{ fontSize: 11, color: "var(--ink-muted)" }}>
            {template.placeholderCount} alan
          </span>
        </div>
      </div>

      {/* Actions */}
      <div
        style={{
          padding: "10px 14px",
          display: "flex",
          gap: 8,
          borderTop: "1px solid var(--border)",
        }}
      >
        <button
          onClick={onPreview}
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 5,
            padding: "7px 12px",
            borderRadius: 8,
            fontSize: 12,
            fontWeight: 600,
            border: "1px solid var(--border)",
            background: "var(--surface)",
            color: "var(--ink-muted)",
            cursor: "pointer",
            transition: "all 0.1s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "var(--accent)";
            e.currentTarget.style.color = "var(--accent)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "var(--border)";
            e.currentTarget.style.color = "var(--ink-muted)";
          }}
        >
          <IconEye size={14} />
          Önizle
        </button>
        <button
          onClick={onEdit}
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 5,
            padding: "7px 12px",
            borderRadius: 8,
            fontSize: 12,
            fontWeight: 600,
            border: "none",
            background: "var(--accent)",
            color: "#fff",
            cursor: "pointer",
            transition: "opacity 0.1s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
        >
          <IconEdit size={14} />
          Düzenle
        </button>
        <a
          href={`https://wa.me/?text=${encodeURIComponent(template.content)}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "7px 10px",
            borderRadius: 8,
            border: "none",
            background: "#25D366",
            color: "#fff",
            cursor: "pointer",
            textDecoration: "none",
            transition: "opacity 0.1s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
        >
          <IconSend size={14} />
        </a>
      </div>
    </div>
  );
}

function EditModal({
  template,
  onClose,
  onSave,
}: {
  template: Template;
  onClose: () => void;
  onSave: (content: string) => void;
}) {
  const [content, setContent] = useState(template.content);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.4)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 50,
        backdropFilter: "blur(2px)",
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        style={{
          background: "var(--surface)",
          borderRadius: 16,
          width: "100%",
          maxWidth: 540,
          border: "1px solid var(--border)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
          overflow: "hidden",
        }}
      >
        {/* Modal header */}
        <div
          style={{
            padding: "18px 20px",
            borderBottom: "1px solid var(--border)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <div
              style={{
                fontSize: 16,
                fontWeight: 700,
                color: "var(--ink)",
              }}
            >
              Şablonu Düzenle
            </div>
            <div
              style={{
                fontSize: 12,
                color: "var(--ink-muted)",
                marginTop: 2,
              }}
            >
              {template.name}
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "var(--ink-muted)",
              padding: 4,
              borderRadius: 6,
              display: "flex",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "var(--accent-soft)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "none")
            }
          >
            <IconX size={18} />
          </button>
        </div>

        {/* Placeholder guide */}
        <div
          style={{
            padding: "12px 20px",
            background: "#FEF3C7",
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontSize: 12,
            color: "#92400E",
          }}
        >
          <IconMail size={14} />
          <span>
            <strong>İpucu:</strong> Değişkenler için{" "}
            <code
              style={{
                background: "rgba(255,255,255,0.6)",
                padding: "1px 5px",
                borderRadius: 4,
              }}
            >
              {"{{alan}}"}
            </code>{" "}
            formatını kullanın. Örnek:{" "}
            <code>{"{{ogrenci_adi}}"}</code>
          </span>
        </div>

        {/* Textarea */}
        <div style={{ padding: "16px 20px" }}>
          <label
            style={{
              display: "block",
              fontSize: 12,
              fontWeight: 600,
              color: "var(--ink-muted)",
              marginBottom: 8,
              textTransform: "uppercase",
              letterSpacing: "0.04em",
            }}
          >
            Mesaj İçeriği
          </label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={8}
            style={{
              width: "100%",
              resize: "vertical",
              border: "1px solid var(--border)",
              borderRadius: 10,
              padding: "12px 14px",
              fontSize: 13,
              color: "var(--ink)",
              background: "var(--bg)",
              fontFamily: "monospace",
              lineHeight: 1.6,
              outline: "none",
              boxSizing: "border-box",
            }}
            onFocus={(e) =>
              (e.target.style.borderColor = "var(--accent)")
            }
            onBlur={(e) =>
              (e.target.style.borderColor = "var(--border)")
            }
          />
          <div
            style={{
              fontSize: 11,
              color: "var(--ink-faint)",
              marginTop: 6,
              textAlign: "right",
            }}
          >
            {content.length} karakter
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            padding: "14px 20px",
            borderTop: "1px solid var(--border)",
            display: "flex",
            justifyContent: "flex-end",
            gap: 10,
            background: "var(--bg)",
          }}
        >
          <button
            onClick={onClose}
            style={{
              padding: "8px 18px",
              borderRadius: 8,
              fontSize: 13,
              fontWeight: 600,
              border: "1px solid var(--border)",
              background: "var(--surface)",
              color: "var(--ink-muted)",
              cursor: "pointer",
            }}
          >
            İptal
          </button>
          <button
            onClick={() => onSave(content)}
            style={{
              padding: "8px 18px",
              borderRadius: 8,
              fontSize: 13,
              fontWeight: 600,
              border: "none",
              background: "var(--accent)",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            Kaydet
          </button>
        </div>
      </div>
    </div>
  );
}

function PreviewModal({
  template,
  onClose,
}: {
  template: Template;
  onClose: () => void;
}) {
  const sampleFilled = template.content
    .replace(/\{\{ogrenci_adi\}\}/g, "Elif Yıldırım")
    .replace(/\{\{saat\}\}/g, "14:00")
    .replace(/\{\{konu\}\}/g, "Matematik")
    .replace(/\{\{tutar\}\}/g, "1.400")
    .replace(/\{\{tarih\}\}/g, "20 Mayıs")
    .replace(/\{\{ogretmen_adi\}\}/g, "Ahmet Kaya");

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.4)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 50,
        backdropFilter: "blur(2px)",
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        style={{
          background: "var(--surface)",
          borderRadius: 16,
          width: "100%",
          maxWidth: 460,
          border: "1px solid var(--border)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "18px 20px",
            borderBottom: "1px solid var(--border)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                background: "#25D366",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <IconBrandWhatsapp size={20} color="#fff" />
            </div>
            <div>
              <div
                style={{
                  fontSize: 15,
                  fontWeight: 700,
                  color: "var(--ink)",
                }}
              >
                Mesaj Önizleme
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: "var(--ink-muted)",
                }}
              >
                WhatsApp&apos;a gönderilecek hali
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "var(--ink-muted)",
              padding: 4,
              borderRadius: 6,
              display: "flex",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "var(--accent-soft)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "none")
            }
          >
            <IconX size={18} />
          </button>
        </div>

        {/* Phone mockup */}
        <div style={{ padding: "20px" }}>
          {/* Chat header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 14px",
              background: "#F0F2F5",
              borderRadius: "12px 12px 4px 4px",
              marginBottom: 2,
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                background: "#25D366",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                fontSize: 14,
                fontWeight: 700,
              }}
            >
              AK
            </div>
            <div>
              <div
                style={{ fontSize: 13, fontWeight: 600, color: "var(--ink)" }}
              >
                Ahmet Kaya
              </div>
              <div
                style={{ fontSize: 11, color: "var(--ink-muted)" }}
              >
                çevrimiçi
              </div>
            </div>
          </div>

          {/* Chat body */}
          <div
            style={{
              background: "#ECE5DD",
              borderRadius: "4px 12px 12px 12px",
              padding: "12px 14px",
              fontSize: 13,
              color: "#111",
              lineHeight: 1.5,
              whiteSpace: "pre-wrap",
            }}
          >
            {sampleFilled}
          </div>

          {/* Timestamp */}
          <div
            style={{
              textAlign: "right",
              fontSize: 10,
              color: "var(--ink-faint)",
              marginTop: 4,
              paddingRight: 4,
            }}
          >
            14:32 ✓✓
          </div>
        </div>

        {/* wa.me link */}
        <div
          style={{
            padding: "12px 20px",
            borderTop: "1px solid var(--border)",
            background: "var(--bg)",
          }}
        >
          <div
            style={{
              fontSize: 11,
              color: "var(--ink-muted)",
              marginBottom: 8,
            }}
          >
            wa.me bağlantısı:
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <code
              style={{
                flex: 1,
                fontSize: 11,
                color: "var(--accent)",
                background: "var(--accent-soft)",
                padding: "6px 10px",
                borderRadius: 7,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
                fontFamily: "monospace",
              }}
            >
              wa.me/?text=
              {encodeURIComponent(template.content).slice(0, 60)}...
            </code>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(template.content)}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                padding: "7px 14px",
                borderRadius: 8,
                border: "none",
                background: "#25D366",
                color: "#fff",
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer",
                textDecoration: "none",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              <IconBrandWhatsapp size={14} />
              Test Et
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MesajlarPage() {
  const [tab, setTab] = useState<"all" | "hatirlatma" | "finans">("all");
  const [templatesState, setTemplatesState] = useState(templates);
  const [editingTemplate, setEditingTemplate] = useState<Template | null>(null);
  const [previewTemplate, setPreviewTemplate] = useState<Template | null>(null);

  const tabs = [
    { key: "all" as const, label: "Tümü", count: templatesState.length },
    {
      key: "hatirlatma" as const,
      label: "Hatırlatma",
      count: templatesState.filter((t) => t.category === "Hatırlatma").length,
    },
    {
      key: "finans" as const,
      label: "Finans",
      count: templatesState.filter((t) => t.category === "Finans").length,
    },
  ];

  const filtered =
    tab === "all"
      ? templatesState
      : tab === "hatirlatma"
      ? templatesState.filter((t) => t.category === "Hatırlatma")
      : templatesState.filter((t) => t.category === "Finans");

  const handleSave = (content: string) => {
    if (!editingTemplate) return;
    setTemplatesState((prev) =>
      prev.map((t) => (t.id === editingTemplate.id ? { ...t, content } : t))
    );
    setEditingTemplate(null);
  };

  return (
    <div>
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: 20,
        }}
      >
        <div>
          <h2
            style={{
              fontSize: 18,
              fontWeight: 700,
              color: "var(--ink)",
              letterSpacing: "-0.02em",
            }}
          >
            Mesaj Şablonları
          </h2>
          <p style={{ fontSize: 13, color: "var(--ink-muted)", marginTop: 2 }}>
            WhatsApp mesajlarını hızlıca gönder
          </p>
        </div>
        <button
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            background: "var(--accent)",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            padding: "8px 16px",
            fontSize: 13,
            fontWeight: 600,
            cursor: "pointer",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
        >
          <IconPlus size={15} strokeWidth={2.5} />
          Yeni şablon
        </button>
      </div>

      {/* Stats row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 12,
          marginBottom: 20,
        }}
      >
        {[
          {
            label: "Toplam Şablon",
            value: templatesState.length,
            icon: IconMail,
            color: "#4F46E5",
          },
          {
            label: "Toplam Kullanım",
            value: templatesState.reduce((s, t) => s + t.usageCount, 0),
            icon: IconSend,
            color: "#059669",
          },
          {
            label: "Bu Hafta",
            value: 38,
            icon: IconCalendarTime,
            color: "#D97706",
          },
          {
            label: "WhatsApp Bağlantı",
            value: "Aktif",
            icon: IconBrandWhatsapp,
            color: "#25D366",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: 10,
              padding: "14px 16px",
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 9,
                background: `${stat.color}15`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <stat.icon size={17} style={{ color: stat.color }} />
            </div>
            <div>
              <div
                style={{ fontSize: 18, fontWeight: 800, color: "var(--ink)" }}
              >
                {stat.value}
              </div>
              <div style={{ fontSize: 11, color: "var(--ink-muted)" }}>
                {stat.label}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div
        style={{
          display: "flex",
          gap: 4,
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: 10,
          padding: 4,
          width: "fit-content",
          marginBottom: 16,
        }}
      >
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
            <span
              style={{
                background:
                  tab === t.key
                    ? "rgba(255,255,255,0.2)"
                    : "var(--border)",
                color: tab === t.key ? "#fff" : "var(--ink-faint)",
                borderRadius: 99,
                padding: "0 6px",
                fontSize: 11,
                fontWeight: 700,
              }}
            >
              {t.count}
            </span>
          </button>
        ))}
      </div>

      {/* Template grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
          gap: 14,
        }}
      >
        {filtered.map((t) => (
          <TemplateCard
            key={t.id}
            template={t}
            onEdit={() => setEditingTemplate(t)}
            onPreview={() => setPreviewTemplate(t)}
          />
        ))}
      </div>

      {/* Modals */}
      {editingTemplate && (
        <EditModal
          template={editingTemplate}
          onClose={() => setEditingTemplate(null)}
          onSave={handleSave}
        />
      )}
      {previewTemplate && (
        <PreviewModal
          template={previewTemplate}
          onClose={() => setPreviewTemplate(null)}
        />
      )}
    </div>
  );
}