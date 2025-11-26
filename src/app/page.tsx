
'use client';

import { useState, useEffect } from 'react';
import { videos, type Video } from '@/lib/data';
import { VideoGrid } from '@/components/video-grid';
import { StoriesGrid } from '@/components/stories-grid';
import { BannerAd } from '@/components/banner-ad';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);

  // Data is now loaded on the server, but we can keep a brief client-side loading for effect if needed
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 200); // Short delay for visual transition
    return () => clearTimeout(timer);
  }, []);

  const featuredVideos = videos.filter((v) => v.type === 'video');
  const featuredStories = videos.filter((v) => v.type === 'story');

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="px-4 sm:px-6 lg:px-8 pb-16">
        <BannerAd />
        <h2 className="text-2xl font-bold font-headline mb-6">
          Featured Videos
        </h2>
        <VideoGrid
          videos={featuredVideos}
          isLoading={isLoading}
        />
        <Separator className="my-12" />
        <h2 className="text-2xl font-bold font-headline mb-6">
          Featured Stories
        </h2>
        <StoriesGrid
          stories={featuredStories}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}
