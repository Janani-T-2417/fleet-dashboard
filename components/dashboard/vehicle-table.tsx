"use client";

import { cn } from "@/lib/utils";
import { MapPin, MoreHorizontal } from "lucide-react";

type VehicleStatus = "active" | "idle" | "maintenance" | "offline";

interface Vehicle {
  id: string;
  name: string;
  driver: string;
  location: string;
  status: VehicleStatus;
  fuel: number;
  lastUpdate: string;
}

const vehicles: Vehicle[] = [
  {
    id: "FL-001",
    name: "Freightliner Cascadia",
    driver: "John Smith",
    location: "Los Angeles, CA",
    status: "active",
    fuel: 78,
    lastUpdate: "2 min ago",
  },
  {
    id: "FL-002",
    name: "Kenworth T680",
    driver: "Sarah Johnson",
    location: "Phoenix, AZ",
    status: "active",
    fuel: 45,
    lastUpdate: "5 min ago",
  },
  {
    id: "FL-003",
    name: "Peterbilt 579",
    driver: "Mike Wilson",
    location: "Denver, CO",
    status: "idle",
    fuel: 92,
    lastUpdate: "12 min ago",
  },
  {
    id: "FL-004",
    name: "Volvo VNL",
    driver: "Emma Davis",
    location: "Chicago, IL",
    status: "maintenance",
    fuel: 15,
    lastUpdate: "1 hour ago",
  },
  {
    id: "FL-005",
    name: "Mack Anthem",
    driver: "David Brown",
    location: "Dallas, TX",
    status: "active",
    fuel: 67,
    lastUpdate: "8 min ago",
  },
  {
    id: "FL-006",
    name: "International LT",
    driver: "Lisa Anderson",
    location: "Seattle, WA",
    status: "offline",
    fuel: 33,
    lastUpdate: "3 hours ago",
  },
];

const statusConfig: Record<
  VehicleStatus,
  { label: string; className: string }
> = {
  active: {
    label: "Active",
    className: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  },
  idle: {
    label: "Idle",
    className: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  },
  maintenance: {
    label: "Maintenance",
    className: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  },
  offline: {
    label: "Offline",
    className: "bg-red-500/20 text-red-400 border-red-500/30",
  },
};

export function VehicleTable() {
  return (
    <div className="glass overflow-hidden rounded-2xl">
      <div className="border-b border-border/50 p-6">
        <h2 className="text-lg font-semibold text-foreground">
          Vehicle Fleet Status
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Real-time tracking of all fleet vehicles
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border/50 bg-secondary/30">
              <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Vehicle
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Driver
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Location
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Status
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Fuel
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Last Update
              </th>
              <th className="px-6 py-4 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/30">
            {vehicles.map((vehicle) => (
              <tr
                key={vehicle.id}
                className="transition-colors hover:bg-secondary/20"
              >
                <td className="whitespace-nowrap px-6 py-4">
                  <div>
                    <p className="font-medium text-foreground">{vehicle.id}</p>
                    <p className="text-sm text-muted-foreground">
                      {vehicle.name}
                    </p>
                  </div>
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-foreground">
                  {vehicle.driver}
                </td>
                <td className="whitespace-nowrap px-6 py-4">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4 text-primary" />
                    {vehicle.location}
                  </div>
                </td>
                <td className="whitespace-nowrap px-6 py-4">
                  <span
                    className={cn(
                      "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium",
                      statusConfig[vehicle.status].className
                    )}
                  >
                    <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current" />
                    {statusConfig[vehicle.status].label}
                  </span>
                </td>
                <td className="whitespace-nowrap px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-16 overflow-hidden rounded-full bg-secondary">
                      <div
                        className={cn(
                          "h-full rounded-full transition-all",
                          vehicle.fuel > 50
                            ? "bg-emerald-500"
                            : vehicle.fuel > 25
                              ? "bg-yellow-500"
                              : "bg-red-500"
                        )}
                        style={{ width: `${vehicle.fuel}%` }}
                      />
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {vehicle.fuel}%
                    </span>
                  </div>
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-sm text-muted-foreground">
                  {vehicle.lastUpdate}
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-right">
                  <button className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
