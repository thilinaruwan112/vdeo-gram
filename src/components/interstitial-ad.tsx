'use client';

import { useState, useEffect } from 'react';
import {
  AlertDialog,
  AlertDialogContent,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

type InterstitialAdProps = {
  isOpen: boolean;
  onFinished: () => void;
  duration?: number;
  skipAfter?: number;
};

export function InterstitialAd({
  isOpen,
  onFinished,
  duration = 5,
  skipAfter = 2,
}: InterstitialAdProps) {
  const [countdown, setCountdown] = useState(duration);
  const [showSkip, setShowSkip] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setCountdown(duration);
      setShowSkip(false);
      return;
    }

    if (countdown <= 0) {
      onFinished();
      return;
    }

    const timer = setTimeout(() => {
      setCountdown(countdown - 1);
      if (duration - (countdown - 1) >= skipAfter) {
        setShowSkip(true);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [isOpen, countdown, onFinished, duration, skipAfter]);

  const progress = ((duration - countdown) / duration) * 100;

  return (
    <AlertDialog open={isOpen}>
      <AlertDialogContent className="p-0 border-0 bg-card max-w-2xl w-full aspect-video flex flex-col items-center justify-center shadow-2xl shadow-accent/20">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-accent/30 to-background opacity-50" />
        <div className="relative z-10 text-center p-8">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Advertisement</p>
            <h2 className="text-3xl font-bold mt-2 font-headline text-foreground">
                Your content will begin shortly
            </h2>

            <div className="mt-6 w-48 mx-auto">
                <p className="text-muted-foreground text-sm mb-2">
                    Video starting in {countdown}s
                </p>
                <Progress value={progress} className="h-1 bg-accent" />
            </div>

            <div className="mt-8 h-10">
                {showSkip && (
                    <Button variant="ghost" onClick={onFinished}>
                        Skip Ad
                    </Button>
                )}
            </div>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
