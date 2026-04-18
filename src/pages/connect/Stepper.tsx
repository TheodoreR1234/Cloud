import React from "react";
import { Check, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

export type StepId =
  | "objective"
  | "categories"
  | "tenders"
  | "exposures"
  | "packages"
  | "review";

export const STEPS: { id: StepId; label: string; shortLabel: string }[] = [
  { id: "objective", label: "Objective", shortLabel: "Objective" },
  { id: "tenders", label: "Tenders", shortLabel: "Tenders" },
  { id: "categories", label: "Categories", shortLabel: "Categories" },
  { id: "exposures", label: "Exposures", shortLabel: "Exposures" },
  { id: "packages", label: "Packages", shortLabel: "Packages" },
  { id: "review", label: "Review & Bid", shortLabel: "Bid" },
];

interface StepperProps {
  current: StepId;
  completed: Set<StepId>;
  isDark: boolean;
  onJump: (step: StepId) => void;
  compact?: boolean;
}

export function Stepper({
  current,
  completed,
  isDark,
  onJump,
  compact = false,
}: StepperProps) {
  return (
    <div
      className={cn(
        "flex w-max shrink-0 items-center flex-nowrap whitespace-nowrap rounded-full border shadow-sm backdrop-blur-xl",
        compact ? "gap-1 p-0.5" : "gap-2 p-1",
        isDark
          ? "border-slate-800/80 bg-slate-950/60"
          : "border-slate-200/80 bg-white/80"
      )}
    >
      {STEPS.map((step, index) => {
        const isActive = step.id === current;
        const isDone = completed.has(step.id) && !isActive;
        const isReachable = isDone || isActive;
        return (
          <React.Fragment key={step.id}>
            <button
              type="button"
              disabled={!isReachable}
              onClick={() => isReachable && onJump(step.id)}
              className={cn(
                "inline-flex shrink-0 items-center gap-2 rounded-full font-medium transition-colors",
                compact
                  ? "px-2.5 py-1 text-[11px]"
                  : "px-3 py-1.5 text-xs sm:text-sm",
                isActive
                  ? isDark
                    ? "bg-slate-800 text-slate-100"
                    : "bg-slate-100 text-slate-900"
                  : isDone
                    ? isDark
                      ? "text-slate-200 hover:bg-slate-800"
                      : "text-slate-800 hover:bg-slate-100"
                    : isDark
                      ? "text-slate-500"
                      : "text-slate-400",
                !isReachable && "cursor-not-allowed"
              )}
            >
              <span
                className={cn(
                  "flex shrink-0 items-center justify-center rounded-full font-semibold",
                  compact ? "h-4 w-4 text-[10px]" : "h-5 w-5 text-[11px]",
                  isActive
                    ? isDark
                      ? "bg-slate-700 text-slate-100"
                      : "bg-white text-slate-900"
                    : isDone
                      ? "bg-emerald-500 text-white"
                      : isDark
                        ? "bg-slate-800 text-slate-400"
                        : "bg-slate-200 text-slate-500"
                )}
              >
                {isDone ? (
                  <Check className={compact ? "h-2.5 w-2.5" : "h-3 w-3"} />
                ) : (
                  index + 1
                )}
              </span>
              <span
                className={cn(
                  compact
                    ? isActive
                      ? "inline"
                      : "hidden"
                    : "inline"
                )}
              >
                {compact ? step.shortLabel : step.label}
              </span>
            </button>
            {index < STEPS.length - 1 ? (
              <ChevronRight
                className={cn(
                  "shrink-0",
                  compact ? "h-3 w-3" : "h-3.5 w-3.5",
                  isDark ? "text-slate-700" : "text-slate-300"
                )}
              />
            ) : null}
          </React.Fragment>
        );
      })}
    </div>
  );
}
