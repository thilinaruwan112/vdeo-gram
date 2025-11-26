
'use client';
import type { Metadata } from 'next';
import { usePathname } from 'next/navigation';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/app-sidebar';
import { AppHeader } from '@/components/app-header';
import { NProgressProvider } from '@/components/nprogress-provider';
import { useIsMobile } from '@/hooks/use-mobile';
import './nprogress.css';

const metadata: Metadata = {
  title: 'VideoLibrary',
  description: 'An immersive video browsing experience.',
};

function AppBody({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isMobile = useIsMobile();
  const isImmersivePage = pathname.startsWith('/video/') || pathname.startsWith('/story/');
  
  const showHeader = !isImmersivePage || !isMobile;
  const showSidebar = !isImmersivePage;


  return (
    <div className="flex flex-col h-screen">
      {showHeader && <AppHeader />}
      <div className="flex flex-1 overflow-hidden">
        {showSidebar && <AppSidebar />}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#222222" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <NProgressProvider>
          <SidebarProvider>
            <AppBody>{children}</AppBody>
          </SidebarProvider>
        </NProgressProvider>
        <Toaster />
      </body>
    </html>
  );
}
