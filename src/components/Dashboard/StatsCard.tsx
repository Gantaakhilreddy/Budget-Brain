import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  changeType: "positive" | "negative" | "neutral";
  icon: LucideIcon;
  trend?: number[];
}

export function StatsCard({ title, value, change, changeType, icon: Icon, trend }: StatsCardProps) {
  return (
    <Card className="relative overflow-hidden shadow-card hover:shadow-hover transition-shadow">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-foreground">{value}</div>
        <div className="flex items-center space-x-2 text-xs">
          <span
            className={cn(
              "font-medium",
              changeType === "positive" && "text-success",
              changeType === "negative" && "text-destructive",
              changeType === "neutral" && "text-muted-foreground"
            )}
          >
            {change}
          </span>
          <span className="text-muted-foreground">from last month</span>
        </div>
        {trend && (
          <div className="mt-3 h-8">
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 100 32"
              className="text-primary"
            >
              <polyline
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                points={trend
                  .map((value, index) => `${(index / (trend.length - 1)) * 100},${32 - (value / Math.max(...trend)) * 24}`)
                  .join(" ")}
              />
            </svg>
          </div>
        )}
      </CardContent>
    </Card>
  );
}