const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function AvailabilityPage() {
  return (
    <div className="space-y-5">
      <h2 className="text-2xl font-extrabold">Availability Settings</h2>
      <section className="card overflow-hidden">
        <div className="grid min-w-[760px] grid-cols-7 divide-x divide-slate-200 dark:divide-slate-800">
          {days.map((day, index) => (
            <div className="p-4" key={day}>
              <h3 className="font-bold">{day}</h3>
              <label className="mt-4 block text-xs font-semibold text-slate-500">Open</label>
              <input className="input mt-1" type="time" defaultValue={index < 5 ? "09:00" : ""} />
              <label className="mt-3 block text-xs font-semibold text-slate-500">Close</label>
              <input className="input mt-1" type="time" defaultValue={index < 5 ? "17:00" : ""} />
            </div>
          ))}
        </div>
      </section>
      <div className="grid gap-5 xl:grid-cols-3">
        <section className="card p-5"><h3 className="font-bold">Break times</h3><div className="mt-4 grid gap-3"><input className="input" type="time" defaultValue="12:30" /><input className="input" type="time" defaultValue="13:30" /><button className="btn-primary">Save break</button></div></section>
        <section className="card p-5"><h3 className="font-bold">Holiday/blocked dates</h3><div className="mt-4 grid gap-3"><input className="input" type="date" /><input className="input" placeholder="Reason" /><button className="btn-primary">Block date</button></div></section>
        <section className="card p-5"><h3 className="font-bold">Booking window</h3><div className="mt-4 grid gap-3"><input className="input" type="number" defaultValue="30" /><input className="input" type="number" defaultValue="10" /><button className="btn-primary">Save settings</button></div></section>
      </div>
    </div>
  );
}
