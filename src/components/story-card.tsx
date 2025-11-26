
import Image from 'next/image';
import { Eye, Play } from 'lucide-react';
import type { Video } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';

type StoryCardProps = {
  story: Video;
};

export function StoryCard({ story }: StoryCardProps) {
  return (
    <Card
      className="group overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-xl hover:shadow-primary/20 hover:-translate-y-1 h-full"
    >
      <div className="relative aspect-[9/16]">
        <Image
          src={story.thumbnail.imageUrl}
          alt={story.title}
          fill
          className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
          data-ai-hint={story.thumbnail.imageHint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-0 left-0 p-4 text-white">
            <h3 className="font-bold font-headline text-base leading-tight line-clamp-2">
            {story.title}
            </h3>
            <div className="flex items-center gap-1.5 text-xs mt-1">
                <Eye className="w-3.5 h-3.5" />
                <span>{story.views}</span>
            </div>
        </div>

        <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Play className="w-16 h-16 text-primary" fill="currentColor"/>
        </div>
      </div>
    </Card>
  );
}
