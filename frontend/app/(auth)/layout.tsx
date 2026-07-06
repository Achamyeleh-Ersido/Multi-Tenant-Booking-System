import Link from "next/link";
import { CalendarCheck } from "lucide-react";
import { ModeToggle } from "@/components/mode-toggle";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="grid min-h-screen place-items-center px-4 py-10">
      <div className="absolute left-4 top-4 flex items-center gap-3">
        <Link href="/" className="flex items-center gap-2 font-extrabold"><CalendarCheck className="text-primary" /> Bookwise</Link>
        <ModeToggle />
      </div>
      {children}
    </main>
  );
}
