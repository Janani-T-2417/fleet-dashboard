"use client";

import { useState } from "react";
import { Bell, Search, User, Menu } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavbarProps {
  sidebarCollapsed: boolean;
  onMobileMenuClick: () => void;
}

export function Navbar({ sidebarCollapsed, onMobileMenuClick }: NavbarProps) {
  const [notifications] = useState(3);

  return (
    <header
      className={cn(
        "glass fixed right-0 top-0 z-30 flex h-16 items-center justify-between border-b border-border/50 px-6 transition-all duration-300",
        sidebarCollapsed ? "left-20" : "left-64",
        "max-lg:left-0"
      )}
    >
      {/* Mobile menu button */}
      <button
        onClick={onMobileMenuClick}
        className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground lg:hidden"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Search */}
      <div className="hidden flex-1 md:block md:max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search vehicles, routes..."
            className="w-full rounded-xl border border-border/50 bg-secondary/50 py-2 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <button className="relative rounded-xl bg-secondary/50 p-2.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
          <Bell className="h-5 w-5" />
          {notifications > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-r from-primary to-accent text-xs font-bold text-white">
              {notifications}
            </span>
          )}
        </button>

        {/* Profile */}
        <div className="flex items-center gap-3">
          <div className="hidden text-right sm:block">
            <p className="text-sm font-medium text-foreground">Alex Morgan</p>
            <p className="text-xs text-muted-foreground">Fleet Manager</p>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent">
            <User className="h-5 w-5 text-white" />
          </div>
        </div>
      </div>
    </header>
  );
}
