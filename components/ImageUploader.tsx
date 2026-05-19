"use client";

import { useRef, useState } from "react";

interface ImageUploaderProps {
  onImageSelect: (base64: string, preview: string) => void;
  preview: string | null;
}

export function ImageUploader({ onImageSelect, preview }: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);

  function handleFile(file: File) {
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      const base64 = dataUrl.split(",")[1];
      onImageSelect(base64, dataUrl);
    };
    reader.readAsDataURL(file);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }

  return (
    <div
      className={`upload-area p-8 text-center ${dragOver ? "drag-over" : ""}`}
      onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }}
      />

      {preview ? (
        <div className="space-y-3">
          <img
            src={preview}
            alt="업로드된 문제"
            className="max-h-64 mx-auto rounded-2xl shadow-md object-contain"
          />
          <p className="text-sm font-medium" style={{ color: "#4a8ab0" }}>
            클릭하면 다른 사진으로 바꿀 수 있어요
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="text-5xl">☁️</div>
          <p className="font-bold text-lg" style={{ color: "#1a5e8a" }}>
            문제 사진을 업로드해주세요
          </p>
          <p className="text-sm" style={{ color: "#5a9abf" }}>
            클릭하거나 드래그해서 올려주세요
          </p>
          <div className="flex justify-center gap-3 text-xs" style={{ color: "#7ab8d8" }}>
            <span>JPG</span>
            <span>·</span>
            <span>PNG</span>
            <span>·</span>
            <span>WEBP</span>
          </div>
        </div>
      )}
    </div>
  );
}
