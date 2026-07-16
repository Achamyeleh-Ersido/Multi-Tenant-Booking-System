import Image from "next/image";
import Link from "next/link";
import { CalendarCheck, Check, Layers, ShieldCheck, Sparkles, Users, type LucideIcon } from "lucide-react";
import { ModeToggle } from "@/components/mode-toggle";

const plans = [
  { name: "Free", price: "$0", features: ["1 staff member", "50 bookings/month", "Basic emails", "Public booking page"] },
  { name: "Pro", price: "$19", features: ["5 staff members", "Unlimited bookings", "Custom branding", "Analytics", "Reminder emails"] },
  { name: "Business", price: "$49", features: ["Unlimited staff", "Priority support", "API access", "White-label option"] }
];

const features: Array<[string, string, LucideIcon]> = [
  ["Tenant workspaces", "Each business gets isolated data, branding, staff, services, and booking links.", Layers],
  ["Customer booking flow", "Public booking pages support service, staff, date, time, details, and confirmation.", Users],
  ["Secure operations", "JWT protection, tenant-scoped APIs, CSRF, validation, and public endpoint rate limits.", ShieldCheck]
];

export default function LandingPage() {
  return (
    <main className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <Link href="/" className="flex items-center gap-2 text-lg font-extrabold">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-white"><CalendarCheck size={20} /></span>
            Bookwise
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-large font-bold text-slate-600 md:flex dark:text-slate-300">
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>
            
          </nav>
          <div className="flex items-center gap-2">
            <ModeToggle />
            <Link className="btn-primary" href="/login">Login</Link>
            <Link className="btn-primary" href="/register">Sign Up</Link>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1800&auto=format&fit=crop"
          alt="Team managing appointment operations"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-slate-950/55" />
        <div className="relative mx-auto flex min-h-[620px] max-w-7xl flex-col justify-center px-4 py-24 text-white">
          {/* <p className="mb-4 inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur">
            <Sparkles size={16} /> Multi-tenant scheduling for modern service teams
          </p> */}
          <h1 className="max-w-3xl text-4xl font-extrabold leading-tight sm:text-6xl">Bookwise</h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-100">
            A complete SaaS booking platform for clinics, salons, restaurants, gyms, and appointment-driven businesses.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="btn-primary" href="/register">Start Free Trial</Link>
            <Link className="btn-ghost bg-white/95" href="/book/northstar-clinic">View Booking Page</Link>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto grid max-w-7xl gap-5 px-4 py-16 md:grid-cols-3">
        {features.map(([title, text, Icon]) => (
          <article className="card p-6" key={String(title)}>
            <Icon className="mb-5 text-primary" size={30} />
            <h2 className="text-xl font-bold">{title}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{text}</p>
          </article>
        ))}
      </section>

      <section id="pricing" className="bg-white py-16 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-3xl font-extrabold">Plans that scale with every workspace</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {plans.map((plan) => (
              <article className="card p-6" key={plan.name}>
                <h3 className="text-xl font-bold">{plan.name}</h3>
                <p className="mt-3 text-4xl font-extrabold">{plan.price}<span className="text-sm font-medium text-slate-500">/month</span></p>
                <ul className="mt-6 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                  {plan.features.map((feature) => <li className="flex gap-2" key={feature}><Check className="text-success" size={18} /> {feature}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-16 lg:grid-cols-[0.9fr_1.1fr]">
        <Image
          src="https://images.unsplash.com/photo-1573497491208-6b1acb260507?q=80&w=1200&auto=format&fit=crop"
          alt="Business owner reviewing bookings"
          width={900}
          height={700}
          className="h-full min-h-[320px] rounded-xl object-cover"
        />
        <div className="grid gap-5">
          <article className="card p-6">
            <p className="text-lg font-semibold">"Bookwise took our phone scheduling down by half in the first week."</p>
            <p className="mt-3 text-sm text-slate-500">Maya R., Clinic Owner</p>
          </article>
          <article className="card p-6">
            <p className="text-lg font-semibold">"The public booking page feels polished enough to send straight to customers."</p>
            <p className="mt-3 text-sm text-slate-500">Leo T., Salon Founder</p>
          </article>
          <div id="faq" className="card p-6">
            <h2 className="text-2xl font-bold">FAQ</h2>
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">Can staff manage their own bookings? Yes. Staff accounts can view schedules, update booking status, and manage assigned appointments.</p>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">Can customers book without accounts? Yes. Public booking pages require no customer login.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 px-4 py-8 text-sm text-slate-500 dark:border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4">
          <span>Bookwise SaaS Booking Platform</span>
          <div className="flex gap-4"><Link href="/login">Login</Link><Link href="/register">Register</Link><Link href="/dashboard">Dashboard</Link></div>
        </div>
      </footer>
    </main>
  );
}
