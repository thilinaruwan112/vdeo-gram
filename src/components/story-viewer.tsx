
'use client';

import Image from 'next/image';
import { Eye } from 'lucide-react';
import type { ContentItem } from '@/lib/data';

type StoryViewerProps = {
  story: ContentItem & { type: 'story' };
};

export function StoryViewer({ story }: StoryViewerProps) {
  if (!story) return null;

  return (
    <article className="prose prose-invert lg:prose-lg max-w-none mx-auto">
        <div className="relative aspect-video rounded-lg overflow-hidden mb-8 shadow-lg lg:shadow-xl lg:shadow-primary/20">
            <Image
                src={story.thumbnail.imageUrl}
                alt={story.title}
                fill
                className="object-cover"
                data-ai-hint={story.thumbnail.imageHint}
            />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>
        <h1 className="text-4xl font-bold font-headline mb-4 text-foreground">{story.title}</h1>
        <div className="flex items-center gap-2 text-muted-foreground mb-8">
            <Eye className="w-5 h-5" />
            <span>{story.views} views</span>
        </div>
        <div className="text-foreground/90 leading-relaxed">
            {story.content.split('\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
            ))}
        </div>
    </article>
  );
}
