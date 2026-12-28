import type { Metadata } from "next";
import { quarterlyPlan } from "@/data/quarterlyPlan";
import { lastUpdated } from "@/data/site";
import QuarterlyPlanTabs from "@/components/QuarterlyPlanTabs";

export const metadata: Metadata = {
  title: "Optimizely Quarterly Plan — Royal Cyber",
};

export default function QuarterlyPlanPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <div className="mb-5">
        <h1 className="text-2xl font-extrabold text-rc-blue">
          {quarterlyPlan.org} — Optimizely Quarterly Plan
        </h1>
        <p className="mt-1 text-sm text-[#5a6b82]">
          Last updated: {lastUpdated} · Plan generated: {quarterlyPlan.generated} · {quarterlyPlan.fiscalNote}
        </p>
      </div>
      <QuarterlyPlanTabs plan={quarterlyPlan} />
    </div>
  );
}
