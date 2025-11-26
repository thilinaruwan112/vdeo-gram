'use client';

import { useState, useEffect } from 'react';
import { videos, type Video } from '@/lib/data';
import { VideoGrid } from '@/components/video-grid';
import { BannerAd } from '@/components/banner-ad';
import { Navbar } from '@/components/navbar';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500); // Simulate network delay
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="px-4 sm:px-6 lg:px-8 pb-16">
        <BannerAd />
        <h2 className="text-2xl font-bold font-headline mb-6">
          Featured Videos
        </h2>
        <VideoGrid
          videos={videos}
          isLoading={isLoading}
        />
      </main>
    </div>
  );
}
