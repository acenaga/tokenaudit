import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import type { ConsultantStatus } from "@/lib/data";

const progressColorClasses: Record<ConsultantStatus, string> = {
  normal: "[&>div]:bg-primary",
  warning: "[&>div]:bg-amber-500",
  blocked: "[&>div]:bg-destructive",
};

const textColorClasses: Record<ConsultantStatus, string> = {
  normal: "text-muted-foreground",
  warning: "text-amber-600 dark:text-amber-500",
  blocked: "text-destructive",
};

export function ConsultantProgress({
  percent,
  used,
  limit,
  status,
}: {
  percent: number;
  used: number;
  limit: number;
  status: ConsultantStatus;
}) {
  return (
    <div className="w-36 sm:w-48">
      <div className="flex justify-between text-xs mb-1">
        <span className="text-muted-foreground">
          {(used / 1000).toFixed(0)}K / {(limit / 1000).toFixed(0)}K
        </span>
        <span className={cn("font-medium", textColorClasses[status])}>
          {percent}%
        </span>
      </div>
      <Progress value={percent} className={cn("h-2", progressColorClasses[status])} />
    </div>
  );
}
