export type VideoTheme =
  | 'coral'
  | 'violet'
  | 'ocean'
  | 'lime'
  | 'sunset'
  | 'mono'
  | 'sky'
  | 'amber'
  | 'rose'
  | 'mint'
  | 'indigo'
  | 'red';

export type Video = {
  id: number;
  title: string;
  channel: string;
  channelInitial: string;
  views: string;
  publishedAt: string;
  duration: string;
  tag: string;
  headline: string;
  theme: VideoTheme;
  verified?: boolean;
};

export type Feed = { videos: Video[] };

export const feed: Feed = {
  videos: [
    {
      id: 1,
      title: 'デザインが一気に垢抜ける、余白のつくり方',
      channel: 'Design Note',
      channelInitial: 'D',
      views: '18万 回視聴',
      publishedAt: '3日前',
      duration: '12:48',
      tag: 'DESIGN NOTE #42',
      headline: '余白で\n魅せる。',
      theme: 'coral',
      verified: true,
    },
    {
      id: 2,
      title: 'React ViewTransitionを15分で理解する',
      channel: 'Frontend Studio',
      channelInitial: 'F',
      views: '8.4万 回視聴',
      publishedAt: '1週間前',
      duration: '15:02',
      tag: 'REACT CANARY',
      headline: 'UIを\nつなぐ技術',
      theme: 'violet',
      verified: true,
    },
    {
      id: 3,
      title: '静かな海辺で作業する2時間｜波の音・広告なし',
      channel: 'Quiet Hours',
      channelInitial: 'Q',
      views: '120万 回視聴',
      publishedAt: '2か月前',
      duration: '2:00:01',
      tag: 'DEEP FOCUS',
      headline: 'COASTAL\nWORKSPACE',
      theme: 'ocean',
    },
    {
      id: 4,
      title: 'エンジニアのためのFigma入門：Auto Layout編',
      channel: 'UI Engineering',
      channelInitial: 'U',
      views: '4.1万 回視聴',
      publishedAt: '5日前',
      duration: '24:17',
      tag: 'FIGMA BASICS',
      headline: 'AUTO\nLAYOUT',
      theme: 'lime',
      verified: true,
    },
    {
      id: 5,
      title: '朝の東京を歩く｜浅草から隅田川まで',
      channel: 'Tokyo on Foot',
      channelInitial: 'T',
      views: '36万 回視聴',
      publishedAt: '3週間前',
      duration: '38:26',
      tag: 'TOKYO 06:12 AM',
      headline: 'MORNING\nWALK',
      theme: 'sunset',
    },
    {
      id: 6,
      title: 'コードレビューで本当に見るべき5つのこと',
      channel: 'Readable Code',
      channelInitial: 'R',
      views: '11万 回視聴',
      publishedAt: '6日前',
      duration: '18:40',
      tag: 'CODE REVIEW',
      headline: 'READ\nBETWEEN\nTHE LINES',
      theme: 'mono',
      verified: true,
    },
    {
      id: 7,
      title: '知らない街で、知らない電車に乗ってみた',
      channel: 'Small Journey',
      channelInitial: 'S',
      views: '72万 回視聴',
      publishedAt: '1か月前',
      duration: '21:09',
      tag: 'A SMALL JOURNEY',
      headline: 'どこかへ、\n行こう。',
      theme: 'sky',
    },
    {
      id: 8,
      title: '最高のカルボナーラを家で作る方法',
      channel: 'Kitchen Stories',
      channelInitial: 'K',
      views: '205万 回視聴',
      publishedAt: '4か月前',
      duration: '10:32',
      tag: 'PASTA AT HOME',
      headline: 'CARBO\nNARA',
      theme: 'amber',
      verified: true,
    },
    {
      id: 9,
      title: '2026年、Webフロントエンドはどう変わる？',
      channel: 'Web Platform Today',
      channelInitial: 'W',
      views: '9.8万 回視聴',
      publishedAt: '2日前',
      duration: '28:54',
      tag: 'WEB PLATFORM',
      headline: 'THE WEB\nIN 2026',
      theme: 'rose',
      verified: true,
    },
    {
      id: 10,
      title: '観葉植物のある部屋｜小さな部屋の整え方',
      channel: 'Room and Life',
      channelInitial: 'L',
      views: '63万 回視聴',
      publishedAt: '2週間前',
      duration: '16:11',
      tag: 'ROOM TOUR',
      headline: 'GREEN\nAT HOME',
      theme: 'mint',
    },
    {
      id: 11,
      title: 'TypeScriptの型パズルを一緒に解こう',
      channel: 'Type Gym',
      channelInitial: 'T',
      views: '3.7万 回視聴',
      publishedAt: '4日前',
      duration: '31:05',
      tag: 'TYPE CHALLENGE',
      headline: 'TYPE\nGYM',
      theme: 'indigo',
    },
    {
      id: 12,
      title: '新しいキーボードが届いたので開封します',
      channel: 'Desk Setup Lab',
      channelInitial: 'D',
      views: '14万 回視聴',
      publishedAt: '8日前',
      duration: '13:27',
      tag: 'NEW GEAR',
      headline: 'LESS,\nBUT BETTER.',
      theme: 'red',
      verified: true,
    },
  ],
};

export function loadVideoFeed(delayMs: number): Promise<Feed> {
  return new Promise((resolve) => {
    window.setTimeout(() => resolve(feed), delayMs);
  });
}
