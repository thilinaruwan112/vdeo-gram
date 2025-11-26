import { PlaceHolderImages, type ImagePlaceholder } from './placeholder-images';

export type Video = {
  id: string;
  title: string;
  slug: string;
  duration: string;
  views: string;
  thumbnail: ImagePlaceholder;
  videoSrc: string;
  type: 'video' | 'short';
};

const createSlug = (title: string) => {
    return title
        .toLowerCase()
        .replace(/ /g, '-')
        .replace(/[^\w-]+/g, '');
};

const videoData: Omit<Video, 'slug' | 'thumbnail'>[] = [
  { id: '1', title: 'Cybernetic Dreams: A Journey Through Neo-Tokyo', duration: '12:34', views: '1.2M', videoSrc: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', type: 'video' },
  { id: '2', title: 'Forest Whispers: The Ancient Woods', duration: '08:15', views: '890K', videoSrc: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4', type: 'video' },
  { id: '3', title: 'Ocean\'s Fury: Riding the Giant Waves', duration: '22:01', views: '3.4M', videoSrc: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4', type: 'video' },
  { id: '4', title: 'Summit: Conquering the Alpine Peaks', duration: '15:56', views: '987K', videoSrc: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4', type: 'video' },
  { id: '5', title: 'Stargazer\'s Guide to the Cosmos', duration: '45:10', views: '5.1M', videoSrc: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4', type: 'video' },
  { id: '6', title: 'Architectural Marvels of the 21st Century', duration: '18:20', views: '2.3M', videoSrc: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4', type: 'video' },
  { id: '7', title: 'Sahara: The Golden Sea of Sand', duration: '09:42', views: '750K', videoSrc: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4', type: 'video' },
  { id: '8', title: 'Future Drive: The Evolution of Electric Cars', duration: '13:05', views: '1.8M', videoSrc: 'https://storage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4', type: 'video' },
  { id: 's1', title: 'Quantum Entanglement Explained in 60 Seconds', duration: '00:59', views: '4.5M', videoSrc: 'https://storage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4', type: 'short' },
  { id: 's2', title: 'The Perfect Coffee Pour', duration: '00:30', views: '2.1M', videoSrc: 'https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4', type: 'short' },
  { id: 's3', title: 'Urban Parkour Freerunning', duration: '01:12', views: '6.8M', videoSrc: 'https://storage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4', type: 'short' },
  { id: 's4', title: 'Mesmerizing Marble Machine', duration: '00:45', views: '10.2M', videoSrc: 'https://storage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4', type: 'short' },
];

export const videos: Video[] = videoData.map((video, index) => {
    const thumbId = video.type === 'short' ? `shortThumb${video.id.replace('s','')}` : `videoThumb${video.id}`;
    
    return {
        ...video,
        slug: createSlug(video.title),
        thumbnail: PlaceHolderImages.find(img => img.id === thumbId) || {
            id: thumbId,
            description: `Thumbnail for ${video.type} ${video.id}`,
            imageUrl: `https://picsum.photos/seed/${video.id}/${video.type === 'short' ? 400 : 600}/${video.type === 'short' ? 600 : 400}`,
            imageHint: 'abstract'
        },
    }
});

export const getVideoBySlug = (slug: string) => {
    return videos.find(video => video.slug === slug);
}
