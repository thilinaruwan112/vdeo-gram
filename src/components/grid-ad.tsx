
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export function GridAd() {
  const adImage = PlaceHolderImages.find((img) => img.id === 'gridAd');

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
      <div className="absolute inset-0 bg-black/60" />
      <div className="absolute top-4 left-4">
        <Badge variant="secondary" className="text-xs">Advertisement</Badge>
      </div>
      <div className="absolute inset-0 flex items-center justify-between p-8">
        <div className="text-white max-w-md">
            <h3 className="text-2xl md:text-3xl font-bold tracking-tight">Level Up Your Skills</h3>
            <p className="mt-2 text-sm md:text-base text-neutral-300">
                Join thousands of creators and learn new skills with our online courses.
            </p>
        </div>
        <Button size="lg" variant="primary" className="bg-primary hover:bg-primary/90 text-primary-foreground shrink-0">
            Learn More
        </Button>
      </div>
    </Card>
  );
}
