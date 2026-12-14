import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "./components/Sidebar";

export const metadata: Metadata = {
  title: "망남·양양 어촌신활력증진사업 — 사교원",
  description:
    "완도 망남생활권 어촌신활력증진사업과 양양군 후진항생활권 어촌신활력증진사업을 소개하고 사업 소식과 성과를 알리는 사이트입니다.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
        />
      </head>
      <body>
        {/* 2026-10-18 이사장 지시: 모든 상세 페이지 상단에 사교원 AI 대화창.
            12-14: head 에서 defer 로 부르면 막대가 수화 전에 body 를 건드려 React 가 화면을 통째로 다시 그렸다(오류 #418·#423).
            수화가 끝난 뒤(load) 붙인다. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "addEventListener('load',function(){var s=document.createElement('script');s.src='https://sakyowon.co.kr/ai-dock.js?v=20261108b';document.body.appendChild(s)})",
          }}
        />
        <Sidebar />
        <div className="lg:pl-64 min-h-screen flex flex-col">
          <main className="flex-1">{children}</main>
          <footer className="border-t border-sea-100 bg-white">
            <div className="container-page py-6 text-xs text-sea-600 flex flex-wrap justify-between gap-2">
              <span>
                © 완도 망남생활권 어촌신활력증진사업 · 전남광주통합특별시 완도군 완도읍 망남리
                <br />
                제작·운영 지원 :{" "}
                <a href="https://sakyowon.co.kr/" className="underline hover:text-sea-900">사회혁신교육원사회적협동조합</a>
                {" "}· 대전광역시 서구 관저중로80번길 8, 3층
                <br />
                사업자등록번호 397-82-00424 · 사업 : 교육, 컨설팅, IT
              </span>
              <span className="inline-flex items-center gap-2">
              <a href="/privacy" className="font-semibold underline hover:text-sea-900">개인정보 처리방침</a>
              {process.env.NEXT_PUBLIC_STATIC !== "1" && (
                <a href="/admin" rel="nofollow" className="text-sea-400 hover:text-sea-700">관리자 로그인</a>
              )}
              </span>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
