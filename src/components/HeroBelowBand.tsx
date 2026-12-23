import Link from "next/link";
import { Arrow } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { LatestNewsTicker } from "@/components/LatestNewsTicker";
import { crowdfundingProjects } from "@/data/socialLinks";

// ファーストビューから移設した信頼情報。
// （CAMPFIREパートナー等は、ここで自然に紹介します）
const trustPoints = [
  { label: "CAMPFIRE公式パートナー", note: "クラウドファンディング・キュレーター" },
  { label: "全国どこからでも対応", note: "撮影なし・オンライン完結" },
];

// 支援実績（第2回・READYFORの結果）。数字はREADYFORのプロジェクトページ表示（2026-12-23確認）
const headlineResult = {
  eyebrow: "支援実績｜READYFOR 第2回",
  value: "1,213万円",
  label: "支援総額を達成（支援者257名・目標1,000万円）",
  project: "小谷寺 本堂再建プロジェクト",
  href: crowdfundingProjects[2].href,
};

/**
 * ファーストビュー直下のバンド。
 * 左：最新のお知らせ（FVから移設） / 右：信頼情報 ＋ 支援事例への導線
 */
export function HeroBelowBand() {
  return (
    <section className="border-y border-sumi/8 bg-white py-14 md:py-16">
      <div className="container-brand grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-start lg:gap-14">
        {/* 最新のお知らせ */}
        <Reveal>
          <LatestNewsTicker />
        </Reveal>

        {/* 信頼情報＋支援事例導線 */}
        <Reveal delay={100}>
          <div>
            <a
              href={headlineResult.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${headlineResult.project}のREADYFORプロジェクトページを見る（外部サイト）`}
              className="group mb-7 block rounded-brand border border-aka/20 bg-kinari/60 px-6 py-6 transition-colors hover:border-aka md:px-8"
            >
              <span className="block text-xs font-semibold tracking-widest text-aka">{headlineResult.eyebrow}</span>
              <span className="mt-2 block font-serif text-5xl font-semibold leading-none text-aka md:text-6xl">
                {headlineResult.value}
              </span>
              <span className="mt-3 block text-sm font-semibold text-sumi">{headlineResult.label}</span>
              <span className="mt-0.5 block text-xs text-sumi-soft">{headlineResult.project}</span>
              <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-aka">
                READYFORのプロジェクトページを見る
                <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">↗</span>
              </span>
            </a>

            <ul className="space-y-3.5">
              {trustPoints.map((t) => (
                <li key={t.label} className="flex items-start gap-3">
                  <CheckMark />
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-sumi">{t.label}</span>
                    <span className="mt-0.5 block text-xs text-sumi-soft">{t.note}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <Link
                href="#cases"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-brand border border-sumi/20 px-6 py-3.5 text-sm font-semibold text-sumi transition-colors hover:border-aka hover:text-aka sm:w-auto sm:px-8"
              >
                支援事例を見る
                <Arrow />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function CheckMark() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      className="mt-0.5 shrink-0"
      aria-hidden="true"
    >
      <circle cx="9" cy="9" r="8.25" stroke="#9c2724" strokeOpacity="0.3" strokeWidth="1.2" />
      <path
        d="m5.5 9 2.3 2.3L12.5 6.5"
        stroke="#9c2724"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
