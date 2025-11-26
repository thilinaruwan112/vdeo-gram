
'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { videos, getVideoBySlug, type ContentItem } from '@/lib/data';
import { VideoPlayer } from '@/components/video-player';
import { StoryViewer } from '@/components/story-viewer';
import { UpNext } from '@/components/up-next';
import { Skeleton } from '@/components/ui/skeleton';

export default function VideoPage() {
  const router = useRouter();
  const params = useParams();
  const slug = params.slug as string;
  
  const [selectedContent, setSelectedContent] = useState<ContentItem | null>(null);

  useEffect(() => {
    if (slug) {
      const content = getVideoBySlug(slug);
      if (content) {
        // Simulate a small delay to see the progress bar
        setTimeout(() => setSelectedContent(content), 200);
      } else {
        router.push('/');
      }
    }
  }, [slug, router]);

  const handleContentSelect = (content: ContentItem) => {
    setSelectedContent(null); // Show loading state
    router.push(`/video/${content.slug}`);
  };
  
  const handleNext = () => {
    if (!selectedContent) return;
    const currentIndex = videos.findIndex(v => v.id === selectedContent.id);
    const nextContent = videos[(currentIndex + 1) % videos.length];
    handleContentSelect(nextContent);
  }

  if (!selectedContent) {
    return (
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <div className="lg:col-span-2 xl:col-span-3">
            <Skeleton className="w-full aspect-video rounded-lg" />
            <div className="mt-4 space-y-2">
              <Skeleton className="h-8 w-3/4 rounded-md" />
              <Skeleton className="h-4 w-1/4 rounded-md" />
            </div>
          </div>
          <div className="lg:col-span-1 xl:col-span-1">
             <Skeleton className="h-8 w-1/2 mb-6 rounded-md" />
             <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                    <div key={i} className="flex items-center gap-4">
                        <Skeleton className="w-32 h-20 rounded-md shrink-0" />
                        <div className="flex-grow space-y-2">
                            <Skeleton className="h-4 w-full rounded-md" />
                            <Skeleton className="h-4 w-2/3 rounded-md" />
                            <Skeleton className="h-3 w-1/4 rounded-md" />
                        </div>
                    </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    );
  }

  const upNextContent = videos.filter((v) => v.id !== selectedContent.id);

  if (selectedContent.type === 'story') {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <div className="flex flex-col lg:flex-row items-start justify-center gap-16 px-4 sm:px-6 lg:px-8 py-12">
          <div className="w-full max-w-2xl">
            <StoryViewer
              story={selectedContent}
            />
          </div>
          <div className="w-full lg:w-96 lg:sticky lg:top-8">
            <UpNext videos={upNextContent.filter(v => v.type === 'story')} onVideoSelect={handleContentSelect} />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-8 px-4 sm:px-6 lg:px-8 pt-8">
        <div className="lg:col-span-2 xl:col-span-3">
          <VideoPlayer
            video={selectedContent}
            onVideoEnd={() => handleContentSelect(upNextContent.filter(v => v.type === 'video')[0])}
          />
          <div className="mt-4">
            <h1 className="text-2xl font-bold font-headline">{selectedContent.title}</h1>
            <p className="text-muted-foreground">{selectedContent.views} views</p>
          </div>
        </div>
        <div className="lg:col-span-1 xl:col-span-1">
          <UpNext videos={upNextContent.filter(v => v.type === 'video')} onVideoSelect={handleContentSelect} />
        </div>
      </div>
    </div>
  );
}
