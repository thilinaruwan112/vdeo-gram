
'use client';

import { useState, useEffect } from 'react';
import { videos } from '@/lib/data';
import { VideoGrid } from '@/components/video-grid';
import { StoriesGrid } from '@/components/stories-grid';
import { Separator } from '@/components/ui/separator';

export default function TrendingPage() {
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 200); 
    return () => clearTimeout(timer);
  }, []);

  const trendingContent = [...videos].sort((a, b) => {
    const viewsA = parseFloat(a.views.replace('M', '000000').replace('K', '000'));
    const viewsB = parseFloat(b.views.replace('M', '000000').replace('K', '000'));
    return viewsB - viewsA;
  });

  const trendingVideos = trendingContent.filter((v) => v.type === 'video');
  const trendingStories = trendingContent.filter((v) => v.type === 'story');

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="px-4 sm:px-6 lg:px-8 pb-16">
        <div className="my-8">
            <h1 className="text-3xl font-bold font-headline">Trending</h1>
        </div>

        {trendingVideos.length > 0 && (
          <>
            <h2 className="text-2xl font-bold font-headline mb-6">
              Trending Videos
            </h2>
            <VideoGrid
              videos={trendingVideos}
              isLoading={isLoading}
              showAd={false}
            />
          </>
        )}
        
        {trendingVideos.length > 0 && trendingStories.length > 0 && (
            <Separator className="my-12" />
        )}

        {trendingStories.length > 0 && (
            <>
                <h2 className="text-2xl font-bold font-headline mb-6">
                Trending Stories
                </h2>
                <StoriesGrid
                stories={trendingStories}
                isLoading={isLoading}
                />
            </>
        )}
      </div>
    </div>
  );
}
