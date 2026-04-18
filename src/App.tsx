import React from "react";

import { Shell } from "@/components/layout/Shell";
import { TopNav, type PageId } from "@/components/layout/TopNav";
import { DashboardPage, FilterSelect } from "@/pages/DashboardPage";
import { ConnectPage } from "@/pages/ConnectPage";
import { type StepId } from "@/pages/connect/Stepper";

export default function App() {
  const [page, setPage] = React.useState<PageId>("dashboard");
  const [isDark, setIsDark] = React.useState(false);
  const [connectStep, setConnectStep] = React.useState<StepId>("objective");
  const [connectCompleted, setConnectCompleted] = React.useState<Set<StepId>>(
    new Set()
  );

  const scrollRightSlot =
    page === "dashboard" ? (
      <>
        <FilterSelect value="All Venues" isDark={isDark} compact />
        <FilterSelect value="All Devices (7)" isDark={isDark} compact />
        <FilterSelect value="All Products" isDark={isDark} compact />
        <FilterSelect value="Last 30 Days" isDark={isDark} compact />
      </>
    ) : null;

  return (
    <Shell isDark={isDark}>
      <TopNav
        isDark={isDark}
        onToggleDark={() => setIsDark((prev) => !prev)}
        currentPage={page}
        onNavigate={setPage}
        scrollRightSlot={scrollRightSlot}
      />
      {page === "dashboard" ? (
        <DashboardPage isDark={isDark} />
      ) : (
        <ConnectPage
          isDark={isDark}
          step={connectStep}
          setStep={setConnectStep}
          completed={connectCompleted}
          setCompleted={setConnectCompleted}
        />
      )}
    </Shell>
  );
}
