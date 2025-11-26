'use client';

import { useState, useEffect } from 'react';
import { videos, type Video } from '@/lib/data';
import { VideoGrid } from '@/components/video-grid';
import { InterstitialAd } from '@/components/interstitial-ad';
import { VideoPlayer } from '@/components/video-player';
import { BannerAd } from '@/components/banner-ad';
import { Logo } from '@/components/icons';
import { UpNext } from '@/components/up-next';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [isInterstitialOpen, setInterstitialOpen] = useState(false);
  const [showPlayerView, setShowPlayerView] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500); // Simulate network delay
    return () => clearTimeout(timer);
  }, []);

  const handleVideoSelect = (video: Video) => {
    setSelectedVideo(video);
    if (showPlayerView) {
      // If we are already in the player view, just switch the video
    } else {
      setInterstitialOpen(true);
    }
  };

  const handleInterstitialFinish = () => {
    setInterstitialOpen(false);
    setShowPlayerView(true);
  };

  const handleBackToBrowse = () => {
    setShowPlayerView(false);
    setSelectedVideo(null);
  };

  if (showPlayerView && selectedVideo) {
    const upNextVideos = videos.filter((v) => v.id !== selectedVideo.id);
    return (
      <div className="min-h-screen bg-background text-foreground">
        <header className="p-4 sm:p-6 lg:p-8">
            <Button variant="ghost" onClick={handleBackToBrowse}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to browse
            </Button>
        </header>
        <main className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-8 px-4 sm:px-6 lg:px-8">
          <div className="lg:col-span-2 xl:col-span-3">
            <VideoPlayer
              video={selectedVideo}
              onClose={() => {}} 
              onVideoEnd={() => handleVideoSelect(upNextVideos[0])}
            />
             <div className="mt-4">
                <h1 className="text-2xl font-bold font-headline">{selectedVideo.title}</h1>
                <p className="text-muted-foreground">{selectedVideo.views} views</p>
            </div>
          </div>
          <div className="lg:col-span-1 xl:col-span-1">
            <UpNext videos={upNextVideos} onVideoSelect={handleVideoSelect} />
          </div>
        </main>
      </div>
    );
  }

  return (
    <>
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
      </div>
      <InterstitialAd
        isOpen={isInterstitialOpen}
        onFinished={handleInterstitialFinish}
      />
    </>
  );
}
