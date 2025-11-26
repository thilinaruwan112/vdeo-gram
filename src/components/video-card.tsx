import Image from 'next/image';
import { Clock, Eye } from 'lucide-react';
import type { Video } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

type VideoCardProps = {
  video: Video;
  onVideoSelect: (video: Video) => void;
};

export function VideoCard({ video, onVideoSelect }: VideoCardProps) {
  return (
    <Card
      className="group overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-xl hover:shadow-primary/20 hover:-translate-y-1"
      onClick={() => onVideoSelect(video)}
    >
      <div className="relative aspect-video">
        <Image
          src={video.thumbnail.imageUrl}
          alt={video.title}
          width={600}
          height={400}
          className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
          data-ai-hint={video.thumbnail.imageHint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        <Badge
          variant="secondary"
          className="absolute bottom-2 right-2 text-xs"
        >
          {video.duration}
        </Badge>
        <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <svg className="w-16 h-16 text-primary" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
      </div>
      <CardContent className="p-4 space-y-2">
        <h3 className="font-bold font-headline text-base leading-tight truncate text-foreground">
          {video.title}
        </h3>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Eye className="w-3.5 h-3.5" />
            <span>{video.views} views</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            <span>{video.duration}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
