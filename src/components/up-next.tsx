
'use client';

import Image from 'next/image';
import type { ContentItem } from '@/lib/data';
import { ScrollArea } from '@/components/ui/scroll-area';

type UpNextProps = {
  videos: ContentItem[];
  onVideoSelect: (video: ContentItem) => void;
};

export function UpNext({ videos, onVideoSelect }: UpNextProps) {
  const isStories = videos.every(v => v.type === 'story');
  
  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold font-headline mb-6">Up Next</h2>
      <ScrollArea className="h-[60vh] lg:h-[calc(100vh-200px)]">
        <div className="space-y-4">
          {videos.map((video) => (
              <div
                  key={video.id}
                  className="flex items-center gap-4 cursor-pointer group"
                  onClick={() => onVideoSelect(video)}
              >
                  <div className={`relative ${isStories ? 'w-20 h-28' : 'w-32 h-20'} rounded-md overflow-hidden shrink-0`}>
                  <Image
                      src={video.thumbnail.imageUrl}
                      alt={video.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={video.thumbnail.imageHint}
                  />
                  </div>
                  <div className="flex-grow">
                  <h4 className="text-sm font-semibold leading-tight line-clamp-2 group-hover:text-primary">
                      {video.title}
                  </h4>
                  <p className="text-xs text-muted-foreground mt-1">
                      {video.views} views
                  </p>
                  </div>
              </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
