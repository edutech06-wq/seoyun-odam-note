import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export interface Problem {
  question: string;
  options: string[];
  answer: string;
  explanation: string;
  difficulty: number;
}

export interface FillInBlank {
  sentence: string;
  answer: string;
}

export interface GenerateResult {
  conceptAnalysis: string;
  problems: Problem[];
  fillInBlanks: FillInBlank[];
}

const SUBJECT_NAMES: Record<string, string> = {
  korean: "중학교 국어",
  english: "중학교 영어",
  math: "중학교 수학",
  science: "중학교 과학",
  history: "중학교 역사",
};

export async function POST(req: NextRequest) {
  try {
    const { image, subject, count } = await req.json();

    if (!image || !subject || !count) {
      return NextResponse.json({ error: "필수 값이 누락되었습니다." }, { status: 400 });
    }

    const subjectName = SUBJECT_NAMES[subject] ?? subject;
    const problemCount = Math.min(Math.max(Number(count), 1), 10);

    const prompt = `당신은 ${subjectName} 전문 교사입니다. 업로드된 문제 사진을 분석해주세요.

다음 JSON 형식으로 정확하게 응답해주세요 (다른 텍스트 없이 JSON만):

{
  "conceptAnalysis": "문제의 주제와 관련 단원 핵심 개념을 상세히 설명 (300자 이상). 어떤 단원에 해당하는지, 핵심 개념이 무엇인지, 왜 중요한지 포함",
  "problems": [
    {
      "question": "업로드된 문제와 유사한 유형의 새 문제 (구체적이고 명확하게)",
      "options": ["① 선택지1", "② 선택지2", "③ 선택지3", "④ 선택지4", "⑤ 선택지5"],
      "answer": "정답과 번호",
      "explanation": "왜 이것이 정답인지 핵심 개념과 연결하여 상세히 설명",
      "difficulty": 3
    }
  ],
  "fillInBlanks": [
    {
      "sentence": "해당 단원의 중점 개념이 담긴 문장에서 핵심 단어를 ( )로 표시한 문장",
      "answer": "빈칸에 들어갈 정답"
    }
  ]
}

규칙:
- problems 배열에는 정확히 ${problemCount}개의 문제를 만들어주세요
- 모든 문제는 업로드된 문제와 동일한 주제 및 개념 범위 내에서 출제
- difficulty는 1(매우 쉬움)~5(매우 어려움) 정수로 각 문제마다 적절히 부여
- fillInBlanks 배열에는 정확히 10개의 빈칸 문제를 만들어주세요
- 빈칸 문제는 해당 단원의 중점 개념 요약 내용으로 구성
- 문제 난이도는 중학교 수준에 맞게 조절
- 한국어로 응답`;

    const response = await client.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image_url",
              image_url: { url: `data:image/jpeg;base64,${image}`, detail: "high" },
            },
            { type: "text", text: prompt },
          ],
        },
      ],
      max_tokens: 4000,
      temperature: 0.7,
    });

    const content = response.choices[0]?.message?.content ?? "";
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return NextResponse.json({ error: "AI 응답 파싱 실패" }, { status: 500 });
    }

    const parsed: GenerateResult = JSON.parse(jsonMatch[0]);
    return NextResponse.json(parsed);
  } catch (error) {
    console.error("generate API error:", error);
    return NextResponse.json(
      { error: "문제 생성 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요." },
      { status: 500 }
    );
  }
}
