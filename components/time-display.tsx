'use client';

import { useState, useEffect } from 'react';
import { getApproximateTime } from '@/lib/time-utils';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

export function TimeDisplay() {
  const [time, setTime] = useState<string>('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTime(getApproximateTime());

    // Update time every 30 seconds
    const interval = setInterval(() => {
      setTime(getApproximateTime());
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  if (!mounted) {
    return null; // Avoid hydration mismatch
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      <div className="flex-1 flex items-center justify-center">
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-medium text-center">
          {time}
        </h1>
      </div>

      <div className="pb-8">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" size="lg">
              about
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-2xl mb-4">About</DialogTitle>
              <DialogDescription asChild>
                <div className="text-base space-y-4">
                  <div>
                    <strong>not on time</strong> is a deliberate rejection of precision culture.
                    In a world obsessed with exact timestamps and second-by-second tracking,
                    this app embraces approximation.
                  </div>
                  <div>
                    Time doesn't need to be measured in minutes and seconds to be useful.
                    Sometimes "a bit past 3" is all the information you need.
                    This app respects your attention and doesn't demand precision when approximation will do.
                  </div>
                  <div>
                    Inspired by natural language and human perception, it tells you the time
                    the way you might casually tell a friend - with phrases that feel right,
                    not with digits that demand exactness.
                  </div>
                  <div className="pt-4 space-y-2">
                    <div>
                      <a
                        href="https://monodial.vercel.app"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-foreground/80"
                      >
                        monodial.vercel.app
                      </a>
                    </div>
                    <div>
                      <a
                        href="https://github.com/abishekvenkat/not-on-time"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-foreground/80"
                      >
                        github
                      </a>
                    </div>
                  </div>
                </div>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
