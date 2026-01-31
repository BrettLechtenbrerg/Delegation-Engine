"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Clock,
  DollarSign,
  Grid3X3,
  ClipboardList,
  FileText,
  Settings,
  Target,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Time Audit", href: "/time-audit", icon: Clock },
  { name: "Value Calculator", href: "/value-calculator", icon: DollarSign },
  { name: "Delegation Matrix", href: "/delegation-matrix", icon: Grid3X3 },
  { name: "Delegation Plans", href: "/delegation-plans", icon: ClipboardList },
  { name: "Job Descriptions", href: "/job-descriptions", icon: FileText },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="flex h-full w-64 flex-col fixed inset-y-0 z-50 bg-card border-r">
      <div className="flex h-16 shrink-0 items-center gap-2 px-6 border-b">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-700 to-emerald-500 flex items-center justify-center">
          <Target className="w-5 h-5 text-white" />
        </div>
        <span className="text-lg font-bold bg-gradient-to-r from-emerald-700 to-emerald-500 bg-clip-text text-transparent">
          Delegation Engine
        </span>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        <div className="space-y-1">
          {navigation.map((item) => {
            const isActive =
              pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </Link>
            );
          })}
        </div>
      </nav>

      <div className="border-t p-4">
        <div className="rounded-lg bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-950/50 dark:to-emerald-950/30 p-4">
          <p className="text-sm font-medium text-emerald-900 dark:text-emerald-100">Part of</p>
          <p className="mt-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
            The Master&apos;s Edge Program
          </p>
          <p className="mt-0.5 text-xs text-emerald-600 dark:text-emerald-500">by Total Success AI</p>
        </div>
      </div>
    </div>
  );
}
