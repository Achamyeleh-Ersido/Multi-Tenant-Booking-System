import { statusColors } from "@/lib/data";
import { cn } from "@/lib/utils";

export function StatusBadge({ status }: { status: string }) {
  return <span className={cn("rounded-full px-2.5 py-1 text-xs font-bold", statusColors[status])}>{status}</span>;
}
