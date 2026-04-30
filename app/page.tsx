"use client";

import { useState } from "react";
import { Sidebar } from "@/components/dashboard/sidebar";
import { Navbar } from "@/components/dashboard/navbar";
import { MobileSidebar } from "@/components/dashboard/mobile-sidebar";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { VehicleTable } from "@/components/dashboard/vehicle-table";
import { DeliveriesChart } from "@/components/dashboard/deliveries-chart";
import { cn } from "@/lib/utils";

export default function Dashboard() {
  const [activeItem, setActiveItem] = useState("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar activeItem={activeItem} onItemClick={setActiveItem} />
      </div>

      {/* Mobile Sidebar */}
      <MobileSidebar
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        activeItem={activeItem}
        onItemClick={setActiveItem}
      />

      {/* Navbar */}
      <Navbar
        sidebarCollapsed={sidebarCollapsed}
        onMobileMenuClick={() => setMobileMenuOpen(true)}
      />

      {/* Main Content */}
      <main
        className={cn(
          "min-h-screen pt-16 transition-all duration-300",
          "lg:pl-64",
          "max-lg:pl-0"
        )}
      >
        <div className="p-6 lg:p-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-foreground lg:text-3xl">
              Fleet Dashboard
            </h1>
            <p className="mt-1 text-muted-foreground">
              Monitor and manage your entire fleet in real-time
            </p>
          </div>

          {/* Stats Cards */}
          <StatsCards />

          {/* Charts and Table Grid */}
          <div className="mt-8 grid grid-cols-1 gap-8 xl:grid-cols-2">
            {/* Deliveries Chart */}
            <DeliveriesChart />

            {/* Quick Stats Panel */}
            <div className="glass rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-foreground">
                Fleet Performance
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Key metrics and insights
              </p>

              <div className="mt-6 space-y-6">
                {/* On-Time Delivery Rate */}
                <div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      On-Time Delivery Rate
                    </span>
                    <span className="font-medium text-foreground">96.8%</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                      style={{ width: "96.8%" }}
                    />
                  </div>
                </div>

                {/* Average Fuel Efficiency */}
                <div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      Average Fuel Efficiency
                    </span>
                    <span className="font-medium text-foreground">7.2 MPG</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-chart-3 to-chart-4"
                      style={{ width: "72%" }}
                    />
                  </div>
                </div>

                {/* Driver Utilization */}
                <div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      Driver Utilization
                    </span>
                    <span className="font-medium text-foreground">89.5%</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-accent to-primary"
                      style={{ width: "89.5%" }}
                    />
                  </div>
                </div>

                {/* Vehicle Availability */}
                <div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      Vehicle Availability
                    </span>
                    <span className="font-medium text-foreground">92.3%</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400"
                      style={{ width: "92.3%" }}
                    />
                  </div>
                </div>

                {/* Maintenance Compliance */}
                <div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      Maintenance Compliance
                    </span>
                    <span className="font-medium text-foreground">98.1%</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-primary to-chart-3"
                      style={{ width: "98.1%" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Vehicle Table */}
          <div className="mt-8">
            <VehicleTable />
          </div>
        </div>
      </main>
    </div>
  );
}
