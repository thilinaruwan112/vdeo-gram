
'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { videos, getVideoBySlug, type ContentItem } from '@/lib/data';
import { StoryViewer } from '@/components/story-viewer';
import { UpNext } from '@/components/up-next';
import { Progress } from '@/components/ui/progress';

export default function StoryPage() {
  const router = useRouter();
  const params = useParams();
  const slug = params.slug as string;
  
  const [selectedContent, setSelectedContent] = useState<ContentItem | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      const content = getVideoBySlug(slug);
      if (content && content.type === 'story') {
        setIsLoading(true);
        setTimeout(() => {
            setSelectedContent(content);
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

  return null;
}
