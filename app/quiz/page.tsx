"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { useEffect, useMemo, useState } from "react";
import { ContactInfo } from "@/components/ContactInfo";
import { TaskBar } from "@/components/TaskBar";
import { buildFinalQuizQuestions } from "@/lib/learning-content";

const fireworks = [
  { left: "12%", top: "26%", delay: "0s", color: "#ff7b7b" },
  { left: "28%", top: "16%", delay: "0.18s", color: "#ffd166" },
  { left: "50%", top: "22%", delay: "0.1s", color: "#7dd3fc" },
  { left: "72%", top: "18%", delay: "0.28s", color: "#86efac" },
  { left: "86%", top: "30%", delay: "0.12s", color: "#f9a8d4" },
  { left: "18%", top: "58%", delay: "0.34s", color: "#c4b5fd" },
  { left: "42%", top: "64%", delay: "0.22s", color: "#fdba74" },
  { left: "66%", top: "56%", delay: "0.4s", color: "#93c5fd" },
  { left: "84%", top: "68%", delay: "0.3s", color: "#fca5a5" },
];

const particleAngles = Array.from({ length: 12 }, (_, index) => index * 30);

export default function QuizPage() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [completedModules, setCompletedModules] = useState<string[]>([]);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);

  useEffect(() => {
    const storedModules = window.localStorage.getItem("completedModules");
    const parsedModules: string[] = storedModules ? JSON.parse(storedModules) : [];
    setCompletedModules(parsedModules);
    setUserRole(window.localStorage.getItem("userRole"));
    setIsCompleted(window.localStorage.getItem("datenschutzCompleted") === "true");
  }, []);

  useEffect(() => {
    if (!showCelebration) {
      return;
    }

    const timeout = window.setTimeout(() => setShowCelebration(false), 2600);
    return () => window.clearTimeout(timeout);
  }, [showCelebration]);

  const questions = useMemo(
    () => buildFinalQuizQuestions(completedModules, userRole),
    [completedModules, userRole],
  );

  const currentQuestion = questions[currentQuestionIndex];
  const selectedAnswer = answers[currentQuestionIndex];
  const hasAnsweredCurrentQuestion = Boolean(selectedAnswer);
  const isCurrentAnswerCorrect =
    currentQuestion && selectedAnswer === currentQuestion.correctAnswer;
  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  const handleAnswerChange = (answer: string) => {
    setAnswers((current) => ({ ...current, [currentQuestionIndex]: answer }));
  };

  const handleNextQuestion = () => {
    if (isLastQuestion) {
      window.localStorage.setItem("datenschutzCompleted", "true");
      setIsCompleted(true);
      setShowCelebration(true);
      return;
    }

    setCurrentQuestionIndex((current) => current + 1);
  };

  return (
    <main className="min-h-screen px-6 py-10 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-4xl">
        <TaskBar currentStep={4} />

        <Link
          href="/schritt3"
          className="inline-flex items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-strong)] px-5 py-3 text-sm font-medium text-[var(--text)] transition hover:bg-white"
        >
          Zurück zu Schritt 3
        </Link>

        <div className="mt-6 rounded-[2rem] border border-white/70 bg-[var(--surface)] p-6 shadow-[0_24px_70px_rgba(22,49,35,0.10)] backdrop-blur sm:p-8">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-[var(--accent)]">
              Abschluss
            </span>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Abschluss – Wissen anwenden
            </h1>
            <p className="mt-4 text-lg leading-8 text-[var(--muted)]">
              Zum Abschluss überprüfst du dein Wissen aus allen Schritten.
            </p>
          </div>

          {isCompleted ? (
            <div className="mt-10 rounded-[1.5rem] border border-[var(--border)] bg-[var(--surface-strong)] p-6">
              <p className="text-sm font-medium uppercase tracking-[0.18em] text-[var(--muted)]">
                Sehr gut! 🎉
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--text)]">
                Du hast die Lernreise abgeschlossen.
              </h2>
              <p className="mt-4 text-base leading-7 text-[var(--muted)]">
                Sehr gut! Du kannst KI nun sicher und sinnvoll im Arbeitsalltag einsetzen.
              </p>
              <Link
                href="/dashboard"
                className="mt-6 inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-medium text-white shadow-[0_18px_35px_rgba(47,111,82,0.20)] transition hover:-translate-y-0.5"
              >
                Zurück zum Dashboard
              </Link>
            </div>
          ) : currentQuestion ? (
            <div className="mt-10 rounded-[1.5rem] border border-[var(--border)] bg-[var(--surface-strong)] p-6">
              <p className="text-sm font-medium uppercase tracking-[0.18em] text-[var(--muted)]">
                Frage {currentQuestionIndex + 1} von {questions.length}
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--text)]">
                {currentQuestion.question}
              </h2>

              <div className="mt-6 grid gap-3">
                {currentQuestion.options.map((option) => (
                  <label
                    key={option}
                    className="flex cursor-pointer items-center gap-3 rounded-xl border border-[var(--border)] bg-white px-4 py-3 text-sm text-[var(--text)]"
                  >
                    <input
                      type="radio"
                      name={`question-${currentQuestion.id}`}
                      value={option}
                      checked={selectedAnswer === option}
                      onChange={() => handleAnswerChange(option)}
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>

              {hasAnsweredCurrentQuestion ? (
                <p className="mt-4 text-sm leading-6 text-[var(--text)]">
                  {isCurrentAnswerCorrect ? "Richtig 👍" : "Nicht ganz richtig"}
                </p>
              ) : null}

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={handleNextQuestion}
                  disabled={!hasAnsweredCurrentQuestion}
                  className="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-medium text-white shadow-[0_18px_35px_rgba(47,111,82,0.20)] transition enabled:hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isLastQuestion ? "Quiz abschließen" : "Weiter"}
                </button>
              </div>
            </div>
          ) : null}

          <ContactInfo />
        </div>
      </div>

      {showCelebration ? (
        <div className="celebration-overlay">
          {fireworks.map((firework, index) => (
            <div
              key={`${firework.left}-${firework.top}-${index}`}
              className="firework-burst"
              style={
                {
                  left: firework.left,
                  top: firework.top,
                  "--firework-delay": firework.delay,
                  "--firework-color": firework.color,
                } as CSSProperties
              }
            >
              {particleAngles.map((angle) => (
                <span
                  key={`${index}-${angle}`}
                  className="firework-particle"
                  style={{ "--angle": `${angle}deg` } as CSSProperties}
                />
              ))}
            </div>
          ))}
        </div>
      ) : null}
    </main>
  );
}
