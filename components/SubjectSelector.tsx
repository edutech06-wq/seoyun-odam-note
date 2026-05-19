"use client";

const SUBJECTS = [
  { id: "korean", label: "국어", emoji: "📖" },
  { id: "english", label: "영어", emoji: "🌍" },
  { id: "math", label: "수학", emoji: "📐" },
  { id: "science", label: "과학", emoji: "🔬" },
  { id: "history", label: "역사", emoji: "🏛️" },
];

interface SubjectSelectorProps {
  selected: string;
  onChange: (subject: string) => void;
}

export function SubjectSelector({ selected, onChange }: SubjectSelectorProps) {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {SUBJECTS.map((subject) => (
        <button
          key={subject.id}
          onClick={() => onChange(subject.id)}
          className={`subject-btn px-5 py-2 text-sm flex items-center gap-1.5 ${
            selected === subject.id ? "selected" : ""
          }`}
        >
          <span>{subject.emoji}</span>
          <span>{subject.label}</span>
        </button>
      ))}
    </div>
  );
}

export function getSubjectLabel(id: string): string {
  return SUBJECTS.find((s) => s.id === id)?.label ?? id;
}
