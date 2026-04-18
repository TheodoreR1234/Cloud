import React from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PRIMARY } from "@/components/layout/TopNav";

interface ConnectFooterProps {
  isDark: boolean;
  summary?: React.ReactNode;
  stepper?: React.ReactNode;
  back?: { onClick: () => void; label?: string } | null;
  next?:
    | {
        onClick: () => void;
        label?: string;
        disabled?: boolean;
        icon?: React.ReactNode;
      }
    | null;
}

export function ConnectFooter({
  isDark,
  summary,
  stepper,
  back,
  next,
}: ConnectFooterProps) {
  const shellClass = isDark
    ? "border-slate-800/80 bg-slate-950/80 shadow-black/30"
    : "border-slate-200/80 bg-white/95 shadow-slate-200/40";

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-3 z-40 px-4 sm:bottom-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-[1600px]">
        <div
          className={cn(
            "pointer-events-auto relative flex min-h-[72px] flex-col gap-3 rounded-[28px] border px-4 py-3 shadow-lg backdrop-blur-xl sm:flex-row sm:items-center sm:gap-4 sm:rounded-full sm:px-5 sm:py-2.5 lg:px-6",
            shellClass
          )}
        >
          {stepper ? (
            <div className="hide-scrollbar flex min-w-0 flex-1 overflow-x-auto">
              {stepper}
            </div>
          ) : summary ? (
            <div className="min-w-0 flex-1">{summary}</div>
          ) : null}
          <div className="flex items-center gap-2 sm:ml-auto sm:shrink-0">
            {back ? (
              <Button
                variant="ghost"
                onClick={back.onClick}
                className={cn(
                  "h-11 rounded-full px-5",
                  isDark ? "text-slate-200" : "text-slate-700"
                )}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                {back.label ?? "Back"}
              </Button>
            ) : null}
            {next ? (
              <Button
                onClick={next.onClick}
                disabled={next.disabled}
                className="h-11 rounded-full px-6 font-semibold text-white hover:opacity-90"
                style={{ backgroundColor: PRIMARY }}
              >
                {next.label ?? "Continue"}
                <span className="ml-2 inline-flex items-center">
                  {next.icon ?? <ArrowRight className="h-4 w-4" />}
                </span>
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
