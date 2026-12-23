// 人生ドラマ制作（AIアニメ）LP のデータ。文言・動画・価格はここを編集するだけで反映されます。

/**
 * 入口商品：『人生ストーリー発見』セッション
 * 申し込みは暫定で「Facebookで友達申請 → メッセージ」。
 * 決済付きの予約に切り替えるときは reservationUrl と applySteps を差し替える。
 * （TimeRex 予約ページ: https://timerex.net/s/asami.marketinge_09f1/6ecd7454 ）
 */
export const lifeDramaOffer = {
  name: "『人生ストーリー発見』セッション",
  length: "60分",
  price: "3,000円",
  priceNumber: 3000,
  /** LP内のボタンはまず説明ページへ。説明ページの中で Facebook へ誘導する */
  detailPath: "/life-drama/session",
  detailLabel: "セッションの詳細・申し込みへ",
  reservationUrl: "https://www.facebook.com/asamikazuki1102/",
  applyLabel: "Facebookで申し込む",
  applyMessage: "『人生ストーリー発見』セッションをお願いします",
  applySteps: [
    "上のボタンから浅見和貴のFacebookを開き、友達申請を送る",
    "メッセージで「『人生ストーリー発見』セッションをお願いします」と送る",
    "日程・お支払い方法・事前アンケートを、メッセージでご案内します",
  ],
  note: "前半30分のヒアリングと、後半30分のストーリー作成で、1分で伝わるPRアニメの設計図をお渡しします。合わないと思えば、セッションで終わって構いません。",
} as const;

/** セッション説明ページ（/life-drama/session）の内容 */
export const sessionDetail = {
  lead: "事前アンケートでお聞きした事業内容・強みをもとに、当日の60分で、1分で伝わるPRアニメのストーリーをつくります。ヒアリング30分、ストーリー作成30分。終わるころには、そのままアニメ化できる1分のストーリーが手元に残ります。",
  forWhom: [
    "交流会で名刺を配っても、覚えてもらえない",
    "想いはあるのに「伝わらない」「自己紹介が弱い」と感じている",
    "コーチ・コンサル・士業・研修講師・保険・セラピストなど、形のない商品を扱っている",
    "自分の強みやサービスを、1分でわかりやすく伝えたい",
    "口下手・顔出しが苦手。でも、人生は面白いと言われる",
  ],
  flow: [
    {
      no: "STEP 01",
      tag: "セッション前",
      title: "事前アンケート",
      body: "お申し込み後に、事業内容と強みについてのアンケートにご回答いただきます。",
      points: ["事業内容：何を、誰に提供しているか", "強み：選ばれている理由、自信のあること"],
    },
    {
      no: "STEP 02",
      tag: "30分",
      title: "ヒアリング",
      body: "アンケートをもとに、ターゲットや強みをパッと整理させていただきます。うまく話せなくて大丈夫です。",
      points: [
        "ターゲット：誰に届けたいか、どう覚えてほしいか",
        "強み：選ばれている理由、自信のあること",
        "お客様の悩み：どんな困りごとを解決しているか",
        "想い：この仕事を始めたきっかけ",
      ],
    },
    {
      no: "STEP 03",
      tag: "30分",
      title: "1分ストーリー作成",
      body: "整理した内容から、1分で伝わるストーリーを一緒につくります。",
      points: [
        "伝えたいことを1つに絞る",
        "1分の流れ（場面の構成）に整える",
        "冒頭のキャッチコピーを決める",
        "「覚えてほしいこと」を一文にまとめる",
      ],
    },
    {
      no: "STEP 04",
      tag: "最後に",
      title: "動画作成に進むか",
      body: "できあがったストーリーを見て、実際に動画（1分PRアニメ）をつくるかを決めます。",
      points: ["進む場合：制作のお見積りとスケジュールをご案内", "合わない場合：セッションで終了してOK"],
    },
  ],
  deliverables: [
    "1分PRアニメのストーリー（伝えたいことと場面の構成）",
    "冒頭のキャッチコピーと、締めのひと言",
    "そのまま使える自己紹介文・プロフィール文の土台",
  ],
  preparation: [
    "お申し込み後にお送りする事前アンケート（事業内容・強み）にご回答ください。当日は、思い出せる範囲でお話しいただければ十分です",
    "あれば：昔の写真数枚、経歴がわかるメモ。1分のアニメを見せたい場面（交流会・SNSなど）を考えておくと、後半がスムーズです",
    "オンライン（Zoom）または対面（滋賀・長浜周辺）。どちらでも60分です",
  ],
  payment: "料金は3,000円（税込）。お支払い方法は、お申し込み後のメッセージでご案内します。アニメの制作は、セッション後に別途ご相談です。",
  after: "セッションのあと、合わないと思えばそこで終わって構いません。続けたい方には、このストーリーを60秒の名刺アニメに仕上げる制作へ。さらにしっかり伝えたい方には、24話の人生ドラマ制作へと進む道があります。",
} as const;

