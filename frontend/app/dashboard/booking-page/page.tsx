import { ImageUp, Palette } from "lucide-react";

export default function BookingPageSettings() {
  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_420px]">
      <section className="card p-6">
        <h2 className="text-2xl font-extrabold">Public Booking Page Settings</h2>
        <div className="mt-6 grid gap-4">
          <label className="text-sm font-semibold">Business logo</label>
          <button className="btn-ghost w-fit"><ImageUp size={18} /> Upload logo</button>
          <label className="text-sm font-semibold">Brand color</label>
          <div className="flex gap-3"><input className="h-11 w-16 rounded-xl border border-slate-200 p-1" type="color" defaultValue="#6366F1" /><input className="input" defaultValue="#6366F1" /></div>
          <label className="text-sm font-semibold">Welcome message</label>
          <textarea className="input min-h-28" defaultValue="Welcome to Northstar Clinic. Choose a service and a convenient appointment time." />
          <label className="flex items-center justify-between rounded-xl border p-4 dark:border-slate-800"><span className="font-semibold">Require customer phone number</span><input type="checkbox" className="h-5 w-5" /></label>
          <label className="flex items-center justify-between rounded-xl border p-4 dark:border-slate-800"><span className="font-semibold">Allow same-day bookings</span><input type="checkbox" className="h-5 w-5" defaultChecked /></label>
          <button className="btn-primary w-fit">Save page settings</button>
        </div>
      </section>
      <aside className="card overflow-hidden">
        <div className="bg-primary p-6 text-white"><Palette /><h3 className="mt-4 text-xl font-extrabold">Northstar Clinic</h3><p className="mt-2 text-sm text-indigo-100">Welcome to Northstar Clinic. Choose a service and a convenient appointment time.</p></div>
        <div className="space-y-3 p-5"><div className="rounded-xl border p-4 dark:border-slate-800"><p className="font-bold">Initial Consultation</p><p className="text-sm text-slate-500">60 min - $120</p></div><button className="btn-primary w-full">Select service</button></div>
      </aside>
    </div>
  );
}
