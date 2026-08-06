import type { Video } from './feed';

export function SkeletonThumbnail() {
  return <div className="skeleton-block skeleton-thumbnail" aria-hidden="true" />;
}
export function SkeletonVideoDetails() {
  return (
    <div className="video-info" aria-hidden="true">
      <div className="skeleton-block skeleton-channel" />
      <div className="video-copy">
        <div className="skeleton-block skeleton-line long" />
        <div className="skeleton-block skeleton-line medium" />
        <div className="skeleton-block skeleton-line short" />
      </div>
    </div>
  );
}

export function Thumbnail({ video }: { video: Video }) {
  return (
    <div className={`video-thumbnail thumbnail-${video.theme}`}>
      <span className="thumbnail-orb orb-one" />
      <span className="thumbnail-orb orb-two" />
      <span className="thumbnail-grid" />
      <div className="thumbnail-copy">
        <span>{video.tag}</span>
        <strong>{video.headline}</strong>
      </div>
      <time>{video.duration}</time>
    </div>
  );
}

export function VideoDetails({ video }: { video: Video }) {
  return (
    <div className="video-info">
      <div className={`channel-avatar avatar-${video.theme}`}>{video.channelInitial}</div>

      <div className="video-copy">
        <h2>{video.title}</h2>
        <p>
          {video.channel}
          {video.verified && <span className="verified">✓</span>}
        </p>
        <p>{video.views} ・ {video.publishedAt}</p>
      </div>

      <button className="more-button" type="button" aria-label="操作メニュー">
        <i /><i /><i />
      </button>
    </div>
  );
}