export type LpVideo = {
  id: string;
  title: string;
  caption?: string;
  /** YouTube の動画ID（youtubeId / instagramUrl / mp4 のいずれか1つ） */
  youtubeId?: string;
  /** Instagram 投稿・リールのURL */
  instagramUrl?: string;
  /** public/videos/ に置いた自社ホスティング動画 */
  mp4?: { src: string; poster?: string };
  vertical?: boolean;
};

/** ① 心を動かすストーリー動画（この順に掲載） */
export const storyVideos: LpVideo[] = [
  {
    id: "story-cf-pr",
    title: "クラウドファンディングPR（実写＋アニメ）",
    caption: "クラージュデザイン株式会社様。実写とAIアニメを組み合わせ、創業の想いを届けたクラファンPR動画",
    youtubeId: "2CNthQ-K52c",
  },
  {
    id: "story-pet-cemetery",
    title: "ペット霊園ストーリー",
    caption: "大切な家族を見送る場所の物語を、やさしいアニメで",
    youtubeId: "R082iXjsK1E",
  },
  {
    id: "story-guide-dog-mv",
    title: "盲導犬ミュージックビデオ",
    caption: "盲導犬と歩む日々を、歌とアニメで描いたMV",
    youtubeId: "zI98r25OJw4",
  },
  {
    id: "story-founding",
    title: "創業物語アニメ",
    caption: "ゼロから事業を立ち上げた経営者の一代記",
    youtubeId: "BYM1_ve_o1o",
  },
];

/** ② 名刺アニメの紹介動画（見出し直下に配置） */
export const meishiIntroVideo: LpVideo = {
  id: "meishi-intro",
  title: "名刺動画",
  caption: "名刺紹介（縦型・60秒前後）。交流会でスマホを見せるだけで、人生の第1話が伝わります",
  mp4: { src: "/videos/life-drama/meishi-intro.mp4", poster: "/videos/life-drama/meishi-intro-poster.jpg" },
  vertical: true,
};

/** ② 60秒 名刺アニメ（自社ホスティング） */
export const meishiVideos: LpVideo[] = [
  {
    id: "meishi-cyber-insurance",
    title: "サイバー保険 名刺動画",
    caption: "保険代理店の方の「なぜこの仕事をしているか」を60秒で",
    mp4: { src: "/videos/life-drama/meishi-cyber-insurance.mp4", poster: "/videos/life-drama/meishi-cyber-insurance-poster.jpg" },
  },
  {
    id: "meishi-car-dealer",
    title: "車販売 名刺動画",
    caption: "お客様との出会いと、仕事への想いを物語に",
    mp4: { src: "/videos/life-drama/meishi-car-dealer.mp4", poster: "/videos/life-drama/meishi-car-dealer-poster.jpg" },
  },
  {
    id: "meishi-toyama",
    title: "當山さん 名刺動画（縦型）",
    caption: "交流会でスマホを見せるだけ。縦型ならその場で再生できます",
    mp4: { src: "/videos/life-drama/meishi-toyama.mp4", poster: "/videos/life-drama/meishi-toyama-poster.jpg" },
    vertical: true,
  },
  {
    id: "mv-pet-taxi-global",
    title: "ペットタクシー 海外向けMVアニメ（縦型）",
    caption: "海外のお客様に向けて、言葉を超えて伝わるMV仕立て",
    mp4: { src: "/videos/life-drama/mv-pet-taxi-global.mp4", poster: "/videos/life-drama/mv-pet-taxi-global-poster.jpg" },
    vertical: true,
  },
];

