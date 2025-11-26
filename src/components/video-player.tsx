'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  FastForward,
  Rewind,
} from 'lucide-react';
import type { Video } from '@/lib/data';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type VideoPlayerProps = {
  video: Video | null;
  onClose: () => void; // Keep for potential future use, but not for dialog
  onVideoEnd?: () => void;
};

export function VideoPlayer({ video, onVideoEnd }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const playerContainerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const formatTime = (timeInSeconds: number) => {
    if (isNaN(timeInSeconds) || timeInSeconds <= 0) return '00:00';
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  const hideControls = useCallback(() => {
    if (isPlaying && !document.fullscreenElement) {
      setShowControls(false);
    }
  },[isPlaying]);

  const handleMouseMove = useCallback(() => {
    setShowControls(true);
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
    controlsTimeoutRef.current = setTimeout(hideControls, 3000);
  }, [hideControls]);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (videoElement) {
        // Reset state for new video
        videoElement.pause();
        setProgress(0);
        setDuration(0);

        // Load new video source
        videoElement.src = video?.videoSrc || '';
        videoElement.load();
        
        const playPromise = videoElement.play();
        if (playPromise !== undefined) {
            playPromise.then(() => {
                setIsPlaying(true);
                controlsTimeoutRef.current = setTimeout(hideControls, 3000);
            }).catch(() => {
                setIsPlaying(false);
                // Autoplay was prevented, show play button
                setShowControls(true);
            });
        }
    }
  }, [video, hideControls]);


  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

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
      setProgress(videoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const handleProgressChange = (value: number[]) => {
    if (videoRef.current) {
      videoRef.current.currentTime = value[0];
      setProgress(value[0]);
    }
  };
  
  const handleSeek = (amount: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime += amount;
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      const newMuted = !videoRef.current.muted;
      videoRef.current.muted = newMuted;
      setIsMuted(newMuted);
      if(!newMuted && videoRef.current.volume === 0) {
        videoRef.current.volume = 0.5;
        setVolume(0.5);
      }
    }
  };

  const handleVolumeChange = (value: number[]) => {
    if (videoRef.current) {
      const newVolume = value[0];
      videoRef.current.volume = newVolume;
      setVolume(newVolume);
      setIsMuted(newVolume === 0);
    }
  };
  
  const toggleFullscreen = useCallback(() => {
    const playerElement = playerContainerRef.current;
    if (!playerElement) return;

    if (!document.fullscreenElement) {
      playerElement.requestFullscreen().catch(err => {
        alert(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
      });
    } else {
      document.exitFullscreen();
    }
  }, []);

  if (!video) return null;

  return (
    <div 
      ref={playerContainerRef}
      className="relative w-full aspect-video bg-black rounded-lg overflow-hidden" 
      onMouseMove={handleMouseMove} 
      onMouseLeave={hideControls}
    >
        <video
          ref={videoRef}
          className="w-full h-full object-contain"
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onClick={togglePlayPause}
          onEnded={() => {
            setIsPlaying(false);
            onVideoEnd?.();
          }}
        />
        <div
            className={cn(
            'absolute inset-0 bg-black/30 flex items-center justify-center transition-opacity duration-300',
            isPlaying || !showControls ? 'opacity-0 pointer-events-none' : 'opacity-100'
            )}
        >
            <Button variant="ghost" size="icon" className="text-white w-20 h-20 hover:bg-white/10" onClick={togglePlayPause}>
                <Play className="w-16 h-16" />
            </Button>
        </div>
        <div
            className={cn(
            'absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent transition-opacity duration-300',
            showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'
            )}
        >
            <div className="flex items-center gap-4 text-white">
            <span className="text-sm font-mono">{formatTime(progress)}</span>
            <Slider
                value={[progress]}
                max={duration || 1}
                step={1}
                onValueChange={handleProgressChange}
                className="w-full"
            />
            <span className="text-sm font-mono">{formatTime(duration)}</span>
            </div>
            <div className="flex items-center justify-between mt-2">
            <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/10" onClick={() => handleSeek(-10)}>
                <Rewind />
                </Button>
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/10" onClick={togglePlayPause}>
                {isPlaying ? <Pause /> : <Play />}
                </Button>
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/10" onClick={() => handleSeek(10)}>
                <FastForward />
                </Button>
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/10" onClick={toggleMute}>
                {isMuted || volume === 0 ? <VolumeX /> : <Volume2 />}
                </Button>
                <Slider
                value={[isMuted ? 0 : volume]}
                max={1}
                step={0.1}
                onValueChange={handleVolumeChange}
                className="w-24"
                />
            </div>
            <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/10" onClick={toggleFullscreen}>
                    {isFullscreen ? <Minimize /> : <Maximize />}
                </Button>
            </div>
            </div>
        </div>
    </div>
  );
}
