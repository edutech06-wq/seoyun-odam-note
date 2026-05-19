"use client";

import { useState } from "react";
import { SubjectSelector, getSubjectLabel } from "@/components/SubjectSelector";
import { ImageUploader } from "@/components/ImageUploader";
import { ProblemCountSelector } from "@/components/ProblemCountSelector";
import { ResultDisplay } from "@/components/ResultDisplay";
import type { GenerateResult } from "@/app/api/generate/route";

export default function Home() {
  const [subject, setSubject] = useState("korean");
  const [count, setCount] = useState(5);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GenerateResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleGenerate() {
    if (!imageBase64) return;
    setLoading(true);
    setResult(null);
    setError(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: imageBase64, subject, count }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "오류가 발생했습니다.");
        return;
      }

      setResult(data);
      setTimeout(() => {
        document.getElementById("result-section")?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } catch {
      setError("네트워크 오류가 발생했습니다. 다시 시도해주세요.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      className="min-h-screen flex flex-col items-center py-10 px-4"
      style={{ position: "relative", zIndex: 1 }}
    >
      <div className="w-full max-w-2xl space-y-6">

        {/* 헤더 */}
        <header className="cloud-header p-7 text-center space-y-3">
          <div className="flex justify-center gap-2 text-3xl mb-1">
            <span>☁️</span>
            <span>🌤️</span>
            <span>☁️</span>
          </div>
          <div
            className="inline-block px-4 py-1 text-xs font-bold rounded-full mb-1"
            style={{ background: "linear-gradient(135deg, #5db8ea, #3aa5dc)", color: "white", letterSpacing: "0.1em" }}
          >
            AI 오답노트
          </div>
          <h1 className="text-3xl font-black tracking-tight" style={{ color: "#1a5e8a" }}>
            편서윤의 오답노트
          </h1>
          <p className="text-sm" style={{ color: "#4a8ab0" }}>
            틀린 문제 사진을 올리면 AI가 비슷한 문제를 만들어드려요 ✨
          </p>
          <p className="text-xs" style={{ color: "#7ab8d8" }}>
            중학교 AI 오답노트 · Powered by GPT-4o
          </p>
        </header>

        {/* 메인 카드 */}
        <div className="cloud-card pt-6 px-7 pb-7 space-y-6">

          {/* 과목 선택 */}
          <section className="space-y-3">
            <SectionLabel num="1" text="과목을 선택하세요" />
            <SubjectSelector selected={subject} onChange={setSubject} />
          </section>

          <hr className="cloud-divider" />

          {/* 사진 업로드 */}
          <section className="space-y-3">
            <SectionLabel num="2" text="문제 사진을 업로드하세요" />
            <ImageUploader
              onImageSelect={(b64, prev) => {
                setImageBase64(b64);
                setPreview(prev);
                setResult(null);
              }}
              preview={preview}
            />
          </section>

          <hr className="cloud-divider" />

          {/* 문제 개수 선택 */}
          <section className="space-y-3">
            <SectionLabel num="3" text="생성할 문제 수를 선택하세요" />
            <ProblemCountSelector count={count} onChange={setCount} />
          </section>

          <hr className="cloud-divider" />

          {/* 생성 버튼 */}
          <section>
            <button
              onClick={handleGenerate}
              disabled={!imageBase64 || loading}
              className="generate-btn w-full py-4 text-sm"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-3">
                  <span className="spinner" />
                  <span>문제를 생성하고 있어요...</span>
                </span>
              ) : (
                <span>
                  {getSubjectLabel(subject)} 유사 문제 {count}개 생성하기 ☁️
                </span>
              )}
            </button>

            {!imageBase64 && (
              <p className="text-center text-xs mt-2" style={{ color: "#7ab8d8" }}>
                사진을 먼저 업로드해주세요
              </p>
            )}
          </section>
        </div>

        {/* 에러 */}
        {error && (
          <div
            className="cloud-card p-4 text-center"
            style={{ borderTop: "4px solid #e06060" }}
          >
            <p className="text-sm font-medium" style={{ color: "#c0392b" }}>
              ⚠ {error}
            </p>
          </div>
        )}

        {/* 결과 */}
        {result && (
          <div id="result-section" className="cloud-card pt-6 px-7 pb-7">
            <ResultDisplay result={result} subject={subject} />
          </div>
        )}

        {/* 푸터 */}
        <footer className="text-center text-xs pb-6 space-y-1" style={{ color: "#7ab8d8" }}>
          <p>☁️ 편서윤의 오답노트 · Powered by GPT-4o ☁️</p>
          <p>열심히 공부하는 서윤이를 응원해요!</p>
        </footer>
      </div>
    </main>
  );
}

function SectionLabel({ num, text }: { num: string; text: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="section-num">{num}</span>
      <span className="text-sm font-bold" style={{ color: "#1a5e8a" }}>
        {text}
      </span>
    </div>
  );
}
