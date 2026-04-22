"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type TaskBarProps = {
  currentStep: 1 | 2 | 3 | 4;
};

const steps = [
  { step: 1, label: "Schritt 1: Module", href: "/dashboard" },
  { step: 2, label: "Schritt 2: Datenschutz", href: "/datenschutz" },
  { step: 3, label: "Schritt 3: Gute Prompts", href: "/schritt3" },
  { step: 4, label: "Schritt 4: Abschluss", href: "/quiz" },
] as const;

export function TaskBar({ currentStep }: TaskBarProps) {
  const [hasCompletedModule, setHasCompletedModule] = useState(false);
  const [hasVisitedStepThree, setHasVisitedStepThree] = useState(false);
  const [hasFinishedQuiz, setHasFinishedQuiz] = useState(false);

  useEffect(() => {
    const storedModules = window.localStorage.getItem("completedModules");
    const completedModules: string[] = storedModules ? JSON.parse(storedModules) : [];
    setHasCompletedModule(completedModules.length > 0);
    setHasVisitedStepThree(window.localStorage.getItem("schritt3Visited") === "true");
    setHasFinishedQuiz(window.localStorage.getItem("datenschutzCompleted") === "true");
  }, []);

  const isUnlocked = (step: number) => {
    if (step === 1) {
      return true;
    }

    if (step === 2 || step === 3) {
      return hasCompletedModule;
    }

    return hasVisitedStepThree || hasFinishedQuiz;
  };

  return (
    <nav className="mb-8 rounded-[1.5rem] border border-white/70 bg-[var(--surface)] p-4 shadow-[0_16px_40px_rgba(22,49,35,0.08)] backdrop-blur">
      <div className="grid gap-3 md:grid-cols-4">
        {steps.map((item) => {
          const active = currentStep === item.step;
          const unlocked = isUnlocked(item.step);
          const baseClass = "rounded-2xl px-4 py-3 text-sm font-medium transition";

          if (active) {
            return (
              <span
                key={item.step}
                className={`${baseClass} bg-[var(--accent)] text-white shadow-[0_18px_35px_rgba(47,111,82,0.20)]`}
              >
                {item.label}
              </span>
            );
          }

          if (unlocked) {
            return (
              <Link
                key={item.step}
                href={item.href}
                className={`${baseClass} border border-[var(--border)] bg-[var(--surface-strong)] text-[var(--text)] hover:bg-white`}
              >
                {item.label}
              </Link>
            );
          }

          return (
            <span
              key={item.step}
              className={`${baseClass} border border-[var(--border)] bg-[#f4f3ee] text-[var(--muted)] opacity-70`}
            >
              {item.label}
            </span>
          );
        })}
      </div>
    </nav>
  );
}
