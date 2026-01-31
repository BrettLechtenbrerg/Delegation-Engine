"use client";

import { useEffect, useState } from "react";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ClipboardList, Plus, Save, Trash2, Lightbulb, CheckCircle2 } from "lucide-react";
import { loadState, saveState, generateId } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";
import { DelegationPlan, DelegationState } from "@/lib/types";
import Link from "next/link";

export default function DelegationPlansPage() {
  const [state, setState] = useState<DelegationState | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setState(loadState());
  }, []);

  if (!state) return null;

  const { tasks, plans } = state;
  const delegatableTasks = tasks.filter((t) => t.delegationAction === "delegate");

  const addPlan = (taskId: string) => {
    const task = tasks.find((t) => t.id === taskId);
    if (!task) return;
    const newPlan: DelegationPlan = {
      id: generateId(),
      taskId,
      who: "",
      roleType: "va",
      monthlyCost: 0,
      timeline: "30 days",
      trainingPlan: "",
      successMetrics: "",
      status: "planned",
    };
    setState({ ...state, plans: [...state.plans, newPlan] });
  };

  const updatePlan = (id: string, field: keyof DelegationPlan, value: DelegationPlan[keyof DelegationPlan]) => {
    setState({
      ...state,
      plans: state.plans.map((p) => (p.id === id ? { ...p, [field]: value } : p)),
    });
  };

  const removePlan = (id: string) => {
    setState({ ...state, plans: state.plans.filter((p) => p.id !== id) });
  };

  const handleSave = () => {
    saveState(state);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const totalMonthlyCost = plans.reduce((s, p) => s + p.monthlyCost, 0);

  if (delegatableTasks.length === 0 && plans.length === 0) {
    return (
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Delegation Plans</h1>
            <p className="text-muted-foreground mt-1">Create detailed handoff plans for successful delegation.</p>
          </div>
          <Card>
            <CardContent className="p-12 text-center">
              <ClipboardList className="h-16 w-16 mx-auto text-muted-foreground/30 mb-4" />
              <h3 className="text-lg font-semibold">No tasks marked for delegation yet</h3>
              <p className="text-sm text-muted-foreground mt-2">
                Go to the Delegation Matrix and mark tasks as &quot;Delegate&quot; first.
              </p>
              <Link href="/delegation-matrix">
                <Button className="mt-4 bg-emerald-600 hover:bg-emerald-700">Go to Matrix</Button>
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
            <h1 className="text-3xl font-bold tracking-tight">Delegation Plans</h1>
            <p className="text-muted-foreground mt-1">
              Build detailed handoff plans for each task you&apos;re delegating.
            </p>
          </div>
          <div className="flex gap-3">
            {totalMonthlyCost > 0 && (
              <Badge variant="info" className="text-sm px-3 py-1">
                {formatCurrency(totalMonthlyCost)}/mo total cost
              </Badge>
            )}
            <Button onClick={handleSave} className="bg-emerald-600 hover:bg-emerald-700">
              <Save className="h-4 w-4 mr-2" />
              {saved ? "Saved!" : "Save"}
            </Button>
          </div>
        </div>

        <div className="rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 p-4 flex items-start gap-3">
          <Lightbulb className="h-5 w-5 text-amber-500 mt-0.5 shrink-0" />
          <p className="text-sm text-amber-800 dark:text-amber-200">
            <strong>The 4-Phase Training:</strong> Watch (they observe you) &rarr; Learn (you
            explain as they try) &rarr; Try (they do it, you review) &rarr; Do (full ownership
            with check-ins). Don&apos;t skip steps.
          </p>
        </div>

        {/* Tasks needing plans */}
        {delegatableTasks.filter((t) => !plans.some((p) => p.taskId === t.id)).length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Tasks Needing Plans</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {delegatableTasks
                .filter((t) => !plans.some((p) => p.taskId === t.id))
                .map((task) => (
                  <div key={task.id} className="flex items-center justify-between py-2 border-b last:border-0">
                    <span className="text-sm">{task.name || "Unnamed task"}</span>
                    <Button size="sm" variant="outline" onClick={() => addPlan(task.id)}>
                      <Plus className="h-3.5 w-3.5 mr-1" /> Create Plan
                    </Button>
                  </div>
                ))}
            </CardContent>
          </Card>
        )}

        {/* Existing plans */}
        {plans.map((plan) => {
          const task = tasks.find((t) => t.id === plan.taskId);
          return (
            <Card key={plan.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                    {task?.name || "Delegation Plan"}
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <select
                      value={plan.status}
                      onChange={(e) => updatePlan(plan.id, "status", e.target.value as DelegationPlan["status"])}
                      className="rounded-md border bg-background px-2 py-1 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      <option value="planned">Planned</option>
                      <option value="in-progress">In Progress</option>
                      <option value="delegated">Delegated</option>
                    </select>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removePlan(plan.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-muted-foreground block mb-1">Who Will Take This Over?</label>
                    <input
                      type="text"
                      value={plan.who}
                      onChange={(e) => updatePlan(plan.id, "who", e.target.value)}
                      placeholder="Name or 'New hire needed'"
                      className="w-full rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground block mb-1">Role Type</label>
                    <select
                      value={plan.roleType}
                      onChange={(e) => updatePlan(plan.id, "roleType", e.target.value as DelegationPlan["roleType"])}
                      className="w-full rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      <option value="existing-team">Existing Team Member</option>
                      <option value="employee">New Employee</option>
                      <option value="contractor">Contractor</option>
                      <option value="va">Virtual Assistant</option>
                      <option value="freelancer">Freelancer</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground block mb-1">Monthly Cost</label>
                    <input
                      type="number"
                      value={plan.monthlyCost || ""}
                      onChange={(e) => updatePlan(plan.id, "monthlyCost", parseFloat(e.target.value) || 0)}
                      placeholder="2000"
                      className="w-full rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground block mb-1">Timeline to Full Ownership</label>
                    <input
                      type="text"
                      value={plan.timeline}
                      onChange={(e) => updatePlan(plan.id, "timeline", e.target.value)}
                      placeholder="30 days"
                      className="w-full rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Training Plan</label>
                  <textarea
                    value={plan.trainingPlan}
                    onChange={(e) => updatePlan(plan.id, "trainingPlan", e.target.value)}
                    placeholder="Week 1: Shadow me on calls. Week 2: Handle with me reviewing. Week 3: Independent with daily check-in. Week 4: Full ownership."
                    rows={3}
                    className="w-full rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Success Metrics</label>
                  <textarea
                    value={plan.successMetrics}
                    onChange={(e) => updatePlan(plan.id, "successMetrics", e.target.value)}
                    placeholder="Response time under 2 hours. Customer satisfaction stays above 90%. Zero escalations that weren't warranted."
                    rows={2}
                    className="w-full rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                  />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </DashboardLayout>
  );
}
