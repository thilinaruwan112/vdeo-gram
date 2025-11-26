
'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { videos, getVideoBySlug, type ContentItem } from '@/lib/data';
import { VideoPlayer } from '@/components/video-player';
import { UpNext } from '@/components/up-next';
import { Progress } from '@/components/ui/progress';

export default function VideoPage() {
  const router = useRouter();
  const params = useParams();
  const slug = params.slug as string;
  
  const [selectedContent, setSelectedContent] = useState<ContentItem | null>(null);
  const [isLoading, setIsLoading] = useState(true);


  useEffect(() => {
    if (slug) {
      const content = getVideoBySlug(slug);
      if (content && content.type === 'video') {
        setIsLoading(true);
        // Simulate a small delay to see the progress bar
        setTimeout(() => {
          setSelectedContent(content)
          setIsLoading(false);
        }, 200);
      } else {
        router.push('/');
      }
    }
  }, [slug, router]);

  const handleContentSelect = (content: ContentItem) => {
    setIsLoading(true); 
    const path = content.type === 'video' ? `/video/${content.slug}` : `/story/${content.slug}`;
    router.push(path);
  };
  
  const handleNext = () => {
    if (!selectedContent) return;
    const currentIndex = videos.findIndex(v => v.id === selectedContent.id);
    const nextContent = videos[(currentIndex + 1) % videos.length];
    handleContentSelect(nextContent);
  }

  if (isLoading || !selectedContent) {
     return (
      <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-background">
        <div className="w-full h-full flex items-center justify-center">
            <Progress value={100} className="absolute top-0 left-0 h-1 w-full animate-pulse duration-1000" />
        </div>
      </div>
    );
  }

  const upNextContent = videos.filter((v) => v.id !== selectedContent.id);

  return (
    <div className="min-h-screen bg-background text-foreground lg:pl-8 lg:pt-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 lg:gap-8 items-start">
        <div className="lg:col-span-2 xl:col-span-3">
          <VideoPlayer
            video={selectedContent.type === 'video' ? selectedContent : null}
            onVideoEnd={() => handleContentSelect(upNextContent.filter(v => v.type === 'video')[0])}
          />
          <div className="p-4">
            <h1 className="text-2xl font-bold font-headline">{selectedContent.title}</h1>
            <p className="text-muted-foreground">{selectedContent.views} views</p>
          </div>
        </div>
        <div className="lg:col-span-1 xl:col-span-1 lg:sticky lg:top-8">
          <UpNext videos={upNextContent.filter(v => v.type === 'video')} onVideoSelect={handleContentSelect} />
        </div>
      </div>
    </div>
  );
}
