import { CalendarCheck, DollarSign, Users, WalletCards, type LucideIcon } from "lucide-react";
import { WeeklyBookingsChart } from "@/components/charts";
import { StatusBadge } from "@/components/status-badge";
import { bookings } from "@/lib/data";

export default function DashboardPage() {
  const cards: Array<[string, string, LucideIcon]> = [
    ["Total bookings today", "24", CalendarCheck],
    ["Upcoming bookings", "68", WalletCards],
    ["Total customers", "1,284", Users],
    ["Revenue this month", "$18,420", DollarSign]
  ];
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(([label, value, Icon]) => <article className="card p-5" key={String(label)}><Icon className="text-primary" /><p className="mt-4 text-sm text-slate-500">{label}</p><p className="mt-1 text-2xl font-extrabold">{value}</p></article>)}
      </div>
      <div className="grid gap-6 xl:grid-cols-[1fr_380px]">
        <section className="card p-5"><h2 className="text-lg font-bold">Weekly bookings</h2><WeeklyBookingsChart /></section>
        <section className="card overflow-hidden"><div className="border-b p-5 dark:border-slate-800"><h2 className="text-lg font-bold">Recent bookings</h2></div>{bookings.map((booking) => <div className="flex items-center justify-between border-b p-4 last:border-0 dark:border-slate-800" key={booking.id}><div><p className="font-semibold">{booking.customer}</p><p className="text-sm text-slate-500">{booking.service}</p></div><StatusBadge status={booking.status} /></div>)}</section>
      </div>
    </div>
  );
}
