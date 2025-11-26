'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { videos, getVideoBySlug, type Video } from '@/lib/data';
import { VideoPlayer } from '@/components/video-player';
import { ShortPlayer } from '@/components/short-player';
import { UpNext } from '@/components/up-next';
import { Skeleton } from '@/components/ui/skeleton';

export default function VideoPage() {
  const router = useRouter();
  const params = useParams();
  const slug = params.slug as string;
  
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);

  useEffect(() => {
    if (slug) {
      const video = getVideoBySlug(slug);
      if (video) {
        // Simulate a small delay to see the progress bar
        setTimeout(() => setSelectedVideo(video), 200);
      } else {
        router.push('/');
      }
    }
  }, [slug, router]);

  const handleVideoSelect = (video: Video) => {
    setSelectedVideo(null); // Show loading state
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
