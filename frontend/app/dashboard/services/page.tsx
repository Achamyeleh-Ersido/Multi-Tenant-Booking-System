import { Plus, Trash2 } from "lucide-react";
import { StatusBadge } from "@/components/status-badge";
import { services } from "@/lib/data";

export default function ServicesPage() {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between"><h2 className="text-2xl font-extrabold">Services Management</h2><button className="btn-primary"><Plus size={18} /> Add service</button></div>
      <div className="grid gap-4 lg:grid-cols-3">{services.map((service) => <article className="card p-5" key={service.id}><div className="flex justify-between"><h3 className="font-bold">{service.name}</h3><StatusBadge status={service.status} /></div><p className="mt-3 text-sm text-slate-500">{service.duration} minutes</p><p className="mt-2 text-2xl font-extrabold">${service.price}</p><div className="mt-5 flex gap-2"><button className="btn-ghost flex-1">Edit</button><button className="btn-ghost px-3"><Trash2 size={18} /></button></div></article>)}</div>
      <section className="card p-5"><h3 className="font-bold">Add/Edit service modal preview</h3><div className="mt-4 grid gap-3 md:grid-cols-4"><input className="input" placeholder="Service name" /><input className="input" placeholder="Duration" /><input className="input" placeholder="Price" /><button className="btn-primary">Save service</button></div></section>
    </div>
  );
}
