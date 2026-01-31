"use client";

import { DelegationState, OwnerProfile, Task, DelegationPlan, JobDescription } from "./types";

const STORAGE_KEY = "delegation-engine-state";

export const DEFAULT_PROFILE: OwnerProfile = {
  businessName: "",
  ownerName: "",
  annualRevenue: 0,
  ownerSalary: 0,
  weeklyHours: 50,
  weeksPerYear: 48,
};

export const DEFAULT_STATE: DelegationState = {
  profile: DEFAULT_PROFILE,
  tasks: [],
  plans: [],
  jobDescriptions: [],
  setupComplete: false,
};

export function loadState(): DelegationState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    return JSON.parse(raw) as DelegationState;
  } catch {
    return DEFAULT_STATE;
  }
}

export function saveState(state: DelegationState): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function updateProfile(profile: OwnerProfile): void {
  const state = loadState();
  state.profile = profile;
  state.setupComplete = true;
  saveState(state);
}

export function addTask(task: Task): void {
  const state = loadState();
  state.tasks.push(task);
  saveState(state);
}

export function updateTask(task: Task): void {
  const state = loadState();
  state.tasks = state.tasks.map((t) => (t.id === task.id ? task : t));
  saveState(state);
}

export function deleteTask(taskId: string): void {
  const state = loadState();
  state.tasks = state.tasks.filter((t) => t.id !== taskId);
  saveState(state);
}

export function addPlan(plan: DelegationPlan): void {
  const state = loadState();
  state.plans.push(plan);
  saveState(state);
}

export function updatePlan(plan: DelegationPlan): void {
  const state = loadState();
  state.plans = state.plans.map((p) => (p.id === plan.id ? plan : p));
  saveState(state);
}

export function deletePlan(planId: string): void {
  const state = loadState();
  state.plans = state.plans.filter((p) => p.id !== planId);
  saveState(state);
}

export function addJobDescription(jd: JobDescription): void {
  const state = loadState();
  state.jobDescriptions.push(jd);
  saveState(state);
}

export function updateJobDescription(jd: JobDescription): void {
  const state = loadState();
  state.jobDescriptions = state.jobDescriptions.map((j) => (j.id === jd.id ? jd : j));
  saveState(state);
}

// Calculation helpers
export function calcOwnerHourlyWorth(profile: OwnerProfile): number {
  const totalHours = profile.weeklyHours * profile.weeksPerYear;
  if (totalHours === 0) return 0;
  return profile.annualRevenue / totalHours;
}

export function calcCostRate(profile: OwnerProfile): number {
  const overhead = profile.ownerSalary * 0.25;
  const totalHours = profile.weeklyHours * profile.weeksPerYear;
  if (totalHours === 0) return 0;
  return (profile.ownerSalary + overhead) / totalHours;
}

export function calcTotalWeeklyHours(tasks: Task[]): number {
  return tasks.reduce((sum, t) => sum + t.hoursPerWeek, 0);
}

export function calcDelegatableHours(tasks: Task[]): number {
  return tasks
    .filter((t) => t.delegationAction === "delegate" || t.delegationAction === "eliminate" || t.delegationAction === "automate")
    .reduce((sum, t) => sum + t.hoursPerWeek, 0);
}

export function calcWeeklyValueLeaked(tasks: Task[], hourlyWorth: number): number {
  return tasks
    .filter((t) => !t.onlyOwnerCanDo && t.delegationAction !== "keep")
    .reduce((sum, t) => sum + t.hoursPerWeek * hourlyWorth, 0);
}

export function calcAnnualDelegationROI(
  tasks: Task[],
  plans: DelegationPlan[],
  hourlyWorth: number,
  weeksPerYear: number
): number {
  const hoursFreed = calcDelegatableHours(tasks);
  const annualValueRecovered = hoursFreed * hourlyWorth * weeksPerYear;
  const annualDelegationCost = plans.reduce((sum, p) => sum + p.monthlyCost * 12, 0);
  return annualValueRecovered - annualDelegationCost;
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}
