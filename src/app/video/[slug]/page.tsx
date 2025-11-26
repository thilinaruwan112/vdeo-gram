
'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { videos, getVideoBySlug, type Video } from '@/lib/data';
import { VideoPlayer } from '@/components/video-player';
import { ShortPlayer } from '@/components/short-player';
import { UpNext } from '@/components/up-next';

export default function VideoPage() {
  const router = useRouter();
  const params = useParams();
  const slug = params.slug as string;
  
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);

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
    return <div>Loading...</div>;
  }

  const upNextVideos = videos.filter((v) => v.id !== selectedVideo.id);

  if (selectedVideo.type === 'short') {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <main className="flex flex-col lg:flex-row items-center justify-center gap-8 px-4 sm:px-6 lg:px-8 pt-8">
          <div className="w-full max-w-sm">
            <ShortPlayer
              video={selectedVideo}
              onVideoEnd={handleNextVideo}
            />
          </div>
          <div className="w-full max-w-sm lg:max-w-xs">
            <UpNext videos={upNextVideos.filter(v => v.type === 'short')} onVideoSelect={handleVideoSelect} />
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-8 px-4 sm:px-6 lg:px-8 pt-8">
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
      </main>
    </div>
  );
}
