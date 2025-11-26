import { PlaceHolderImages, type ImagePlaceholder } from './placeholder-images';

export type Video = {
  id: string;
  title: string;
  slug: string;
  duration: string;
  views: string;
  thumbnail: ImagePlaceholder;
  videoSrc: string;
};

const createSlug = (title: string) => {
    return title
        .toLowerCase()
        .replace(/ /g, '-')
        .replace(/[^\w-]+/g, '');
};

const videoData = [
  { id: '1', title: 'Cybernetic Dreams: A Journey Through Neo-Tokyo', duration: '12:34', views: '1.2M', videoSrc: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4' },
  { id: '2', title: 'Forest Whispers: The Ancient Woods', duration: '08:15', views: '890K', videoSrc: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4' },
  { id: '3', title: 'Ocean\'s Fury: Riding the Giant Waves', duration: '22:01', views: '3.4M', videoSrc: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4' },
  { id: '4', title: 'Summit: Conquering the Alpine Peaks', duration: '15:56', views: '987K', videoSrc: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4' },
  { id: '5', title: 'Stargazer\'s Guide to the Cosmos', duration: '45:10', views: '5.1M', videoSrc: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4' },
  { id: '6', title: 'Architectural Marvels of the 21st Century', duration: '18:20', views: '2.3M', videoSrc: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4' },
  { id: '7', title: 'Sahara: The Golden Sea of Sand', duration: '09:42', views: '750K', videoSrc: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4' },
  { id: '8', title: 'Future Drive: The Evolution of Electric Cars', duration: '13:05', views: '1.8M', videoSrc: 'https://storage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4' },
];

export const videos: Video[] = videoData.map((video, index) => ({
  ...video,
  slug: createSlug(video.title),
  thumbnail: PlaceHolderImages.find(img => img.id === `videoThumb${index + 1}`) || {
    id: `videoThumb${index + 1}`,
    description: `Thumbnail for video ${index + 1}`,
    imageUrl: `https://picsum.photos/seed/v${index + 1}/600/400`,
    imageHint: 'abstract'
  },
}));

export const getVideoBySlug = (slug: string) => {
    return videos.find(video => video.slug === slug);
}
