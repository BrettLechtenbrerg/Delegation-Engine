"use client";

import { useEffect, useState } from "react";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Plus, Trash2, Lightbulb, Save } from "lucide-react";
import { loadState, saveState, generateId } from "@/lib/store";
import { formatHours } from "@/lib/utils";
import {
  Task,
  TaskCategory,
  CATEGORY_LABELS,
  CATEGORY_MARKET_RATES,
  VALUE_TIER_RANGES,
  ValueTier,
  DelegationState,
} from "@/lib/types";

const EMPTY_TASK: Omit<Task, "id"> = {
  name: "",
  category: "admin",
  hoursPerWeek: 0,
  valueTier: 1,
  onlyOwnerCanDo: false,
  delegationAction: "keep",
  delegationEase: 5,
  notes: "",
};

export default function TimeAuditPage() {
  const [state, setState] = useState<DelegationState | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setState(loadState());
  }, []);

  if (!state) return null;

  const { tasks } = state;
  const totalHours = tasks.reduce((s, t) => s + t.hoursPerWeek, 0);

  const addTask = () => {
    const newTask: Task = { ...EMPTY_TASK, id: generateId() };
    const updated = { ...state, tasks: [...state.tasks, newTask] };
    setState(updated);
  };

  const updateTask = (id: string, field: keyof Task, value: Task[keyof Task]) => {
    const updated = {
      ...state,
      tasks: state.tasks.map((t) => (t.id === id ? { ...t, [field]: value } : t)),
    };
    setState(updated);
  };

  const removeTask = (id: string) => {
    const updated = { ...state, tasks: state.tasks.filter((t) => t.id !== id) };
    setState(updated);
  };

  const handleSave = () => {
    saveState(state);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const categoryKeys = Object.keys(CATEGORY_LABELS) as TaskCategory[];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Time Audit</h1>
            <p className="text-muted-foreground mt-1">
              Log every task you do in a typical week. Be brutally honest.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant={totalHours > 0 ? "info" : "secondary"} className="text-sm px-3 py-1">
              <Clock className="h-3.5 w-3.5 mr-1.5" />
              {formatHours(totalHours)}/week total
            </Badge>
            <Button onClick={handleSave} className="bg-emerald-600 hover:bg-emerald-700">
              <Save className="h-4 w-4 mr-2" />
              {saved ? "Saved!" : "Save"}
            </Button>
          </div>
        </div>

        <div className="rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 p-4 flex items-start gap-3">
          <Lightbulb className="h-5 w-5 text-amber-500 mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-medium text-amber-900 dark:text-amber-100">
              Be ruthless and honest
            </p>
            <p className="text-xs text-amber-800 dark:text-amber-200 mt-1">
              Include EVERYTHING: email, scheduling, &quot;quick&quot; tasks that take 2 minutes
              but happen 30 times a day, interruptions, social media scrolling disguised as
              &quot;marketing research.&quot; Most owners undercount by 30-40%.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {tasks.map((task, i) => (
            <Card key={task.id}>
              <CardContent className="p-4">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                  <div className="md:col-span-3">
                    <label className="text-xs font-medium text-muted-foreground block mb-1">
                      Task Name
                    </label>
                    <input
                      type="text"
                      value={task.name}
                      onChange={(e) => updateTask(task.id, "name", e.target.value)}
                      placeholder="e.g., Answering emails"
                      className="w-full rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="text-xs font-medium text-muted-foreground block mb-1">
                      Category
                    </label>
                    <select
                      value={task.category}
                      onChange={(e) => updateTask(task.id, "category", e.target.value)}
                      className="w-full rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      {categoryKeys.map((cat) => (
                        <option key={cat} value={cat}>
                          {CATEGORY_LABELS[cat]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="md:col-span-1.5">
                    <label className="text-xs font-medium text-muted-foreground block mb-1">
                      Hrs/Week
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="80"
                      step="0.5"
                      value={task.hoursPerWeek || ""}
                      onChange={(e) => updateTask(task.id, "hoursPerWeek", parseFloat(e.target.value) || 0)}
                      className="w-full rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="text-xs font-medium text-muted-foreground block mb-1">
                      Value Tier
                    </label>
                    <select
                      value={task.valueTier}
                      onChange={(e) => updateTask(task.id, "valueTier", parseInt(e.target.value) as ValueTier)}
                      className="w-full rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      {([1, 2, 3, 4, 5, 6] as ValueTier[]).map((tier) => (
                        <option key={tier} value={tier}>
                          T{tier}: {VALUE_TIER_RANGES[tier].range}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="md:col-span-2 flex items-end gap-2">
                    <label className="flex items-center gap-2 cursor-pointer mt-4">
                      <input
                        type="checkbox"
                        checked={task.onlyOwnerCanDo}
                        onChange={(e) => updateTask(task.id, "onlyOwnerCanDo", e.target.checked)}
                        className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
                      />
                      <span className="text-xs font-medium">Only I can do this</span>
                    </label>
                  </div>

                  <div className="md:col-span-1 flex items-end justify-end">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeTask(task.id)}
                      className="text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/30"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Button onClick={addTask} variant="outline" className="w-full border-dashed">
          <Plus className="h-4 w-4 mr-2" />
          Add Task
        </Button>

        {tasks.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Hours by Category</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {categoryKeys
                  .map((cat) => ({
                    cat,
                    hours: tasks.filter((t) => t.category === cat).reduce((s, t) => s + t.hoursPerWeek, 0),
                  }))
                  .filter((c) => c.hours > 0)
                  .sort((a, b) => b.hours - a.hours)
                  .map(({ cat, hours }) => (
                    <div key={cat} className="flex items-center gap-3">
                      <span className="text-sm text-muted-foreground w-40 shrink-0">
                        {CATEGORY_LABELS[cat]}
                      </span>
                      <div className="flex-1 h-6 rounded-full bg-muted overflow-hidden">
                        <div
                          className="h-full rounded-full bg-emerald-500"
                          style={{ width: `${totalHours > 0 ? (hours / totalHours) * 100 : 0}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium w-16 text-right">{formatHours(hours)}</span>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
