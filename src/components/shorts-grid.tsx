
import Link from 'next/link';
import { ShortCard } from './short-card';
import type { Video } from '@/lib/data';
import { Skeleton } from '@/components/ui/skeleton';

type ShortsGridProps = {
  shorts: Video[];
  isLoading: boolean;
};

export function ShortsGrid({ shorts, isLoading }: ShortsGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="space-y-2">
            <Skeleton className="h-auto aspect-[9/16] rounded-lg" />
            <Skeleton className="h-4 w-5/6 rounded-md" />
            <Skeleton className="h-3 w-3/4 rounded-md" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4">
      {shorts.map((short) => (
        <Link href={`/video/${short.slug}`} key={short.id}>
            <ShortCard short={short} />
        </Link>
      ))}
    </div>
  );
}

    