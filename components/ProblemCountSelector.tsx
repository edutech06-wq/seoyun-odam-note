"use client";

interface ProblemCountSelectorProps {
  count: number;
  onChange: (count: number) => void;
}

export function ProblemCountSelector({ count, onChange }: ProblemCountSelectorProps) {
  const options = [1, 3, 5, 7, 10];

  return (
    <div className="flex items-center gap-4 justify-center flex-wrap">
      <span className="font-semibold text-sm" style={{ color: "#1a5e8a" }}>
        문제 수
      </span>
      <div className="flex gap-2">
        {options.map((n) => (
          <button
            key={n}
            onClick={() => onChange(n)}
            className={`count-btn w-10 h-10 text-sm font-bold ${
              count === n ? "selected" : ""
            }`}
          >
            {n}
          </button>
        ))}
      </div>
      <span className="text-sm" style={{ color: "#4a8ab0" }}>개</span>
    </div>
  );
}
