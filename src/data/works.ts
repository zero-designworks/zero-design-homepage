import { crowdfundingProjects } from "./socialLinks";

export type Work = {
  id: string;
  title: string;
  category: "クラウドファンディング" | "SNSショート動画" | "AI動画" | "デザイン" | "Web・LP";
  client?: string;
  role?: string[];
  description?: string;
  result?: string;
  href?: string;
  image?: string;
};

// クラウドファンディング実績
export const works: Work[] = [
  {
    id: "cf-kodaniji-2",
    title: "小谷寺 本堂再建プロジェクト［第2回・READYFOR］",
    category: "クラウドファンディング",
    client: "小谷寺（滋賀県長浜市）",
    role: ["企画", "ストーリー設計", "ページ制作", "AI映像", "SNS集客", "広報"],
    description:
      "第1回に続く2回目の本堂再建クラウドファンディング。戦国武将が繋いできた祈りのご本尊を未来へ、という想いを、企画からSNS集客まで一貫して支援しました。",
    result:
      "支援総額 1,213万円（支援者257名・目標1,000万円・達成率121%）。READYFORの寺社クラファン約530件の中で上位1割ほど、滋賀県の寺社では2つの大手サイトで最も高い金額です。",
    href: "https://readyfor.jp/projects/odaniji",
    image: "/images/works/cf-kodaniji-2.jpg",
  },
  {
    id: "cf-kodaniji",
    title: "小谷寺 本堂再建プロジェクト［第1回・CAMPFIRE］",
    category: "クラウドファンディング",
    client: "小谷寺（滋賀県長浜市）",
    role: ["企画", "ストーリー設計", "ページ制作", "AI映像", "SNS集客", "広報"],
    description:
      "頼れる檀家もなく、知名度もゼロからのスタート。歴史の重みと未来へのビジョンを丁寧に言語化し、AIアニメーションで「かつての姿」を再現して発信しました。",
    result: "目標500万円を大幅に超える 736万円（支援者388名）の支援を達成。",
    href: crowdfundingProjects[0].href,
    image: "/images/works/cf-kodaniji.webp",
  },
  {
    id: "cf-courage",
    title: "クラージュデザイン株式会社",
    category: "クラウドファンディング",
    role: ["企画", "ページ制作", "広報支援"],
    description: "事業の挑戦を伝わる形へ整え、プロジェクトを支援しました。",
    href: crowdfundingProjects[1].href,
    image: "/images/works/cf-courage.jpg",
  },
  {
    id: "cf-yakitori-snack",
    title: "愛犬が喜ぶおやつ缶｜焼き鳥屋さんの砂肝を生かした商品",
    category: "クラウドファンディング",
    client: "滋賀・守山の焼き鳥屋さん",
    role: ["クラファンサイト制作", "ECサイト制作"],
    description:
      "仕込みで出る国産砂肝の端材を活かした、愛犬用の無添加おやつ缶。クラウドファンディングのプロジェクトページに加えて、ECサイトも制作しました。",
    result: "目標30万円に対して 305,650円（101%）、支援者25名を達成。",
    href: "https://camp-fire.jp/projects/978260/view",
    image: "/images/works/cf-yakitori-snack.webp",
  },
];
