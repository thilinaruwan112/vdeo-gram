
import Link from 'next/link';
import { VideoCard } from './video-card';
import type { ContentItem } from '@/lib/data';
import { Skeleton } from '@/components/ui/skeleton';
import { GridAd } from './grid-ad';

type VideoGridProps = {
  videos: (ContentItem & { type: 'video' })[];
  isLoading: boolean;
  showAd?: boolean;
};

export function VideoGrid({ videos, isLoading, showAd = true }: VideoGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="space-y-2">
            <Skeleton className="h-auto aspect-video rounded-lg" />
            <Skeleton className="h-5 w-5/6 rounded-md" />
            <Skeleton className="h-4 w-3/4 rounded-md" />
          </div>
        ))}
      </div>
    );
  }

  const adPosition = 4;
  const content: (ContentItem & {type: 'video'} | { isAd: true })[] = [...videos];
  if (showAd && videos.length > adPosition) {
    content.splice(adPosition, 0, { isAd: true });
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {content.map((item, index) => {
        if ('isAd' in item) {
          return <GridAd key="ad" />;
        }
        return (
          <Link href={`/video/${item.slug}`} key={item.id}>
            <VideoCard video={item} />
          </Link>
        );
      })}
    </div>
  );
}
