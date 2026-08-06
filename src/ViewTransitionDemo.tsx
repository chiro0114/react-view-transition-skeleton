import { Suspense, use, useState, ViewTransition } from 'react';
import type { Feed, Video } from './demo/feed';
import {
  SkeletonThumbnail,
  SkeletonVideoDetails,
  Thumbnail,
  VideoDetails,
} from './demo/VideoCard';

type FeedRequest = {
  id: number;
  promise: Promise<Feed>;
};

function createRequest(
  id: number,
  loadFeed: () => Promise<Feed>,
  beforeResolve: () => void,
): FeedRequest {
  const promise = loadFeed().then(
    (result) =>
      new Promise<Feed>((resolve) => {
        beforeResolve();
        window.requestAnimationFrame(() => resolve(result));
      }),
  );

  return { id, promise };
}

function AsyncThumbnail({ index, promise }: { index: number; promise: Promise<Feed> }) {
  return <Thumbnail video={use(promise).videos[index]} />;
}

function AsyncVideoDetails({ index, promise }: { index: number; promise: Promise<Feed> }) {
  return <VideoDetails video={use(promise).videos[index]} />;
}

function VideoSlot({
  index,
  promise,
  requestId,
  transitionsEnabled,
}: {
  index: number;
  promise: Promise<Feed>;
  requestId: number;
  transitionsEnabled: boolean;
}) {
  return (
    <article className="video-card">
      <ViewTransition update={transitionsEnabled ? 'thumbnail-reveal' : 'none'}>
        <Suspense key={`thumbnail-${requestId}`} fallback={<SkeletonThumbnail />}>
          <AsyncThumbnail index={index} promise={promise} />
        </Suspense>
      </ViewTransition>

      <ViewTransition update={transitionsEnabled ? 'metadata-fade' : 'none'}>
        <Suspense key={`details-${requestId}`} fallback={<SkeletonVideoDetails />}>
          <AsyncVideoDetails index={index} promise={promise} />
        </Suspense>
      </ViewTransition>
    </article>
  );
}

type ViewTransitionFeedProps = {
  videos: Video[];
  promise: Promise<Feed>;
  requestId: number;
  transitionsEnabled: boolean;
};

export function ViewTransitionFeed(props: ViewTransitionFeedProps) {
  const { videos, ...slotProps } = props;

  return (
    <div className="video-grid" aria-label="おすすめ動画">
      {videos.map((video, index) => (
        <VideoSlot index={index} key={video.id} {...slotProps} />
      ))}
    </div>
  );
}

export function useViewTransitionDemo(loadFeed: () => Promise<Feed>) {
  const [transitionsEnabled, setTransitionsEnabled] = useState(true);
  const [revealReady, setRevealReady] = useState(false);
  const [request, setRequest] = useState(() =>
    createRequest(0, loadFeed, () => setRevealReady(true)),
  );

  const replay = () => {
    setRevealReady(false);
    setRequest((current) =>
      createRequest(current.id + 1, loadFeed, () => setRevealReady(true)),
    );
  };

  return {
    replay,
    transitionsEnabled,
    toggleTransitions: () => setTransitionsEnabled((enabled) => !enabled),
    feedProps: {
      promise: request.promise,
      requestId: request.id,
      transitionsEnabled: transitionsEnabled && revealReady,
    },
  };
}
