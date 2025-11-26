'use client';

import { useState, useEffect } from 'react';
import { videos, type Video } from '@/lib/data';
import { VideoGrid } from '@/components/video-grid';
import { InterstitialAd } from '@/components/interstitial-ad';
import { VideoPlayer } from '@/components/video-player';
import { BannerAd } from '@/components/banner-ad';
import { Logo } from '@/components/icons';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [isInterstitialOpen, setInterstitialOpen] = useState(false);
  const [isPlayerOpen, setPlayerOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500); // Simulate network delay
    return () => clearTimeout(timer);
  }, []);

  const handleVideoSelect = (video: Video) => {
    setSelectedVideo(video);
    setInterstitialOpen(true);
  };

  const handleInterstitialFinish = () => {
    setInterstitialOpen(false);
    setPlayerOpen(true);
  };

  const handlePlayerClose = () => {
    setPlayerOpen(false);
    // Delay clearing selected video to allow for exit animation
    setTimeout(() => {
      setSelectedVideo(null);
    }, 300);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="p-4 sm:p-6 lg:p-8">
        <div className="flex items-center gap-4">
          <Logo className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold font-headline tracking-tight">
            VideoLibrary
          </h1>
        </div>
      </header>

      <main className="px-4 sm:px-6 lg:px-8 pb-16">
        <BannerAd />
        <h2 className="text-2xl font-bold font-headline mb-6">
          Featured Videos
        </h2>
        <VideoGrid
          videos={videos}
          onVideoSelect={handleVideoSelect}
          isLoading={isLoading}
        />
      </main>

      <InterstitialAd
        isOpen={isInterstitialOpen}
        onFinished={handleInterstitialFinish}
      />

      <VideoPlayer
        video={selectedVideo}
        isOpen={isPlayerOpen}
        onClose={handlePlayerClose}
      />
    </div>
  );
}
