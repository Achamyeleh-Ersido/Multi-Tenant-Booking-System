"use client";

import { useMemo, useState } from "react";
import { CalendarPlus, Check, UserRound } from "lucide-react";
import { services, staff } from "@/lib/data";

const slots = ["09:00", "09:30", "10:00", "11:30", "13:00", "14:30", "16:00"];

export function PublicBookingFlow() {
  const [step, setStep] = useState(1);
  const [service, setService] = useState(services[0]);
  const [selectedStaff, setSelectedStaff] = useState("Any available staff");
  const [time, setTime] = useState(slots[0]);
  const confirmation = useMemo(() => `BK-${Math.random().toString(36).slice(2, 8).toUpperCase()}`, []);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between rounded-xl bg-white p-4 shadow-soft dark:bg-slate-900">
        <div><p className="text-sm font-bold text-primary">Northstar Clinic</p><h1 className="text-2xl font-extrabold">Book an appointment</h1></div>
        <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary text-white"><CalendarPlus /></div>
      </div>
      <div className="mb-5 grid grid-cols-5 gap-2">{[1, 2, 3, 4, 5].map((item) => <div key={item} className={`h-2 rounded-full ${item <= step ? "bg-primary" : "bg-slate-200 dark:bg-slate-800"}`} />)}</div>
      {step === 1 && <Panel title="Select Service"><div className="grid gap-3 md:grid-cols-3">{services.filter((item) => item.status === "Active").map((item) => <button className="rounded-xl border p-4 text-left transition hover:border-primary dark:border-slate-800" key={item.id} onClick={() => { setService(item); setStep(2); }}><h3 className="font-bold">{item.name}</h3><p className="mt-2 text-sm text-slate-500">{item.duration} min - ${item.price}</p><span className="btn-primary mt-4">Select service</span></button>)}</div></Panel>}
      {step === 2 && <Panel title="Select Staff"><div className="grid gap-3 md:grid-cols-3"><button className="rounded-xl border p-4 text-left dark:border-slate-800" onClick={() => { setSelectedStaff("Any available staff"); setStep(3); }}><UserRound className="text-primary" /><h3 className="mt-3 font-bold">Any available staff</h3></button>{staff.map((member) => <button className="rounded-xl border p-4 text-left dark:border-slate-800" key={member.id} onClick={() => { setSelectedStaff(member.name); setStep(3); }}><UserRound className="text-primary" /><h3 className="mt-3 font-bold">{member.name}</h3><p className="text-sm text-slate-500">{member.role}</p></button>)}</div></Panel>}
      {step === 3 && <Panel title="Select Date & Time"><div className="grid gap-5 md:grid-cols-[260px_1fr]"><input className="input" type="date" defaultValue="2026-07-08" /><div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{slots.map((slot, index) => <button className={`rounded-xl border px-4 py-3 text-sm font-bold ${index === 3 ? "cursor-not-allowed bg-slate-100 text-slate-400 dark:bg-slate-800" : "hover:border-primary"} ${time === slot ? "border-primary bg-indigo-50 text-primary dark:bg-indigo-950" : "dark:border-slate-800"}`} disabled={index === 3} key={slot} onClick={() => setTime(slot)}>{slot}</button>)}</div></div><button className="btn-primary mt-5" onClick={() => setStep(4)}>Continue</button></Panel>}
      {step === 4 && <Panel title="Enter Details"><div className="grid gap-3 md:grid-cols-2"><input className="input" placeholder="First name" /><input className="input" placeholder="Last name" /><input className="input" placeholder="Email address" /><input className="input" placeholder="Phone number" /><textarea className="input md:col-span-2" placeholder="Notes or special requests" /></div><button className="btn-primary mt-5" onClick={() => setStep(5)}>Confirm booking</button></Panel>}
      {step === 5 && <Panel title="Confirmation"><div className="rounded-xl bg-emerald-50 p-5 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-100"><Check /><h3 className="mt-3 text-xl font-extrabold">Booking confirmed</h3><p className="mt-2">Confirmation number: {confirmation}</p><p>{service.name} with {selectedStaff} at {time}</p></div><div className="mt-5 flex flex-wrap gap-3"><button className="btn-primary">Add to Google Calendar</button><button className="btn-ghost">Add to Apple Calendar</button><button className="btn-ghost text-danger">Cancel booking</button></div></Panel>}
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="card p-5"><h2 className="mb-5 text-xl font-extrabold">{title}</h2>{children}</section>;
}
