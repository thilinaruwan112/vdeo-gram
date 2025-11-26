import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export function BannerAd() {
  const adImage = PlaceHolderImages.find((img) => img.id === 'bannerAd');

  if (!adImage) return null;

  return (
    <Card className="relative w-full h-40 md:h-52 overflow-hidden my-8 border-accent/50 shadow-lg shadow-accent/10">
      <Image
        src={adImage.imageUrl}
        alt={adImage.description}
        fill
        className="object-cover"
        data-ai-hint={adImage.imageHint}
      />
      <div className="absolute inset-0 bg-black/50" />
      <div className="absolute top-4 left-4">
        <Badge variant="secondary" className="text-xs">Advertisement</Badge>
      </div>
      <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
        <h3 className="text-2xl md:text-4xl font-bold text-white tracking-tight">Your Next Big Discovery Awaits</h3>
        <p className="mt-2 text-sm md:text-base text-neutral-300 max-w-lg">
          Explore exclusive content and premium features. Upgrade your experience today!
        </p>
      </div>
    </Card>
  );
}
