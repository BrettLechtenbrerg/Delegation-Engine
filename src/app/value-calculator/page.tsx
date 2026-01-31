"use client";

import { useEffect, useState } from "react";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DollarSign, Save, Lightbulb, TrendingUp, Calculator } from "lucide-react";
import { loadState, saveState, updateProfile, calcOwnerHourlyWorth, calcCostRate } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";
import { OwnerProfile, DelegationState } from "@/lib/types";

export default function ValueCalculatorPage() {
  const [state, setState] = useState<DelegationState | null>(null);
  const [profile, setProfile] = useState<OwnerProfile>({
    businessName: "",
    ownerName: "",
    annualRevenue: 0,
    ownerSalary: 0,
    weeklyHours: 50,
    weeksPerYear: 48,
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const s = loadState();
    setState(s);
    if (s.setupComplete) {
      setProfile(s.profile);
    }
  }, []);

  if (!state) return null;

  const hourlyWorth = calcOwnerHourlyWorth(profile);
  const costRate = calcCostRate(profile);
  const totalHoursPerYear = profile.weeklyHours * profile.weeksPerYear;
  const marketRate = profile.ownerSalary > 0 ? profile.ownerSalary / totalHoursPerYear : 0;

  const handleSave = () => {
    updateProfile(profile);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const updateField = (field: keyof OwnerProfile, value: string | number) => {
    setProfile((p) => ({ ...p, [field]: value }));
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Value Calculator</h1>
            <p className="text-muted-foreground mt-1">
              Discover the three prices of your time and what you&apos;re really worth per hour.
            </p>
          </div>
          <Button onClick={handleSave} className="bg-emerald-600 hover:bg-emerald-700">
            <Save className="h-4 w-4 mr-2" />
            {saved ? "Saved!" : "Save Profile"}
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-emerald-600" />
                Business Profile
              </CardTitle>
              <CardDescription>Your business fundamentals</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium block mb-1.5">Business Name</label>
                <input
                  type="text"
                  value={profile.businessName}
                  onChange={(e) => updateField("businessName", e.target.value)}
                  placeholder="Your Company LLC"
                  className="w-full rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="text-sm font-medium block mb-1.5">Your Name</label>
                <input
                  type="text"
                  value={profile.ownerName}
                  onChange={(e) => updateField("ownerName", e.target.value)}
                  placeholder="Jane Smith"
                  className="w-full rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="text-sm font-medium block mb-1.5">Annual Revenue</label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                  <input
                    type="number"
                    value={profile.annualRevenue || ""}
                    onChange={(e) => updateField("annualRevenue", parseFloat(e.target.value) || 0)}
                    placeholder="500000"
                    className="w-full rounded-md border bg-background pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium block mb-1.5">What You Pay Yourself (Annual)</label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                  <input
                    type="number"
                    value={profile.ownerSalary || ""}
                    onChange={(e) => updateField("ownerSalary", parseFloat(e.target.value) || 0)}
                    placeholder="120000"
                    className="w-full rounded-md border bg-background pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium block mb-1.5">Hours/Week</label>
                  <input
                    type="number"
                    value={profile.weeklyHours || ""}
                    onChange={(e) => updateField("weeklyHours", parseFloat(e.target.value) || 0)}
                    className="w-full rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium block mb-1.5">Weeks/Year</label>
                  <input
                    type="number"
                    value={profile.weeksPerYear || ""}
                    onChange={(e) => updateField("weeksPerYear", parseFloat(e.target.value) || 0)}
                    className="w-full rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="border-emerald-200 dark:border-emerald-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-emerald-600" />
                  The Three Prices of Your Time
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-lg bg-blue-50 dark:bg-blue-950/30 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-blue-900 dark:text-blue-100">Pay Rate</p>
                      <p className="text-xs text-blue-700 dark:text-blue-400">What you pay yourself per hour</p>
                    </div>
                    <p className="text-2xl font-bold text-blue-600">
                      {marketRate > 0 ? formatCurrency(marketRate) : "--"}
                    </p>
                  </div>
                </div>
                <div className="rounded-lg bg-amber-50 dark:bg-amber-950/30 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-amber-900 dark:text-amber-100">Cost Rate</p>
                      <p className="text-xs text-amber-700 dark:text-amber-400">
                        Salary + 25% overhead per hour
                      </p>
                    </div>
                    <p className="text-2xl font-bold text-amber-600">
                      {costRate > 0 ? formatCurrency(costRate) : "--"}
                    </p>
                  </div>
                </div>
                <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/30 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-emerald-900 dark:text-emerald-100">
                        Opportunity Rate
                      </p>
                      <p className="text-xs text-emerald-700 dark:text-emerald-400">
                        Revenue generated per hour
                      </p>
                    </div>
                    <p className="text-2xl font-bold text-emerald-600">
                      {hourlyWorth > 0 ? formatCurrency(hourlyWorth) : "--"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 p-4 flex items-start gap-3">
              <Lightbulb className="h-5 w-5 text-amber-500 mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-medium text-amber-900 dark:text-amber-100">
                  Why Opportunity Rate matters most
                </p>
                <p className="text-xs text-amber-800 dark:text-amber-200 mt-1">
                  Your Opportunity Rate ({hourlyWorth > 0 ? formatCurrency(hourlyWorth) : "$???"}
                  /hr) is what you generate in revenue per hour worked. Any task you do that
                  could be hired for less than this number is costing you the difference. That&apos;s
                  the &quot;value leak&quot; the dashboard shows.
                </p>
              </div>
            </div>

            {hourlyWorth > 0 && (
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm text-muted-foreground">
                    <strong>The math:</strong> Every hour you spend on a{" "}
                    <span className="font-medium text-red-600">$20/hr task</span> costs you{" "}
                    <span className="font-medium text-emerald-600">{formatCurrency(hourlyWorth - 20)}</span>{" "}
                    in lost opportunity. That&apos;s{" "}
                    <span className="font-medium">{formatCurrency((hourlyWorth - 20) * profile.weeksPerYear)}</span>{" "}
                    per year for just 1 hour/week of undervalued work.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
