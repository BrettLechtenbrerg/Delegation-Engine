"use client";

import { useEffect, useState } from "react";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, Plus, Save, Trash2, Copy, CheckCircle2 } from "lucide-react";
import { loadState, saveState, generateId } from "@/lib/store";
import { JobDescription, DelegationState } from "@/lib/types";
import Link from "next/link";

export default function JobDescriptionsPage() {
  const [state, setState] = useState<DelegationState | null>(null);
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    setState(loadState());
  }, []);

  if (!state) return null;

  const { plans, tasks, jobDescriptions } = state;

  const addJD = (planId: string) => {
    const plan = plans.find((p) => p.id === planId);
    const task = tasks.find((t) => t.id === plan?.taskId);
    const newJD: JobDescription = {
      id: generateId(),
      planId,
      title: task?.name ? `${task.name} Specialist` : "New Role",
      purpose: "",
      responsibilities: [""],
      requirements: [""],
      preferred: [""],
      compensation: plan?.monthlyCost ? `$${plan.monthlyCost}/month` : "",
      arrangement: "",
      generated: false,
    };
    setState({ ...state, jobDescriptions: [...state.jobDescriptions, newJD] });
  };

  const updateJD = (id: string, field: keyof JobDescription, value: JobDescription[keyof JobDescription]) => {
    setState({
      ...state,
      jobDescriptions: state.jobDescriptions.map((j) => (j.id === id ? { ...j, [field]: value } : j)),
    });
  };

  const updateListItem = (jdId: string, field: "responsibilities" | "requirements" | "preferred", index: number, value: string) => {
    const jd = jobDescriptions.find((j) => j.id === jdId);
    if (!jd) return;
    const list = [...jd[field]];
    list[index] = value;
    updateJD(jdId, field, list);
  };

  const addListItem = (jdId: string, field: "responsibilities" | "requirements" | "preferred") => {
    const jd = jobDescriptions.find((j) => j.id === jdId);
    if (!jd) return;
    updateJD(jdId, field, [...jd[field], ""]);
  };

  const removeJD = (id: string) => {
    setState({ ...state, jobDescriptions: state.jobDescriptions.filter((j) => j.id !== id) });
  };

  const handleSave = () => {
    saveState(state);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const copyToClipboard = (jd: JobDescription) => {
    const text = `
${jd.title}

Purpose: ${jd.purpose}

Responsibilities:
${jd.responsibilities.filter(Boolean).map((r) => `- ${r}`).join("\n")}

Requirements:
${jd.requirements.filter(Boolean).map((r) => `- ${r}`).join("\n")}

Preferred:
${jd.preferred.filter(Boolean).map((r) => `- ${r}`).join("\n")}

Compensation: ${jd.compensation}
Arrangement: ${jd.arrangement}
    `.trim();
    navigator.clipboard.writeText(text);
    setCopied(jd.id);
    setTimeout(() => setCopied(null), 2000);
  };

  if (plans.length === 0) {
    return (
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Job Descriptions</h1>
            <p className="text-muted-foreground mt-1">Generate job descriptions from your delegation plans.</p>
          </div>
          <Card>
            <CardContent className="p-12 text-center">
              <FileText className="h-16 w-16 mx-auto text-muted-foreground/30 mb-4" />
              <h3 className="text-lg font-semibold">No delegation plans yet</h3>
              <p className="text-sm text-muted-foreground mt-2">
                Create delegation plans first, then generate job descriptions from them.
              </p>
              <Link href="/delegation-plans">
                <Button className="mt-4 bg-emerald-600 hover:bg-emerald-700">Go to Plans</Button>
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
            <h1 className="text-3xl font-bold tracking-tight">Job Descriptions</h1>
            <p className="text-muted-foreground mt-1">Create compelling, outcome-focused job descriptions.</p>
          </div>
          <Button onClick={handleSave} className="bg-emerald-600 hover:bg-emerald-700">
            <Save className="h-4 w-4 mr-2" />
            {saved ? "Saved!" : "Save"}
          </Button>
        </div>

        {plans.filter((p) => !jobDescriptions.some((j) => j.planId === p.id)).length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Plans Needing Job Descriptions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {plans
                .filter((p) => !jobDescriptions.some((j) => j.planId === p.id))
                .map((plan) => {
                  const task = tasks.find((t) => t.id === plan.taskId);
                  return (
                    <div key={plan.id} className="flex items-center justify-between py-2 border-b last:border-0">
                      <span className="text-sm">{task?.name || "Unnamed"} - {plan.who || "TBD"}</span>
                      <Button size="sm" variant="outline" onClick={() => addJD(plan.id)}>
                        <Plus className="h-3.5 w-3.5 mr-1" /> Create JD
                      </Button>
                    </div>
                  );
                })}
            </CardContent>
          </Card>
        )}

        {jobDescriptions.map((jd) => (
          <Card key={jd.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-emerald-600" />
                  <input
                    type="text"
                    value={jd.title}
                    onChange={(e) => updateJD(jd.id, "title", e.target.value)}
                    className="bg-transparent border-none text-lg font-semibold focus:outline-none focus:ring-0 p-0"
                  />
                </CardTitle>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => copyToClipboard(jd)}>
                    {copied === jd.id ? <CheckCircle2 className="h-3.5 w-3.5 mr-1" /> : <Copy className="h-3.5 w-3.5 mr-1" />}
                    {copied === jd.id ? "Copied!" : "Copy"}
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => removeJD(jd.id)} className="text-red-500 hover:text-red-700">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Purpose (Why does this role exist?)</label>
                <textarea
                  value={jd.purpose}
                  onChange={(e) => updateJD(jd.id, "purpose", e.target.value)}
                  placeholder="This role exists to..."
                  rows={2}
                  className="w-full rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Key Responsibilities</label>
                {jd.responsibilities.map((r, i) => (
                  <input
                    key={i}
                    type="text"
                    value={r}
                    onChange={(e) => updateListItem(jd.id, "responsibilities", i, e.target.value)}
                    placeholder={`Responsibility ${i + 1}`}
                    className="w-full rounded-md border bg-background px-3 py-2 text-sm mb-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                ))}
                <Button size="sm" variant="ghost" onClick={() => addListItem(jd.id, "responsibilities")}>
                  <Plus className="h-3.5 w-3.5 mr-1" /> Add
                </Button>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1">Requirements</label>
                {jd.requirements.map((r, i) => (
                  <input
                    key={i}
                    type="text"
                    value={r}
                    onChange={(e) => updateListItem(jd.id, "requirements", i, e.target.value)}
                    placeholder={`Requirement ${i + 1}`}
                    className="w-full rounded-md border bg-background px-3 py-2 text-sm mb-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                ))}
                <Button size="sm" variant="ghost" onClick={() => addListItem(jd.id, "requirements")}>
                  <Plus className="h-3.5 w-3.5 mr-1" /> Add
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Compensation</label>
                  <input
                    type="text"
                    value={jd.compensation}
                    onChange={(e) => updateJD(jd.id, "compensation", e.target.value)}
                    placeholder="$2,000/month"
                    className="w-full rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1">Work Arrangement</label>
                  <input
                    type="text"
                    value={jd.arrangement}
                    onChange={(e) => updateJD(jd.id, "arrangement", e.target.value)}
                    placeholder="Remote, M-F 9-5 EST"
                    className="w-full rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
}
