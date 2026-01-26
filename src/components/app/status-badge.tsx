import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { ConsultantStatus } from "@/lib/data";

const statusStyles: Record<ConsultantStatus, string> = {
  normal: 'bg-emerald-100 text-emerald-800 border-emerald-200 hover:bg-emerald-200 dark:bg-emerald-950/80 dark:text-emerald-300 dark:border-emerald-800/80 dark:hover:bg-emerald-900',
  warning: 'bg-amber-100 text-amber-800 border-amber-200 hover:bg-amber-200 dark:bg-amber-950/80 dark:text-amber-300 dark:border-amber-800/80 dark:hover:bg-amber-900',
  blocked: 'bg-rose-100 text-rose-800 border-rose-200 hover:bg-rose-200 dark:bg-rose-950/80 dark:text-rose-300 dark:border-rose-800/80 dark:hover:bg-rose-900'
};

export function StatusBadge({ status }: { status: ConsultantStatus }) {
  const text = {
    normal: 'Normal',
    warning: 'Alert',
    blocked: 'Blocked'
  }[status];

  return (
    <Badge variant="outline" className={cn('text-xs font-medium', statusStyles[status])}>
      {text}
    </Badge>
  );
}
