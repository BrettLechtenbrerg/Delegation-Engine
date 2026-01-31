"use client";

import { useEffect, useState } from "react";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Grid3X3, Save, Lightbulb, XCircle, Cpu, Users, Crown } from "lucide-react";
import { loadState, saveState } from "@/lib/store";
import { formatHours } from "@/lib/utils";
import { Task, DelegationAction, ACTION_LABELS, ACTION_COLORS, DelegationState } from "@/lib/types";
import Link from "next/link";

export default function DelegationMatrixPage() {
  const [state, setState] = useState<DelegationState | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setState(loadState());
  }, []);

  if (!state) return null;

  const { tasks } = state;

  const updateAction = (taskId: string, action: DelegationAction) => {
    const updated = {
      ...state,
      tasks: state.tasks.map((t) => (t.id === taskId ? { ...t, delegationAction: action } : t)),
    };
    setState(updated);
  };

  const handleSave = () => {
    saveState(state);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const quadrants: { action: DelegationAction; icon: React.ElementType; color: string; bgColor: string; description: string }[] = [
    {
      action: "eliminate",
      icon: XCircle,
      color: "text-red-600",
      bgColor: "bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-800",
      description: "Stop doing this entirely. Does it even need to exist?",
    },
    {
      action: "automate",
      icon: Cpu,
      color: "text-purple-600",
      bgColor: "bg-purple-50 dark:bg-purple-950/20 border-purple-200 dark:border-purple-800",
      description: "Use software, AI, or systems to handle this.",
    },
    {
      action: "delegate",
      icon: Users,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800",
      description: "Hand this to an employee, contractor, or VA.",
    },
    {
      action: "keep",
      icon: Crown,
      color: "text-blue-600",
      bgColor: "bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800",
      description: "Only you can do this. High-value, high-impact work.",
    },
  ];

  if (tasks.length === 0) {
    return (
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Delegation Matrix</h1>
            <p className="text-muted-foreground mt-1">
              Classify each task: Eliminate, Automate, Delegate, or Keep.
            </p>
          </div>
          <Card>
            <CardContent className="p-12 text-center">
              <Grid3X3 className="h-16 w-16 mx-auto text-muted-foreground/30 mb-4" />
              <h3 className="text-lg font-semibold">No tasks to classify yet</h3>
              <p className="text-sm text-muted-foreground mt-2">
                Head to Time Audit first to log your weekly tasks, then come back to classify them.
              </p>
              <Link href="/time-audit">
                <Button className="mt-4 bg-emerald-600 hover:bg-emerald-700">Go to Time Audit</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Delegation Matrix</h1>
            <p className="text-muted-foreground mt-1">
              For each task, decide: Eliminate, Automate, Delegate, or Keep.
            </p>
          </div>
          <Button onClick={handleSave} className="bg-emerald-600 hover:bg-emerald-700">
            <Save className="h-4 w-4 mr-2" />
            {saved ? "Saved!" : "Save"}
          </Button>
        </div>

        <div className="rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 p-4 flex items-start gap-3">
          <Lightbulb className="h-5 w-5 text-amber-500 mt-0.5 shrink-0" />
          <p className="text-sm text-amber-800 dark:text-amber-200">
            <strong>The 80% Rule:</strong> If someone else can do it 80% as well as you, delegate
            it. They&apos;ll improve with practice. &quot;Only I can do it well&quot; is NOT the same as &quot;only I can do it.&quot;
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {quadrants.map((q) => {
            const Icon = q.icon;
            const quadrantTasks = tasks.filter((t) => t.delegationAction === q.action);
            const hours = quadrantTasks.reduce((s, t) => s + t.hoursPerWeek, 0);

            return (
              <Card key={q.action} className={`border ${q.bgColor}`}>
                <CardHeader className="pb-3">
                  <CardTitle className={`flex items-center gap-2 ${q.color}`}>
                    <Icon className="h-5 w-5" />
                    {ACTION_LABELS[q.action]}
                    <Badge variant="secondary" className="ml-auto">
                      {formatHours(hours)}/wk
                    </Badge>
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">{q.description}</p>
                </CardHeader>
                <CardContent className="space-y-2">
                  {quadrantTasks.length > 0 ? (
                    quadrantTasks.map((task) => (
                      <div
                        key={task.id}
                        className="flex items-center justify-between rounded-md bg-background/80 px-3 py-2 text-sm"
                      >
                        <span>{task.name || "Unnamed task"}</span>
                        <span className="text-muted-foreground text-xs">{formatHours(task.hoursPerWeek)}</span>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-muted-foreground italic py-2">No tasks in this quadrant</p>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Classify Your Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {tasks.map((task) => (
                <div key={task.id} className="flex items-center gap-4 py-2 border-b last:border-0">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{task.name || "Unnamed task"}</p>
                    <p className="text-xs text-muted-foreground">{formatHours(task.hoursPerWeek)}/wk</p>
                  </div>
                  <div className="flex gap-1.5">
                    {(["eliminate", "automate", "delegate", "keep"] as DelegationAction[]).map((action) => (
                      <button
                        key={action}
                        onClick={() => updateAction(task.id, action)}
                        className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                          task.delegationAction === action
                            ? ACTION_COLORS[action]
                            : "bg-muted text-muted-foreground hover:bg-muted/80"
                        }`}
                      >
                        {ACTION_LABELS[action]}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
