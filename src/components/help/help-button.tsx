"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { HelpCircle, Clock, DollarSign, Grid3X3, ClipboardList, FileText, Lightbulb, Target, Sparkles } from "lucide-react";

const steps = [
  {
    icon: Clock,
    color: "from-blue-500 to-blue-600",
    title: "Step 1: Time Audit",
    subtitle: "Track where your hours go",
    description:
      "Log every task you do in a typical week with hours spent. Be honest -- include interruptions, email, and the tasks you think 'only take a minute.' This is the foundation everything builds on.",
    tip: "Most owners discover 60-70% of their time is spent on tasks worth $25/hr or less.",
  },
  {
    icon: DollarSign,
    color: "from-emerald-500 to-emerald-600",
    title: "Step 2: Value Calculator",
    subtitle: "Know what your time is really worth",
    description:
      "Enter your revenue, salary, and hours to calculate three prices of your time: what you pay yourself, what you cost (fully loaded), and what you're actually worth per hour based on revenue generated.",
    tip: "Your Opportunity Rate (revenue / hours) is the number that matters most for delegation decisions.",
  },
  {
    icon: Grid3X3,
    color: "from-purple-500 to-purple-600",
    title: "Step 3: Delegation Matrix",
    subtitle: "Decide: Eliminate, Automate, Delegate, or Keep",
    description:
      "Every task gets sorted into one of four quadrants. Be ruthless -- just because you CAN do something doesn't mean you SHOULD. If someone else can do it 80% as well, that's good enough.",
    tip: "The 80% Rule: If someone can do it 80% as well as you, delegate it. They'll improve.",
  },
  {
    icon: ClipboardList,
    color: "from-amber-500 to-amber-600",
    title: "Step 4: Delegation Plans",
    subtitle: "Create actionable handoff plans",
    description:
      "For your top delegation priorities, build detailed plans: who takes over, what training they need, success metrics, timeline, and escalation paths. This prevents the #1 delegation failure: unclear expectations.",
    tip: "Use the 4-phase training: Watch -> Learn -> Try -> Do. Don't skip steps.",
  },
  {
    icon: FileText,
    color: "from-rose-500 to-rose-600",
    title: "Step 5: Job Descriptions",
    subtitle: "Hire the right person",
    description:
      "Generate professional job descriptions from your delegation plans. Each description focuses on outcomes (not just tasks) and includes culture fit criteria from your brand values.",
    tip: "Hire character, train skill. Lead with your company's mission and values.",
  },
];

export function HelpButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="ghost" size="sm" className="gap-2" onClick={() => setOpen(true)}>
        <HelpCircle className="h-4 w-4" />
        <span className="hidden sm:inline">Help</span>
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-600 to-emerald-700 flex items-center justify-center">
                <Target className="w-4 h-4 text-white" />
              </div>
              Delegation Engine Guide
            </DialogTitle>
            <DialogDescription>
              Stop doing $15/hr work when you&apos;re worth $250/hr. Follow these 5 steps to reclaim your time.
            </DialogDescription>
          </DialogHeader>

          <div className="overflow-y-auto flex-1 -mx-6 px-6 space-y-4 py-4">
            <div className="rounded-lg bg-gradient-to-br from-emerald-50 to-slate-50 dark:from-emerald-950/40 dark:to-slate-950/40 border border-emerald-200 dark:border-emerald-800 p-5 space-y-3">
              <h3 className="font-semibold text-emerald-900 dark:text-emerald-100 flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                Breaking the Owner&apos;s Trap
              </h3>
              <p className="text-sm text-emerald-800 dark:text-emerald-200">
                Most business owners are stuck in a cycle: can&apos;t afford help because they&apos;re too busy
                doing everything themselves, which keeps revenue flat. The Delegation Engine breaks
                this cycle by showing you exactly what to stop doing, what it&apos;s costing you, and how
                to hand it off successfully.
              </p>
            </div>

            {steps.map((step, index) => (
              <div key={index} className="rounded-lg border p-4 space-y-3">
                <div className="flex items-start gap-3">
                  <div
                    className={`w-10 h-10 rounded-lg bg-gradient-to-br ${step.color} flex items-center justify-center shrink-0`}
                  >
                    <step.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.subtitle}</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{step.description}</p>
                <div className="flex items-start gap-2 rounded-md bg-amber-50 dark:bg-amber-950/30 p-3">
                  <Lightbulb className="h-4 w-4 text-amber-500 mt-0.5 shrink-0" />
                  <p className="text-xs text-amber-800 dark:text-amber-200">{step.tip}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t pt-4">
            <Button onClick={() => setOpen(false)} className="w-full bg-emerald-600 hover:bg-emerald-700">
              Got it, let&apos;s delegate!
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
