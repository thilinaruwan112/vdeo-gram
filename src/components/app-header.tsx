
'use client';

import { SidebarTrigger } from '@/components/ui/sidebar';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { cn } from '@/lib/utils';

export function AppHeader() {
  return (
    <header className="p-4 sm:p-6 lg:p-8 flex items-center gap-4">
        <SidebarTrigger className="flex" />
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