/** ③ 歴史ドラマ（史実と人物への敬意） */
export const historyVideos: LpVideo[] = [
  {
    id: "history-oichi",
    title: "お市の方様の生き様",
    caption: "滋賀・小谷寺様 歴史PR動画。本堂再建クラファンで全国の歴史好きへ届けました",
    youtubeId: "0WZN2Ob8USQ",
  },
  {
    id: "history-chacha",
    title: "茶々様（ショート）",
    caption: "浅井三姉妹の物語をショート動画で",
    youtubeId: "DSoPE3juP00",
    vertical: true,
  },
];

/** ④ 物語をその先へ：広告・SNS動画 */
export const adVideos: LpVideo[] = [
  {
    id: "ad-meishi-reel",
    title: "名刺動画（Instagramリール）",
    caption: "SNSでそのまま流せる名刺アニメ",
    instagramUrl: "https://www.instagram.com/reels/DbDbAq-Tlw3/",
  },
  {
    id: "ad-pet-cremation",
    title: "ペット火葬 広告動画",
    caption: "株式会社ZERO様。物語のトーンを引き継いだSNS広告",
    instagramUrl: "https://www.instagram.com/p/DSB-NEQkrOY/",
  },
  {
    id: "ad-manga",
    title: "漫画広告",
    caption: "タンデムデザイン様。漫画のコマ割りで一気に読ませる広告動画",
    youtubeId: "s_WJVysuQM0",
  },
];

/** なぜ人生ドラマなのか（其の一〜四） */
export const reasons = [
  {
    no: "其の一",
    title: "価格競争から抜ける",
    body: "物語で心が動けば、比較される前に「この人に頼みたい」になります。",
    image: "/images/life-drama/reason-01.webp",
    alt: "物語に心を動かされ、迷わず一人の人物を選ぶ人々のアニメ風イラスト",
  },
  {
    no: "其の二",
    title: "忘れられなくなる",
    body: "名刺は翌日捨てられても、60秒のアニメは記憶に残り続けます。",
    image: "/images/life-drama/reason-02.webp",
    alt: "スマホで再生された60秒アニメに見入る交流会の参加者のアニメ風イラスト",
  },
  {
    no: "其の三",
    title: "挫折が、武器になる",
    body: "借金・病気・倒産。重い原体験も、アニメなら同情ではなく共感と信頼に変わります。",
    image: "/images/life-drama/reason-03.webp",
    alt: "嵐の中を進んだ過去が、誇れる物語として描かれるアニメ風イラスト",
  },
  {
    no: "其の四",
    title: "話さずとも、伝わる",
    body: "撮影なし・顔出し不要。口下手でも、動画があなたの代わりに語ります。",
    image: "/images/life-drama/reason-04.webp",
    alt: "本人は黙っていても、動画が代わりに想いを語っているアニメ風イラスト",
  },
];

/** 本編（24話連載）のストーリーボード例（パン屋の創業物語） */
export const storyboard = [
  { src: "/images/life-drama/scene-01.webp", alt: "故郷の田んぼに立つ少年", label: "原点" },
  { src: "/images/life-drama/scene-02.webp", alt: "帰郷の電車の窓辺", label: "帰郷" },
  { src: "/images/life-drama/scene-03.webp", alt: "夜、ひとり決意する主人公", label: "決意" },
  { src: "/images/life-drama/scene-04.webp", alt: "嵐の海へ漕ぎ出す船", label: "挫折" },
  { src: "/images/life-drama/scene-05.webp", alt: "開店の朝、店先に立つ", label: "転機" },
  { src: "/images/life-drama/scene-06.webp", alt: "笑顔でパンを手渡す店主", label: "使命" },
];

