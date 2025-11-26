
'use client';

import Link from 'next/link';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { Logo } from '@/components/icons';

type AppHeaderProps = {
  showSidebarTrigger?: boolean;
}

export function AppHeader({ showSidebarTrigger = true }: AppHeaderProps) {
  return (
    <header className="relative z-10 px-4 sm:px-6 lg:px-8 flex items-center gap-4 bg-background border-b h-[60px]">
        {showSidebarTrigger && <SidebarTrigger className="flex" />}
        <Link href="/" className="flex items-center gap-2">
            <Logo className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold font-headline tracking-tight">
              VideoLibrary
            </span>
        </Link>
        <div className="flex-1" />
        <div className="relative w-full max-w-sm">
          <Input
            type="search"
            placeholder="Search videos..."
            className="pl-10"
          />
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
        </div>
    </header>
  );
}
