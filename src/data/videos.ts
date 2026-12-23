// 既存のYouTube動画URLをここに追加するだけで、実績ページに表示されます。
export type Video = {
  id: string;
  title: string;
  youtubeUrl: string;
  category:
    | "クラウドファンディングPR動画"
    | "広告動画"
    | "プロモーション動画"
    | "自己PR動画"
    | "YouTube動画"
    | "SNSショート動画"
    | "AI動画";
  client?: string;
  role?: string[];
  description?: string;
  result?: string;
  publishedAt?: string;
  vertical?: boolean; // YouTube Shorts など縦型動画
};

export const videos: Video[] = [
  {
    id: "cf-pr-courage-anime",
    title: "クラージュデザイン株式会社様　AIアニメストーリー動画",
    youtubeUrl: "https://www.youtube.com/watch?v=2CNthQ-K52c",
    category: "クラウドファンディングPR動画",
    client: "クラージュデザイン株式会社様",
  },
  {
    id: "cf-pr-kodaniji-interview1",
    title: "小谷寺様　安田住職インタビュー動画①",
    youtubeUrl: "https://youtu.be/HMgFuCOXQNA",
    category: "クラウドファンディングPR動画",
    client: "小谷寺様",
  },
  {
    id: "cf-pr-kodaniji-history-oichi",
    title: "小谷寺様　歴史PR動画（お市の方様）",
    youtubeUrl: "https://youtu.be/0WZN2Ob8USQ",
    category: "クラウドファンディングPR動画",
    client: "小谷寺様",
  },
  {
    id: "cf-pr-kodaniji-return",
    title: "小谷寺様　リターン品紹介動画",
    youtubeUrl: "https://youtube.com/shorts/VKBgjPVEkJU",
    category: "クラウドファンディングPR動画",
    client: "小谷寺様",
    vertical: true,
  },

  {
    id: "ad-zero-pet-cremation",
    title: "ペット火葬広告動画",
    youtubeUrl: "https://www.instagram.com/p/DSB-NEQkrOY/",
    category: "広告動画",
    client: "株式会社ZERO様",
  },
  {
    id: "ad-zero-pet-taxi",
    title: "ペットタクシーZERO広告動画",
    youtubeUrl: "https://www.instagram.com/p/DRTJ_qekllv/",
    category: "広告動画",
    client: "株式会社ZERO様",
  },
  {
    id: "ad-zero-mv",
    title: "MV風PR動画",
    youtubeUrl: "https://www.instagram.com/reels/DbFO5aLSz5T/",
    category: "広告動画",
    client: "株式会社ZERO様",
  },
  {
    id: "ad-pet-reien-story",
    title: "ペット霊園様　ストーリー動画",
    youtubeUrl: "https://youtube.com/shorts/xUESjuJdLVk",
    category: "広告動画",
    client: "ペット霊園様",
    vertical: true,
  },

  {
    id: "promo-zero-chapter-op",
    title: "ZEROチャプター様　第二期オープニング動画",
    youtubeUrl: "https://www.youtube.com/watch?v=1P_vben3LZ4",
    category: "プロモーション動画",
    client: "ZEROチャプター様",
  },
  {
    id: "promo-big-business-meeting",
    title: "BIG Business meeting プロモーション動画",
    youtubeUrl: "https://www.youtube.com/watch?v=wKuOn042lCs",
    category: "プロモーション動画",
  },
  {
    id: "promo-tandem-design",
    title: "タンデムデザイン様　PR動画",
    youtubeUrl: "https://www.youtube.com/watch?v=s_WJVysuQM0",
    category: "プロモーション動画",
    client: "タンデムデザイン様",
  },
  {
    id: "promo-kodaniji-buzai-kanjin",
    title: "小谷寺様　部材勧進とは？5分でアニメ解説",
    youtubeUrl: "https://www.youtube.com/watch?v=BQ9YthjYPS8",
    category: "プロモーション動画",
    client: "小谷寺様",
    description:
      "お寺の柱や天井に名前を残す「部材勧進」を、小谷寺のキャラクターが5分でわかりやすく解説するアニメ。本堂再建クラウドファンディングのPR動画です。",
  },
  {
    id: "promo-kodaniji-saiken-kiseki",
    title: "小谷寺様　檀家ゼロ、倒壊寸前。本堂再建の軌跡（3分）",
    youtubeUrl: "https://www.youtube.com/watch?v=0XjZQnjkl0s",
    category: "プロモーション動画",
    client: "小谷寺様",
    description:
      "檀家ゼロ・築300年・倒壊寸前の小谷寺が、本堂を建て直すまでの軌跡を3分にまとめた動画です。",
  },

  {
    id: "self-pr-bodyfight-uchiyama",
    title: "プレゼンAIアニメ（ボディファイトジャパン 内山様）",
    youtubeUrl: "https://youtu.be/hcB_VemqmN8",
    category: "自己PR動画",
    client: "ボディファイトジャパン 内山様",
  },
  {
    id: "self-pr-tokiomarine-yoshikawa",
    title: "プレゼンAIアニメ（東京海上日動火災保険 吉川様）",
    youtubeUrl: "https://youtu.be/j4HvNVL3SRo",
    category: "自己PR動画",
    client: "東京海上日動火災保険 吉川様",
  },
  {
    id: "self-pr-meishi-mv",
    title: "MV風PR動画（名刺動画PR）",
    youtubeUrl: "https://youtube.com/shorts/IEHLoY3Koi0",
    category: "自己PR動画",
    vertical: true,
  },
];

// YouTube URL から動画IDを取り出すヘルパー
export function youtubeId(url: string): string | null {
  const m = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/
  );
  return m ? m[1] : null;
}

// Instagram の投稿/リールURLから埋め込みURLを生成するヘルパー
export function instagramEmbedUrl(url: string): string | null {
  const m = url.match(/instagram\.com\/(?:p|reel|reels|tv)\/([\w-]+)/);
  if (!m) return null;
  const isReel = /instagram\.com\/reels?\//.test(url);
  return `https://www.instagram.com/${isReel ? "reel" : "p"}/${m[1]}/embed`;
}
