import { Plus, UserCog } from "lucide-react";
import { staff } from "@/lib/data";

export default function StaffPage() {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between"><h2 className="text-2xl font-extrabold">Staff Management</h2><button className="btn-primary"><Plus size={18} /> Add staff</button></div>
      <div className="grid gap-4 xl:grid-cols-3">{staff.map((member) => <article className="card p-5" key={member.id}><UserCog className="text-primary" /><h3 className="mt-4 font-bold">{member.name}</h3><p className="text-sm text-slate-500">{member.role} - {member.email}</p><p className="mt-3 text-sm">{member.services.join(", ")}</p><p className="mt-2 text-sm text-slate-500">{member.hours}</p><div className="mt-5 flex gap-2"><button className="btn-ghost flex-1">Edit</button><button className="btn-ghost flex-1">Hours</button></div></article>)}</div>
      <section className="card p-5"><h3 className="font-bold">Assign services and working hours</h3><div className="mt-4 grid gap-3 md:grid-cols-5"><select className="input"><option>Avery Cole</option></select><select className="input"><option>Monday</option></select><input className="input" type="time" defaultValue="09:00" /><input className="input" type="time" defaultValue="17:00" /><button className="btn-primary">Save hours</button></div></section>
    </div>
  );
}
