
'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import type { Video } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

type StoryPlayerProps = {
  video: Video | null;
  onVideoEnd?: () => void;
};

export function StoryPlayer({ video, onVideoEnd }: StoryPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const hideControls = useCallback(() => {
    if (isPlaying) {
      setShowControls(false);
    }
  }, [isPlaying]);

  const handleInteraction = useCallback(() => {
    setShowControls(true);
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
    controlsTimeoutRef.current = setTimeout(hideControls, 3000);
  }, [hideControls]);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (videoElement) {
        videoElement.pause();
        setProgress(0);

        videoElement.src = video?.videoSrc || '';
        videoElement.load();
        
        const playPromise = videoElement.play();
        if (playPromise !== undefined) {
            playPromise.then(() => {
                setIsPlaying(true);
                controlsTimeoutRef.current = setTimeout(hideControls, 3000);
            }).catch(() => {
                setIsPlaying(false);
                setShowControls(true);
            });
        }
    }
  }, [video, hideControls]);

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setProgress((videoRef.current.currentTime / videoRef.current.duration) * 100);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      const newMuted = !videoRef.current.muted;
      videoRef.current.muted = newMuted;
      setIsMuted(newMuted);
    }
  };

  if (!video) return null;

  return (
    <div 
      className="relative w-full aspect-[9/16] bg-black rounded-xl overflow-hidden shadow-2xl shadow-primary/10" 
      onClick={togglePlayPause}
      onMouseMove={handleInteraction} 
      onMouseLeave={hideControls}
    >
      <video
        ref={videoRef}
        className="w-full h-full object-contain"
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => {
          setIsPlaying(false);
          onVideoEnd?.();
        }}
        loop
        playsInline
      />
      
      <div
        className={cn(
          'absolute inset-0 bg-black/30 flex items-center justify-center transition-opacity duration-300',
          isPlaying ? 'opacity-0' : 'opacity-100'
        )}
      >
        <Play className="w-16 h-16 text-white/70" />
      </div>

      <div
        className={cn(
          'absolute top-4 right-4 transition-opacity duration-300',
          showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'
        )}
      >
        <Button variant="ghost" size="icon" className="text-white hover:bg-white/20" onClick={toggleMute}>
          {isMuted ? <VolumeX /> : <Volume2 />}
        </Button>
      </div>

      <div className="absolute bottom-4 left-4 right-4">
        <div className="text-white mb-2">
            <h3 className="font-bold text-lg">{video.title}</h3>
            <p className="text-sm text-neutral-300">{video.views} views</p>
        </div>
        <Progress value={progress} className="h-1 bg-white/30" />
      </div>
    </div>
  );
}
