"use client";

import { useEffect, useState } from "react";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Clock,
  DollarSign,
  Target,
  TrendingUp,
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  Zap,
} from "lucide-react";
import Link from "next/link";
import {
  loadState,
  calcOwnerHourlyWorth,
  calcTotalWeeklyHours,
  calcDelegatableHours,
  calcWeeklyValueLeaked,
  calcAnnualDelegationROI,
} from "@/lib/store";
import { formatCurrency, formatHours } from "@/lib/utils";
import { DelegationState } from "@/lib/types";

export default function DashboardPage() {
  const [state, setState] = useState<DelegationState | null>(null);

  useEffect(() => {
    setState(loadState());
  }, []);

  if (!state) return null;

  const { profile, tasks, plans } = state;
  const hourlyWorth = calcOwnerHourlyWorth(profile);
  const totalHours = calcTotalWeeklyHours(tasks);
  const delegatableHours = calcDelegatableHours(tasks);
  const weeklyLeak = calcWeeklyValueLeaked(tasks, hourlyWorth);
  const annualROI = calcAnnualDelegationROI(tasks, plans, hourlyWorth, profile.weeksPerYear || 48);
  const keepTasks = tasks.filter((t) => t.delegationAction === "keep").length;
  const delegateTasks = tasks.filter((t) => t.delegationAction === "delegate").length;
  const eliminateTasks = tasks.filter((t) => t.delegationAction === "eliminate").length;
  const automateTasks = tasks.filter((t) => t.delegationAction === "automate").length;

  const hasProfile = state.setupComplete;
  const hasTasks = tasks.length > 0;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Delegation Engine</h1>
          <p className="text-muted-foreground mt-1">
            What should you stop doing? Find out what&apos;s costing you and take it off your plate.
          </p>
        </div>

        {!hasProfile && (
          <Card className="border-emerald-200 dark:border-emerald-800 bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/40 dark:to-teal-950/40">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-700 flex items-center justify-center shrink-0">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-emerald-900 dark:text-emerald-100">
                    Welcome to the Delegation Engine
                  </h3>
                  <p className="text-sm text-emerald-800 dark:text-emerald-200 mt-1">
                    Start by setting up your business profile, then audit your time to discover
                    what you should stop doing. Most owners find 60-70% of their time is on tasks worth $25/hr or less.
                  </p>
                  <div className="flex gap-3 mt-4">
                    <Link href="/value-calculator">
                      <Button className="bg-emerald-600 hover:bg-emerald-700">
                        Set Up Profile <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                    <Link href="/time-audit">
                      <Button variant="outline">Start Time Audit</Button>
                    </Link>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Your Hourly Worth</CardTitle>
              <DollarSign className="h-4 w-4 text-emerald-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{hourlyWorth > 0 ? formatCurrency(hourlyWorth) : "--"}</div>
              <p className="text-xs text-muted-foreground">Revenue / Hours worked</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Hours Tracked</CardTitle>
              <Clock className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalHours > 0 ? formatHours(totalHours) : "--"}/wk</div>
              <p className="text-xs text-muted-foreground">Across {tasks.length} tasks</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Hours to Reclaim</CardTitle>
              <Zap className="h-4 w-4 text-amber-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-amber-600">
                {delegatableHours > 0 ? formatHours(delegatableHours) : "--"}/wk
              </div>
              <p className="text-xs text-muted-foreground">Ready to delegate or eliminate</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Weekly Value Leaked</CardTitle>
              <AlertTriangle className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">
                {weeklyLeak > 0 ? formatCurrency(weeklyLeak) : "--"}
              </div>
              <p className="text-xs text-muted-foreground">Doing below-your-worth tasks</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-emerald-600" />
                Annual Delegation ROI
              </CardTitle>
            </CardHeader>
            <CardContent>
              {annualROI > 0 ? (
                <div className="text-center py-4">
                  <p className="text-4xl font-bold text-emerald-600">{formatCurrency(annualROI)}</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Projected annual value from delegating {formatHours(delegatableHours)}/week
                  </p>
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <TrendingUp className="h-12 w-12 mx-auto mb-3 opacity-30" />
                  <p className="text-sm">Complete time audit &amp; value calculator to see ROI</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-emerald-600" />
                Delegation Matrix
              </CardTitle>
            </CardHeader>
            <CardContent>
              {hasTasks ? (
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-lg bg-red-50 dark:bg-red-950/30 p-4 text-center">
                    <p className="text-2xl font-bold text-red-600">{eliminateTasks}</p>
                    <p className="text-xs text-red-700 dark:text-red-400 font-medium">Eliminate</p>
                  </div>
                  <div className="rounded-lg bg-purple-50 dark:bg-purple-950/30 p-4 text-center">
                    <p className="text-2xl font-bold text-purple-600">{automateTasks}</p>
                    <p className="text-xs text-purple-700 dark:text-purple-400 font-medium">Automate</p>
                  </div>
                  <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/30 p-4 text-center">
                    <p className="text-2xl font-bold text-emerald-600">{delegateTasks}</p>
                    <p className="text-xs text-emerald-700 dark:text-emerald-400 font-medium">Delegate</p>
                  </div>
                  <div className="rounded-lg bg-blue-50 dark:bg-blue-950/30 p-4 text-center">
                    <p className="text-2xl font-bold text-blue-600">{keepTasks}</p>
                    <p className="text-xs text-blue-700 dark:text-blue-400 font-medium">Keep</p>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Target className="h-12 w-12 mx-auto mb-3 opacity-30" />
                  <p className="text-sm">Add tasks in Time Audit to see your matrix</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link href="/time-audit" className="block">
            <Card className="h-full hover:border-emerald-300 dark:hover:border-emerald-700 transition-colors cursor-pointer">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-950/50 flex items-center justify-center">
                  <Clock className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium">Time Audit</p>
                  <p className="text-xs text-muted-foreground">
                    {hasTasks ? `${tasks.length} tasks logged` : "Track your weekly hours"}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 ml-auto text-muted-foreground" />
              </CardContent>
            </Card>
          </Link>
          <Link href="/delegation-matrix" className="block">
            <Card className="h-full hover:border-emerald-300 dark:hover:border-emerald-700 transition-colors cursor-pointer">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-950/50 flex items-center justify-center">
                  <Target className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <p className="font-medium">Delegation Matrix</p>
                  <p className="text-xs text-muted-foreground">Classify each task</p>
                </div>
                <ArrowRight className="h-4 w-4 ml-auto text-muted-foreground" />
              </CardContent>
            </Card>
          </Link>
          <Link href="/delegation-plans" className="block">
            <Card className="h-full hover:border-emerald-300 dark:hover:border-emerald-700 transition-colors cursor-pointer">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-950/50 flex items-center justify-center">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                </div>
                <div>
                  <p className="font-medium">Delegation Plans</p>
                  <p className="text-xs text-muted-foreground">
                    {plans.length > 0 ? `${plans.length} plans created` : "Build handoff plans"}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 ml-auto text-muted-foreground" />
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </DashboardLayout>
  );
}
