// src/components/NProgressProvider.tsx
'use client';
import { AppProgressBar as ProgressBar } from 'next-nprogress-bar';

export function NProgressProvider({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ProgressBar
        height="4px"
        color="hsl(var(--primary))"
        options={{ showSpinner: false }}
        shallowRouting
      />
      {children}
    </>
  );
}
