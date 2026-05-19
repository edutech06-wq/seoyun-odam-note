"use client";

import { useState } from "react";
import type { GenerateResult } from "@/app/api/generate/route";

interface ResultDisplayProps {
  result: GenerateResult;
  subject: string;
}

function DifficultyStars({ level }: { level: number }) {
  const stars = Math.min(Math.max(Math.round(level), 1), 5);
  return (
    <span className="flex items-center gap-0.5 text-sm">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={i < stars ? "star-filled" : "star-empty"}>★</span>
      ))}
    </span>
  );
}

export function ResultDisplay({ result }: ResultDisplayProps) {
  const [revealed, setRevealed] = useState<Set<number>>(new Set());
  const [fillRevealed, setFillRevealed] = useState<Set<number>>(new Set());

  function toggleReveal(idx: number) {
    setRevealed((prev) => {
      const next = new Set(prev);
      next.has(idx) ? next.delete(idx) : next.add(idx);
      return next;
    });
  }

  function toggleFill(idx: number) {
    setFillRevealed((prev) => {
      const next = new Set(prev);
      next.has(idx) ? next.delete(idx) : next.add(idx);
      return next;
    });
  }

  return (
    <div className="space-y-8">

      {/* 개념 분석 */}
      <section className="concept-card p-6">
        <h2 className="text-base font-bold mb-3 flex items-center gap-2" style={{ color: "#1a5e8a" }}>
          <span
            className="inline-block px-3 py-0.5 text-xs font-bold rounded-full"
            style={{ background: "linear-gradient(135deg, #5db8ea, #3aa5dc)", color: "white", letterSpacing: "0.08em" }}
          >
            개념 분석
          </span>
          이런 개념이 담겨 있어요 ☁️
        </h2>
        <div className="text-sm leading-relaxed whitespace-pre-wrap" style={{ color: "#2a5a7a" }}>
          {result.conceptAnalysis}
        </div>
      </section>

      {/* 유사 문제 */}
      <section>
        <h2 className="text-base font-bold mb-4 flex items-center gap-2" style={{ color: "#1a5e8a" }}>
          <span
            className="inline-block px-3 py-0.5 text-xs font-bold rounded-full"
            style={{ background: "linear-gradient(135deg, #5db8ea, #3aa5dc)", color: "white", letterSpacing: "0.08em" }}
          >
            유사 문제
          </span>
          총 {result.problems.length}문항
        </h2>
        <div className="space-y-4">
          {result.problems.map((problem, idx) => (
            <div key={idx} className="problem-card p-5" style={{ animationDelay: `${idx * 0.06}s` }}>
              <div className="flex items-start gap-3">
                <span className="num-badge">{idx + 1}</span>
                <div className="flex-1 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold" style={{ color: "#5a9abf" }}>난이도</span>
                    <DifficultyStars level={problem.difficulty ?? 3} />
                  </div>
                  <p className="font-medium text-sm leading-relaxed" style={{ color: "#1a3a4a" }}>
                    {problem.question}
                  </p>
                  {problem.options && problem.options.length > 0 && (
                    <ol className="space-y-1.5 pl-1">
                      {problem.options.map((opt, oi) => (
                        <li key={oi} className="text-sm" style={{ color: "#2a5a7a" }}>
                          {opt}
                        </li>
                      ))}
                    </ol>
                  )}
                  <button
                    onClick={() => toggleReveal(idx)}
                    className="reveal-btn px-4 py-1.5 text-xs"
                  >
                    {revealed.has(idx) ? "해설 닫기 ✕" : "해설 확인하기 ▼"}
                  </button>
                  {revealed.has(idx) && (
                    <div className="answer-box mt-2 p-4 space-y-2 text-sm">
                      <p className="font-bold" style={{ color: "#3aa5dc" }}>
                        정답: {problem.answer}
                      </p>
                      {problem.explanation && (
                        <p className="leading-relaxed" style={{ color: "#2a5a7a" }}>
                          {problem.explanation}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 빈칸 문제 */}
      <section>
        <h2 className="text-base font-bold mb-4 flex items-center gap-2" style={{ color: "#1a5e8a" }}>
          <span
            className="inline-block px-3 py-0.5 text-xs font-bold rounded-full"
            style={{ background: "linear-gradient(135deg, #5db8ea, #3aa5dc)", color: "white", letterSpacing: "0.08em" }}
          >
            빈칸 채우기
          </span>
          핵심 개념 10문항
        </h2>
        <div className="space-y-3">
          {result.fillInBlanks.map((item, idx) => (
            <div key={idx} className="fill-card p-4">
              <div className="flex items-start gap-3">
                <span
                  className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mt-0.5"
                  style={{ background: "linear-gradient(135deg, #5db8ea, #3aa5dc)", color: "white" }}
                >
                  {idx + 1}
                </span>
                <div className="flex-1">
                  <p className="text-sm mb-2.5 leading-relaxed" style={{ color: "#1a3a4a" }}>
                    {item.sentence}
                  </p>
                  <button
                    onClick={() => toggleFill(idx)}
                    className="text-xs px-3 py-1.5 font-semibold reveal-btn"
                  >
                    {fillRevealed.has(idx) ? `정답: ${item.answer} ✓` : "정답 확인 ▼"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
