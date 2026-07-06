export default function SettingsPage() {
  return (
    <div className="grid gap-5 xl:grid-cols-2">
      <section className="card p-6"><h2 className="text-2xl font-extrabold">Business profile</h2><div className="mt-5 grid gap-3"><input className="input" defaultValue="Northstar Clinic" /><input className="input" defaultValue="12 Wellness Ave" /><input className="input" defaultValue="+1 555 0100" /><input className="input" defaultValue="https://northstar.example" /><button className="btn-primary w-fit">Save profile</button></div></section>
      <section className="card p-6"><h2 className="text-2xl font-extrabold">Notification preferences</h2><label className="mt-5 flex items-center justify-between rounded-xl border p-4 dark:border-slate-800"><span className="font-semibold">Email alerts</span><input type="checkbox" className="h-5 w-5" defaultChecked /></label></section>
      <section className="card p-6"><h2 className="text-2xl font-extrabold">Subscription & billing</h2><p className="mt-3 text-sm text-slate-500">Current plan: Pro - $19/month</p><button className="btn-ghost mt-5">Manage billing</button></section>
      <section className="card p-6"><h2 className="text-2xl font-extrabold">Security</h2><div className="mt-5 grid gap-3"><input className="input" type="password" placeholder="Current password" /><input className="input" type="password" placeholder="New password" /><button className="btn-primary w-fit">Change password</button><button className="btn-ghost w-fit text-danger">Delete account</button></div></section>
    </div>
  );
}
