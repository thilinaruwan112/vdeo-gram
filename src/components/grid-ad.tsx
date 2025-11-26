import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from './ui/button';

export function GridAd() {
  const adImage = PlaceHolderImages.find((img) => img.id === 'gridAd');

  if (!adImage) return null;

  return (
    <Card className="group overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-xl hover:shadow-primary/20 hover:-translate-y-1 h-full flex flex-col">
       <div className="relative aspect-video">
        <Image
          src={adImage.imageUrl}
          alt={adImage.description}
          fill
          className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
          data-ai-hint={adImage.imageHint}
        />
        <div className="absolute inset-0 bg-black/50" />
        <Badge
          variant="secondary"
          className="absolute top-2 left-2 text-xs"
        >
          Ad
        </Badge>
      </div>
      <CardContent className="p-4 space-y-2 flex-grow flex flex-col">
        <h3 className="font-bold font-headline text-base leading-tight text-foreground flex-grow">
          Level Up Your Skills
        </h3>
        <p className="text-xs text-muted-foreground line-clamp-2">
            Join thousands of creators and learn new skills with our online courses.
        </p>
        <Button size="sm" className="w-full mt-2">Learn More</Button>
      </CardContent>
    </Card>
  );
}
