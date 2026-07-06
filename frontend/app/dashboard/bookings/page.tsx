import { CalendarPlus, Filter } from "lucide-react";
import { StatusBadge } from "@/components/status-badge";
import { bookings } from "@/lib/data";

export default function BookingsPage() {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-2xl font-extrabold">Bookings Management</h2><button className="btn-primary"><CalendarPlus size={18} /> Add manual booking</button></div>
      <div className="card grid gap-3 p-4 md:grid-cols-5">
        <input className="input" type="date" /><input className="input" type="date" />
        <select className="input"><option>Status</option><option>Pending</option><option>Confirmed</option><option>Cancelled</option><option>Completed</option></select>
        <select className="input"><option>Staff</option><option>Avery Cole</option></select>
        <button className="btn-ghost"><Filter size={18} /> Filter</button>
      </div>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[850px] text-left text-sm">
          <thead className="bg-slate-50 text-slate-500 dark:bg-slate-800"><tr>{["Customer name","Service","Staff","Date/time","Status","Actions"].map((h) => <th className="px-4 py-3" key={h}>{h}</th>)}</tr></thead>
          <tbody>{bookings.map((booking) => <tr className="border-t dark:border-slate-800" key={booking.id}><td className="px-4 py-4 font-semibold">{booking.customer}</td><td className="px-4 py-4">{booking.service}</td><td className="px-4 py-4">{booking.staff}</td><td className="px-4 py-4">{booking.date}</td><td className="px-4 py-4"><StatusBadge status={booking.status} /></td><td className="px-4 py-4"><div className="flex gap-2"><button className="btn-ghost px-3 py-2">Confirm</button><button className="btn-ghost px-3 py-2">Cancel</button><button className="btn-ghost px-3 py-2">Reschedule</button></div></td></tr>)}</tbody>
        </table>
      </div>
    </div>
  );
}
