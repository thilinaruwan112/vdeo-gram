
'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { videos, getVideoBySlug, type Video } from '@/lib/data';
import { VideoPlayer } from '@/components/video-player';
import { ShortPlayer } from '@/components/short-player';
import { UpNext } from '@/components/up-next';
import { Progress } from '@/components/ui/progress';

export default function VideoPage() {
  const router = useRouter();
  const params = useParams();
  const slug = params.slug as string;
  
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [loadingProgress, setLoadingProgress] = useState(0);

  useEffect(() => {
    if (slug) {
      const video = getVideoBySlug(slug);
      if (video) {
        setSelectedVideo(video);
      } else {
        router.push('/');
      }
    }
  }, [slug, router]);

  useEffect(() => {
    if (!selectedVideo) {
      setLoadingProgress(0); // Reset progress on new load
      const interval = setInterval(() => {
        setLoadingProgress((prev) => {
          if (prev >= 95) {
            clearInterval(interval);
            return 95;
          }
          return prev + 5;
        });
      }, 100);
      return () => clearInterval(interval);
    } else {
      setLoadingProgress(100);
    }
  }, [selectedVideo]);

  const handleVideoSelect = (video: Video) => {
    router.push(`/video/${video.slug}`);
  };
  
  const handleNextVideo = () => {
    if (!selectedVideo) return;
    const currentIndex = videos.findIndex(v => v.id === selectedVideo.id);
    const nextVideo = videos[(currentIndex + 1) % videos.length];
    handleVideoSelect(nextVideo);
  }

  if (!selectedVideo) {
    return (
      <div className="fixed top-0 left-0 w-full z-50">
        <Progress value={loadingProgress} className="h-1 rounded-none bg-accent" />
      </div>
    );
  }

  const upNextVideos = videos.filter((v) => v.id !== selectedVideo.id);

  if (selectedVideo.type === 'short') {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <div className="flex flex-col lg:flex-row items-start justify-center gap-8 px-4 sm:px-6 lg:px-8 pt-8">
          <div className="w-full max-w-sm">
            <ShortPlayer
              video={selectedVideo}
              onVideoEnd={handleNextVideo}
            />
          </div>
          <div className="w-full max-w-sm lg:max-w-xs">
            <UpNext videos={upNextVideos.filter(v => v.type === 'short')} onVideoSelect={handleVideoSelect} />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-8 px-4 sm_px-6 lg_px-8 pt-8">
        <div className="lg:col-span-2 xl:col-span-3">
          <VideoPlayer
            video={selectedVideo}
            onVideoEnd={() => handleVideoSelect(upNextVideos[0])}
          />
          <div className="mt-4">
            <h1 className="text-2xl font-bold font-headline">{selectedVideo.title}</h1>
            <p className="text-muted-foreground">{selectedVideo.views} views</p>
          </div>
        </div>
        <div className="lg:col-span-1 xl:col-span-1">
          <UpNext videos={upNextVideos.filter(v => v.type === 'video')} onVideoSelect={handleVideoSelect} />
        </div>
      </div>
    </div>
  );
}
