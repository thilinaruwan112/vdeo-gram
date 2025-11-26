
import { PlaceHolderImages, type ImagePlaceholder } from './placeholder-images';

export type ContentItem = {
  id: string;
  title: string;
  slug: string;
  views: string;
  thumbnail: ImagePlaceholder;
} & ({
  type: 'video';
  duration: string;
  videoSrc: string;
  content?: undefined;
} | {
  type: 'story';
  duration?: undefined;
  videoSrc?: undefined;
  content: string;
});


const createSlug = (title: string) => {
    return title
        .toLowerCase()
        .replace(/ /g, '-')
        .replace(/[^\w-]+/g, '');
};

const contentData: Omit<ContentItem, 'slug' | 'thumbnail'>[] = [
  { id: '1', title: 'Cybernetic Dreams: A Journey Through Neo-Tokyo', duration: '12:34', views: '1.2M', videoSrc: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', type: 'video' },
  { id: '2', title: 'Forest Whispers: The Ancient Woods', duration: '08:15', views: '890K', videoSrc: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4', type: 'video' },
  { id: '3', title: 'Ocean\'s Fury: Riding the Giant Waves', duration: '22:01', views: '3.4M', videoSrc: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4', type: 'video' },
  { id: '4', title: 'Summit: Conquering the Alpine Peaks', duration: '15:56', views: '987K', videoSrc: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4', type: 'video' },
  { id: '5', title: 'Stargazer\'s Guide to the Cosmos', duration: '45:10', views: '5.1M', videoSrc: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4', type: 'video' },
  { id: '6', title: 'Architectural Marvels of the 21st Century', duration: '18:20', views: '2.3M', videoSrc: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4', type: 'video' },
  { id: '7', title: 'Sahara: The Golden Sea of Sand', duration: '09:42', views: '750K', videoSrc: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4', type: 'video' },
  { id: '8', title: 'Future Drive: The Evolution of Electric Cars', duration: '13:05', views: '1.8M', videoSrc: 'https://storage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4', type: 'video' },
  { id: 's1', title: 'Quantum Entanglement Explained', views: '4.5M', type: 'story', content: 'Quantum entanglement is a physical phenomenon that occurs when a pair or group of particles is generated, interacts, or shares spatial proximity in such a way that the quantum state of each particle of the pair or group cannot be described independently of the state of the others, including when the particles are separated by a large distance. The topic of quantum entanglement is at the heart of the disparity between classical and quantum physics: entanglement is a primary feature of quantum mechanics not present in classical mechanics.' },
  { id: 's2', title: 'The Perfect Coffee Pour', views: '2.1M', type: 'story', content: 'The art of the perfect coffee pour is a skill that baristas spend years honing. It begins with the right grind, the temperature of the water, and the slow, steady spiral motion of the pour itself. This process, known as the "bloom," allows carbon dioxide to escape from the freshly ground beans, leading to a more even extraction and a richer, more nuanced flavor in the final cup. Every detail matters, from the height of the kettle to the speed of the pour.' },
  { id: 's3', title: 'The Rise of Urban Parkour', views: '6.8M', type: 'story', content: 'Urban parkour, or freerunning, has transformed from a niche subculture into a global phenomenon. It is the art of moving through complex environments, negotiating obstacles by running, jumping, and climbing. More than just a physical discipline, parkour is a mindset that encourages practitioners to see challenges not as barriers, but as opportunities for creative movement. It redefines the urban landscape as a playground for human potential.' },
  { id: 's4', title: 'Inside the World of Mesmerizing Marble Machines', views: '10.2M', type: 'story', content: 'Marble machines are intricate kinetic sculptures designed to send a rolling ball on a journey through a series of complex pathways. These contraptions, often built from wood or metal, are a testament to mechanical creativity and precision engineering. Watching a marble navigate the twists, turns, lifts, and drops is a mesmerizing experience, blending the predictability of physics with the artistry of a master craftsman.' },
];

export const videos: ContentItem[] = contentData.map((item) => {
    const thumbId = item.type === 'story' ? `shortThumb${item.id.replace('s','')}` : `videoThumb${item.id}`;
    
    return {
        ...item,
        slug: createSlug(item.title),
        thumbnail: PlaceHolderImages.find(img => img.id === thumbId) || {
            id: thumbId,
            description: `Thumbnail for ${item.type} ${item.id}`,
            imageUrl: `https://picsum.photos/seed/${item.id}/${item.type === 'story' ? 400 : 600}/${item.type === 'story' ? 600 : 400}`,
            imageHint: 'abstract'
        },
    }
});

export const getVideoBySlug = (slug: string): ContentItem | undefined => {
    return videos.find(video => video.slug === slug);
}
