import { Badge } from "@/components/ui/badge";
import { titleCaseStatus } from "@/lib/format";

const destructive = new Set(["cancelled", "void", "denied", "inactive", "no_show", "severe", "low"]);
const positive = new Set(["completed", "paid", "approved", "resulted", "dispensed", "active"]);

export function StatusBadge({ status }: { status: string }) {
  const variant = destructive.has(status) ? "destructive" : positive.has(status) ? "default" : "outline";
  return (
    <Badge
      variant={variant}
      className="h-auto rounded-sm px-1.5 py-0.5 text-[10px] font-medium tracking-[0.12em] uppercase"
    >
      {titleCaseStatus(status)}
    </Badge>
  );
}
