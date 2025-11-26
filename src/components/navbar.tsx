'use client';

import Link from 'next/link';
import { Logo } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

export function Navbar() {
  return (
    <header className="p-4 sm:p-6 lg:p-8">
      <div className="flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-4">
          <Logo className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold font-headline tracking-tight">
            VideoLibrary
          </h1>
        </Link>
        <div className="relative w-full max-w-sm">
          <Input
            type="search"
            placeholder="Search videos..."
            className="pl-10"
          />
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
        </div>
      </div>
    </header>
  );
}
