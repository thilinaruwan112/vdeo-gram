
'use client';

import Image from 'next/image';
import type { Video } from '@/lib/data';
import { ScrollArea } from '@/components/ui/scroll-area';

type UpNextProps = {
  videos: Video[];
  onVideoSelect: (video: Video) => void;
};

export function UpNext({ videos, onVideoSelect }: UpNextProps) {
  const isShorts = videos.every(v => v.type === 'short');
  
  return (
    <div className="bg-card rounded-lg p-6">
      <h2 className="text-2xl font-bold font-headline mb-6">Up Next</h2>
      <ScrollArea className="h-[60vh] lg:h-[calc(100vh-200px)]">
        <div className="space-y-4">
          {videos.map((video) => (
              <div
                  key={video.id}
                  className="flex items-center gap-4 cursor-pointer group"
                  onClick={() => onVideoSelect(video)}
              >
                  <div className={`relative ${isShorts ? 'w-20 h-28' : 'w-32 h-20'} rounded-md overflow-hidden shrink-0`}>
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
