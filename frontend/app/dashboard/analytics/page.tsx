import { AnalyticsCharts } from "@/components/charts";

export default function AnalyticsPage() {
  return (
    <div className="space-y-5">
      <h2 className="text-2xl font-extrabold">Analytics</h2>
      <AnalyticsCharts />
      <section className="card overflow-hidden">
        <div className="border-b p-5 dark:border-slate-800"><h3 className="font-bold">Top customers</h3></div>
        {["Jordan Lee", "Sam Rivera", "Taylor Morgan", "Riley Stone"].map((name, index) => <div className="flex justify-between border-b p-4 last:border-0 dark:border-slate-800" key={name}><span className="font-semibold">{name}</span><span className="text-sm text-slate-500">{12 - index * 2} bookings</span></div>)}
      </section>
    </div>
  );
}
