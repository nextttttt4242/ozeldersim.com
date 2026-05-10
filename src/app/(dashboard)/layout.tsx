"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  IconLayoutDashboard,
  IconUsers,
  IconBook2,
  IconReceipt,
  IconMessageCircle,
  IconSettings,
  IconLogout,
  IconPlus,
  IconBell,
} from "@tabler/icons-react";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: IconLayoutDashboard },
  { href: "/dashboard/ogrenciler", label: "Öğrenciler", icon: IconUsers },
  { href: "/dashboard/dersler", label: "Dersler", icon: IconBook2 },
  { href: "/dashboard/odemeler", label: "Ödemeler", icon: IconReceipt },
  { href: "/dashboard/mesajlar", label: "Mesajlar", icon: IconMessageCircle },
  { href: "/dashboard/ayarlar", label: "Ayarlar", icon: IconSettings },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-zinc-50">
      {/* Sidebar */}
      <aside className="w-60 shrink-0 border-r border-zinc-200 bg-white flex flex-col sticky top-0 h-screen overflow-y-auto">
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-5 py-4 border-b border-zinc-100">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center bg-indigo-600">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
              <path d="M6 12v5c3 3 9 3 12 0v-5"/>
            </svg>
          </div>
          <div>
            <div className="text-sm font-bold text-zinc-900 leading-tight">ÖzelDersim</div>
            <div className="text-[10px] text-zinc-400 leading-tight">Öğretmen Paneli</div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href || (href !== "/dashboard" && pathname.startsWith(href));
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all group ${
                  isActive
                    ? "bg-indigo-50 text-indigo-600 relative"
                    : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                }`}
              >
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-indigo-600 rounded-r" />
                )}
                <Icon size={18} strokeWidth={isActive ? 2 : 1.5} className={isActive ? "text-indigo-600" : "text-zinc-400 group-hover:text-zinc-600"} />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Quick actions */}
        <div className="px-3 py-3 border-t border-zinc-100 space-y-1.5">
          <button className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium bg-indigo-600 hover:bg-indigo-700 text-white transition-colors">
            <IconPlus size={16} strokeWidth={2} />
            Yeni ders ekle
          </button>
        </div>

        {/* User profile */}
        <div className="border-t border-zinc-100 p-3">
          <div className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-zinc-100 transition-colors cursor-pointer group">
            <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold shrink-0">
              AK
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-zinc-900 truncate">Ahmet Kaya</div>
              <div className="text-[11px] text-zinc-400 truncate">Matematik öğretmeni</div>
            </div>
            <IconLogout size={15} className="text-zinc-300 group-hover:text-zinc-500 shrink-0" />
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-14 border-b border-zinc-200 bg-white flex items-center justify-between px-6 sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <h2 className="text-sm font-semibold text-zinc-900">
              {NAV_ITEMS.find((n) => pathname === n.href || (n.href !== "/dashboard" && pathname.startsWith(n.href)))?.label || "Dashboard"}
            </h2>
            <span className="text-zinc-300">/</span>
            <span className="text-sm text-zinc-500">Özet</span>
          </div>

          <div className="flex items-center gap-2">
            {/* Notifications */}
            <button className="relative w-9 h-9 rounded-lg flex items-center justify-center text-zinc-500 hover:bg-zinc-100 transition-colors">
              <IconBell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500" />
            </button>

            {/* Avatar */}
            <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold cursor-pointer">
              AK
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}