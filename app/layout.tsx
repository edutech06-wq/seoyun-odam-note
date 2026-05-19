import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "편서윤의 오답노트",
  description: "중학교 AI 오답노트 - 문제 사진으로 유사 문제 생성",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full">
      <body className="min-h-full flex flex-col">
        <svg className="clouds-bg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          <defs>
            <filter id="blur-cloud" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="6" />
            </filter>
          </defs>

          {/* 구름 1 - 왼쪽 상단 (크고 뭉실) */}
          <g opacity="0.72" filter="url(#blur-cloud)">
            <ellipse cx="210" cy="115" rx="125" ry="44" fill="white"/>
            <circle cx="130" cy="96" r="46" fill="white"/>
            <circle cx="185" cy="76" r="58" fill="white"/>
            <circle cx="255" cy="82" r="48" fill="white"/>
            <circle cx="310" cy="100" r="36" fill="white"/>
          </g>

          {/* 구름 2 - 오른쪽 상단 (중간) */}
          <g opacity="0.62" filter="url(#blur-cloud)">
            <ellipse cx="1090" cy="80" rx="105" ry="38" fill="white"/>
            <circle cx="1010" cy="64" r="38" fill="white"/>
            <circle cx="1068" cy="48" r="50" fill="white"/>
            <circle cx="1138" cy="54" r="42" fill="white"/>
            <circle cx="1190" cy="72" r="28" fill="white"/>
          </g>

          {/* 구름 3 - 상단 가운데 (작고 옅게) */}
          <g opacity="0.48" filter="url(#blur-cloud)">
            <ellipse cx="660" cy="60" rx="88" ry="30" fill="white"/>
            <circle cx="596" cy="46" r="32" fill="white"/>
            <circle cx="648" cy="34" r="42" fill="white"/>
            <circle cx="710" cy="38" r="36" fill="white"/>
            <circle cx="752" cy="54" r="22" fill="white"/>
          </g>

          {/* 구름 4 - 오른쪽 중상단 */}
          <g opacity="0.55" filter="url(#blur-cloud)">
            <ellipse cx="1310" cy="190" rx="82" ry="30" fill="white"/>
            <circle cx="1248" cy="176" r="30" fill="white"/>
            <circle cx="1298" cy="162" r="40" fill="white"/>
            <circle cx="1355" cy="168" r="33" fill="white"/>
            <circle cx="1392" cy="184" r="20" fill="white"/>
          </g>

          {/* 구름 5 - 왼쪽 중간 (작게) */}
          <g opacity="0.45" filter="url(#blur-cloud)">
            <ellipse cx="108" cy="248" rx="70" ry="25" fill="white"/>
            <circle cx="56" cy="234" r="26" fill="white"/>
            <circle cx="100" cy="222" r="34" fill="white"/>
            <circle cx="152" cy="228" r="28" fill="white"/>
            <circle cx="186" cy="242" r="17" fill="white"/>
          </g>

          {/* 구름 6 - 가운데 왼쪽 (아주 옅게) */}
          <g opacity="0.35" filter="url(#blur-cloud)">
            <ellipse cx="430" cy="160" rx="60" ry="22" fill="white"/>
            <circle cx="380" cy="148" r="22" fill="white"/>
            <circle cx="425" cy="138" r="30" fill="white"/>
            <circle cx="472" cy="144" r="24" fill="white"/>
          </g>
        </svg>
        {children}
      </body>
    </html>
  );
}
