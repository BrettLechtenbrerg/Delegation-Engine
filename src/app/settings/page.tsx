"use client";

import { useEffect, useState } from "react";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Settings, Download, Trash2, AlertTriangle } from "lucide-react";
import { loadState, saveState, DEFAULT_STATE } from "@/lib/store";
import { DelegationState } from "@/lib/types";

export default function SettingsPage() {
  const [state, setState] = useState<DelegationState | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    setState(loadState());
  }, []);

  if (!state) return null;

  const exportData = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `delegation-engine-export-${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string) as DelegationState;
        saveState(data);
        setState(data);
      } catch {
        alert("Invalid file format");
      }
    };
    reader.readAsText(file);
  };

  const resetAll = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    saveState(DEFAULT_STATE);
    setState(DEFAULT_STATE);
    setConfirmReset(false);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground mt-1">Export your data, import backups, or reset.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-emerald-600" />
                Export Data
              </CardTitle>
              <CardDescription>Download all your data as a JSON file.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={exportData} className="bg-emerald-600 hover:bg-emerald-700">
                <Download className="h-4 w-4 mr-2" />
                Export JSON
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-blue-600" />
                Import Data
              </CardTitle>
              <CardDescription>Restore from a previous export.</CardDescription>
            </CardHeader>
            <CardContent>
              <input
                type="file"
                accept=".json"
                onChange={importData}
                className="text-sm file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100 dark:file:bg-emerald-950/50 dark:file:text-emerald-400"
              />
            </CardContent>
          </Card>
        </div>

        <Card className="border-red-200 dark:border-red-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-600">
              <AlertTriangle className="h-5 w-5" />
              Danger Zone
            </CardTitle>
            <CardDescription>This will permanently delete all your data.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              variant="destructive"
              onClick={resetAll}
            >
              <Trash2 className="h-4 w-4 mr-2" />
              {confirmReset ? "Click again to confirm reset" : "Reset All Data"}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>Delegation Engine by Total Success AI</span>
              <span>Data stored locally in your browser</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
