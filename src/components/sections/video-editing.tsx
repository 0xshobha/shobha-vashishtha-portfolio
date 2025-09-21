'use client';

import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Section } from '@/components/ui/section';
import { SectionTitle, SectionSubtitle } from '@/components/ui/section-heading';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { PlayCircle } from 'lucide-react';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';

const videos = [
  { id: 'video-1', title: 'Corporate Promo', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'video-2', title: 'Short Film Scene', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'video-3', title: 'Motion Graphics Reel', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
];

export default function VideoEditingSection() {
  return (
    <Section id="video-editing" className="bg-secondary/50">
      <div className="text-center">
        <SectionTitle>Video Editing</SectionTitle>
        <SectionSubtitle>A collection of my video editing work, from corporate videos to creative short films.</SectionSubtitle>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {videos.map((video) => {
          const videoImage = PlaceHolderImages.find(p => p.id === video.id);
          return (
            <Dialog key={video.id}>
              <DialogTrigger asChild>
                <Card className="group overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                  <div className="relative">
                    {videoImage && (
                      <Image
                        src={videoImage.imageUrl}
                        alt={video.title}
                        width={600}
                        height={400}
                        className="object-cover w-full h-48"
                        data-ai-hint={videoImage.imageHint}
                      />
                    )}
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <PlayCircle className="h-16 w-16 text-white" />
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-lg">{video.title}</h3>
                  </CardContent>
                </Card>
              </DialogTrigger>
              <DialogContent className="max-w-3xl p-0 border-0">
                <div className="aspect-video">
                  <iframe
                    className="w-full h-full"
                    src={video.videoUrl}
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  ></iframe>
                </div>
              </DialogContent>
            </Dialog>
          );
        })}
      </div>
    </Section>
  );
}
