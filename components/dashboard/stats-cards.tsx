"use client";

import { Truck, Package, AlertTriangle, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

const stats = [
  {
    id: "vehicles",
    label: "Total Vehicles",
    value: "248",
    change: "+12%",
    trend: "up",
    icon: Truck,
    gradient: "from-primary to-primary/60",
    glow: "glow-blue",
  },
  {
    id: "deliveries",
    label: "Active Deliveries",
    value: "1,429",
    change: "+8.2%",
    trend: "up",
    icon: Package,
    gradient: "from-accent to-accent/60",
    glow: "glow-purple",
  },
  {
    id: "delayed",
    label: "Delayed Shipments",
    value: "23",
    change: "-5.1%",
    trend: "down",
    icon: AlertTriangle,
    gradient: "from-destructive to-destructive/60",
    glow: "",
  },
  {
    id: "efficiency",
    label: "Fleet Efficiency",
    value: "94.2%",
    change: "+2.4%",
    trend: "up",
    icon: TrendingUp,
    gradient: "from-chart-3 to-chart-3/60",
    glow: "",
  },
];

export function StatsCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.id}
            className={cn(
              "glass group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:scale-[1.02]",
              stat.glow
            )}
          >
            {/* Background gradient accent */}
            <div
              className={cn(
                "absolute -right-4 -top-4 h-24 w-24 rounded-full bg-gradient-to-br opacity-20 blur-2xl transition-opacity group-hover:opacity-30",
                stat.gradient
              )}
            />

            <div className="relative">
              <div className="flex items-center justify-between">
                <div
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br",
                    stat.gradient
                  )}
                >
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <span
                  className={cn(
                    "rounded-full px-2.5 py-1 text-xs font-medium",
                    stat.trend === "up"
                      ? "bg-emerald-500/20 text-emerald-400"
                      : "bg-red-500/20 text-red-400"
                  )}
                >
                  {stat.change}
                </span>
              </div>

              <div className="mt-4">
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="mt-1 text-3xl font-bold tracking-tight text-foreground">
                  {stat.value}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
