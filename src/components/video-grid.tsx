import Link from 'next/link';
import { VideoCard } from './video-card';
import type { Video } from '@/lib/data';
import { Skeleton } from '@/components/ui/skeleton';

type VideoGridProps = {
  videos: Video[];
  isLoading: boolean;
};

export function VideoGrid({ videos, isLoading }: VideoGridProps) {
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

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {videos.map((video) => (
        <Link href={`/video/${video.slug}`} key={video.id}>
            <VideoCard video={video} />
        </Link>
      ))}
    </div>
  );
}