/** ご依頼の流れ */
export const steps = [
  {
    step: "01",
    tag: "入口",
    title: lifeDramaOffer.name,
    body: "60分の個別セッション。前半30分のヒアリングと後半30分のストーリー作成で、1分PRアニメの設計図をお渡しします。",
    price: `${lifeDramaOffer.price}`,
    sub: `${lifeDramaOffer.length}・個別・オンライン可`,
  },
  {
    step: "02",
    tag: "第1話",
    title: "60秒 名刺アニメ",
    body: "交流会で名刺代わりに見せる「人生の予告編」。出会った瞬間にファンにします。",
    price: "個別お見積り",
    sub: "撮影なし・写真と資料だけ",
  },
  {
    step: "03",
    tag: "本編",
    title: "人生大河アニメ制作",
    body: "24話連載のショートドラマ＋セールス動画（VSL）を納品。SNS・講演・LP・出版に一生使える資産に。",
    price: "300,000円〜",
    sub: "24話＋VSL",
  },
  {
    step: "04",
    tag: "その先",
    title: "発信・講演・出版へ",
    body: "SNS運用、講演オープニング映像、出版・採用にも展開。物語は一度つくれば、何度でも使えます。",
    price: "ご相談",
    sub: "SNS・講演・出版・採用",
  },
];

/** 小谷寺 READYFOR の実績（企画からSNS集客まで担当）。数字はREADYFORのプロジェクトページ表示（2026-12-23確認） */
export const readyforResult = {
  eyebrow: "READYFOR｜2026年12月18日 募集終了",
  headline:
    "小谷寺の1,213万円は、READYFORの寺社のクラウドファンディング約530件の中で上位1割ほどで、滋賀県の寺社では2つの大手サイトで最も高い金額です。",
  figures: [
    { value: "1,213万円", label: "支援総額" },
    { value: "257名", label: "支援者数" },
    { value: "121%", label: "達成率（目標1,000万円）" },
  ],
  scope: "企画からSNS集客まで、すべてZEROデザインが担当しました。",
  url: "https://readyfor.jp/projects/odaniji",
  linkLabel: "READYFORのプロジェクトページを見る",
} as const;

/** 実績の数字 */
export const stats = [
  { value: "736万円", label: "歴史クラファン 支援総額" },
  { value: "388名", label: "支援者数" },
  { value: "147%", label: "達成率" },
  { value: "約20本", label: "撮影なし・週3本で制作した歴史アニメ" },
];

/** よくある質問 */
export const lifeDramaFaqs = [
  {
    q: "本当に撮影なし・顔出しなしで作れますか？",
    a: "はい。お手元の写真と資料をお送りいただくだけで、本人そっくりのアニメキャラクター（武将姿なども可）を生成して制作します。顔出しが苦手な方ほど向いています。",
  },
  {
    q: "話すのが苦手でも、セッションは大丈夫ですか？",
    a: "大丈夫です。ヒアリングの30分は、アンケートをもとにこちらから質問しながら、ターゲットや強みをパッと整理させていただきます。うまく話せなくても、聴き取った内容を次の30分で1分で伝わる形に整えるのが私の仕事です。",
  },
  {
    q: "セッションを受けたら、必ず本編を頼まないといけませんか？",
    a: "いいえ。セッションでお渡しするストーリーは、そのまま自己紹介やプロフィール文にも使えます。合わないと思えば、セッションで終わって構いません。",
  },
  {
    q: "どんな業種の方に向いていますか？",
    a: "コーチ・コンサル・士業・研修講師・保険・セラピストなど、形のない商品を扱う方。交流会や名刺交換で、自分の強みを一言で覚えてもらいたい方に特に喜ばれています。",
  },
  {
    q: "遠方でも依頼できますか？",
    a: "できます。滋賀県長浜市を拠点にしていますが、セッションはオンラインでも可能です。制作は写真と資料のやり取りだけで進むため、全国どこからでもご依頼いただけます。",
  },
];
