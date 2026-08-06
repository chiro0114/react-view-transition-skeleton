import { useViewTransitionDemo, ViewTransitionFeed } from './ViewTransitionDemo';
import { feed, loadVideoFeed } from './demo/feed';

const loadDemoFeed = () => loadVideoFeed(1600);

const categories = [
  'すべて',
  '音楽',
  'ライブ',
  'ミックス',
  'プログラミング',
  'デザイン',
  '料理',
  '最近アップロードされた動画',
];

function Icon({ name }: { name: string }) {
  const paths: Record<string, React.ReactNode> = {
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    search: <><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" /></>,
    mic: <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M6.5 11a5.5 5.5 0 0 0 11 0M12 17v4M9 21h6" /></>,
    create: <><path d="M14 8.5 19 6v12l-5-2.5" /><rect x="3" y="6" width="12" height="12" rx="2" /><path d="M9 9v6M6 12h6" /></>,
    bell: <><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 8h18c0-1-3-1-3-8ZM10 21h4" /></>,
    home: <><path d="m3 11 9-7 9 7" /><path d="M5 10v10h14V10M9 20v-6h6v6" /></>,
    shorts: <><path d="m10 3 6 3.5-4 2.3 4 2.2-6 3.5-3-1.7a3 3 0 0 1 0-5.2L10 6l-2-1.2L10 3Z" /><path d="m11 9 4 2.3-4 2.2-4-2.2L11 9Z" /></>,
    subs: <><rect x="4" y="6" width="16" height="12" rx="2" /><path d="m10 10 5 3-5 3v-6ZM7 3h10" /></>,
    library: <><path d="M5 4v16M9 4v16M13 5l4-1 3 15-4 1-3-15Z" /></>,
    history: <><path d="M4 5v5h5" /><path d="M5.5 9a8 8 0 1 1-.4 5" /><path d="M12 8v5l3 2" /></>,
    playlist: <><path d="M4 6h11M4 11h11M4 16h7M18 13v7M15 16.5h6" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v6l4 2" /></>,
    like: <><path d="M7 21H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3M7 21V10l4-7a2 2 0 0 1 3 2v4h5a2 2 0 0 1 2 2l-2 8a2 2 0 0 1-2 2H7Z" /></>,
    replay: <><path d="M20 11a8 8 0 1 0-2.3 5.7" /><path d="M20 5v6h-6" /></>,
  };

  return (
    <svg aria-hidden="true" className="icon" viewBox="0 0 24 24">
      {paths[name]}
    </svg>
  );
}

function TopBar({
  replay,
  transitionsEnabled,
  toggleTransitions,
}: {
  replay: () => void;
  transitionsEnabled: boolean;
  toggleTransitions: () => void;
}) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="icon-button" type="button" aria-label="メニュー"><Icon name="menu" /></button>
      </div>

      <div className="search-area">
        <div className="search-box">
          <input aria-label="検索" placeholder="検索" />
          <button type="button" aria-label="検索"><Icon name="search" /></button>
        </div>
        <button className="icon-button mic-button" type="button" aria-label="音声で検索"><Icon name="mic" /></button>
      </div>

      <div className="topbar-actions">
        <button className="replay-topbar" onClick={replay} type="button">
          <Icon name="replay" />
          デモを再生
        </button>
        <button
          aria-pressed={!transitionsEnabled}
          className={`transition-toggle${transitionsEnabled ? '' : ' is-disabled'}`}
          onClick={toggleTransitions}
          type="button"
        >
          <span aria-hidden="true" />
          {transitionsEnabled ? 'ViewTransitionを無効化' : 'ViewTransitionを有効化'}
        </button>
        <button className="icon-button" type="button" aria-label="作成"><Icon name="create" /></button>
        <button className="icon-button notification" type="button" aria-label="通知"><Icon name="bell" /><span>3</span></button>
        <div className="user-avatar">R</div>
      </div>
    </header>
  );
}

const firstNavigation = [
  ['home', 'ホーム'],
  ['shorts', 'ショート'],
  ['subs', '登録チャンネル'],
];

const secondNavigation = [
  ['library', 'マイページ'],
  ['history', '履歴'],
  ['playlist', '再生リスト'],
  ['clock', '後で見る'],
  ['like', '高く評価した動画'],
];

function NavigationGroup({ items, active = false }: { items: string[][]; active?: boolean }) {
  return (
    <nav className="nav-group">
      {items.map(([icon, label], index) => (
        <button className={active && index === 0 ? 'nav-item active' : 'nav-item'} key={label} type="button">
          <Icon name={icon} />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}

function Sidebar() {
  return (
    <aside className="sidebar">
      <NavigationGroup active items={firstNavigation} />
      <NavigationGroup items={secondNavigation} />
      <section className="subscriptions">
        <h2>登録チャンネル</h2>
        {[
          ['F', 'Frontend Studio', 'violet'],
          ['D', 'Design Note', 'coral'],
          ['Q', 'Quiet Hours', 'ocean'],
          ['T', 'Tokyo on Foot', 'sunset'],
        ].map(([initial, label, tone]) => (
          <button className="subscription-item" key={label} type="button">
            <span className={`subscription-avatar avatar-${tone}`}>{initial}</span>
            <span>{label}</span>
            <i />
          </button>
        ))}
      </section>
      <footer className="sidebar-footer">
        <p>概要 プレス 著作権<br />お問い合わせ クリエイター</p>
        <p>利用規約 プライバシー<br />ポリシーとセキュリティ</p>
        <span>© 2026 Demo</span>
      </footer>
    </aside>
  );
}

export default function App() {
  const demo = useViewTransitionDemo(loadDemoFeed);

  return (
    <div className="youtube-app">
      <TopBar
        replay={demo.replay}
        toggleTransitions={demo.toggleTransitions}
        transitionsEnabled={demo.transitionsEnabled}
      />
      <Sidebar />

      <main className="feed-shell">
        <div className="category-row">
          {categories.map((category, index) => (
            <button className={index === 0 ? 'category active' : 'category'} key={category} type="button">
              {category}
            </button>
          ))}
        </div>

        <ViewTransitionFeed videos={feed.videos} {...demo.feedProps} />
      </main>
    </div>
  );
}
