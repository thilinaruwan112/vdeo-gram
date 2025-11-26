
'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { videos, getVideoBySlug, type Video } from '@/lib/data';
import { VideoPlayer } from '@/components/video-player';
import { UpNext } from '@/components/up-next';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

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
        // Handle video not found, maybe redirect
        router.push('/');
      }
    }
  }, [slug, router]);

  const handleVideoSelect = (video: Video) => {
    router.push(`/video/${video.slug}`);
  };

  if (!selectedVideo) {
    // Optional: add a loading state
    return <div>Loading...</div>;
  }

  const upNextVideos = videos.filter((v) => v.id !== selectedVideo.id);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="p-4 sm:p-6 lg:p-8">
        <Link href="/" legacyBehavior>
          <Button variant="ghost">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to browse
          </Button>
        </Link>
      </header>
      <main className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-8 px-4 sm:px-6 lg:px-8">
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
          <UpNext videos={upNextVideos} onVideoSelect={handleVideoSelect} />
        </div>
      </main>
    </div>
  );
}
