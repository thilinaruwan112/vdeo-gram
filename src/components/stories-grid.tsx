
import Link from 'next/link';
import { StoryCard } from './story-card';
import type { ContentItem } from '@/lib/data';
import { Skeleton } from '@/components/ui/skeleton';

type StoriesGridProps = {
  stories: (ContentItem & { type: 'story' })[];
  isLoading: boolean;
};

export function StoriesGrid({ stories, isLoading }: StoriesGridProps) {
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
      {stories.map((story) => (
        <Link href={`/video/${story.slug}`} key={story.id}>
            <StoryCard story={story} />
        </Link>
      ))}
    </div>
  );
}
