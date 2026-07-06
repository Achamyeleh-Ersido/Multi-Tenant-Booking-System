"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Briefcase, CalendarDays, Clock, Home, Palette, Settings, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { ModeToggle } from "./mode-toggle";

const nav = [
  { href: "/dashboard", label: "Overview", icon: Home },
  { href: "/dashboard/bookings", label: "Bookings", icon: CalendarDays },
  { href: "/dashboard/services", label: "Services", icon: Briefcase },
  { href: "/dashboard/staff", label: "Staff", icon: Users },
  { href: "/dashboard/availability", label: "Availability", icon: Clock },
  { href: "/dashboard/booking-page", label: "Booking Page", icon: Palette },
  { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/dashboard/settings", label: "Settings", icon: Settings }
];

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[280px_1fr]">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[280px] bg-shell p-5 text-white lg:block">
        <Link href="/dashboard" className="text-xl font-extrabold">Bookwise</Link>
        <nav className="mt-8 space-y-2">
          {nav.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} className={cn("flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-indigo-100 transition hover:bg-white/10", pathname === href && "bg-white/15 text-white")}>
              <Icon size={18} /> {label}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="lg:col-start-2">
        <header className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-background/90 px-4 py-4 backdrop-blur dark:border-slate-800">
          <div>
            <p className="text-xs font-bold uppercase text-primary">Northstar Clinic</p>
            <h1 className="text-xl font-extrabold">Business Dashboard</h1>
          </div>
          <ModeToggle />
        </header>
        <main className="px-4 pb-24 pt-6 lg:px-8">{children}</main>
      </div>
      <nav className="fixed bottom-0 left-0 right-0 z-40 flex gap-1 overflow-x-auto border-t border-slate-200 bg-white p-2 lg:hidden dark:border-slate-800 dark:bg-slate-900">
        {nav.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} className={cn("flex min-w-[76px] flex-col items-center gap-1 rounded-xl px-2 py-2 text-[11px] font-semibold text-slate-500", pathname === href && "bg-indigo-50 text-primary dark:bg-indigo-950")}>
            <Icon size={18} /> {label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
