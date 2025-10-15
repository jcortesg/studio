'use client';

import Image from 'next/image';
import { PlayCircle } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Card, CardContent, CardFooter } from '@/components/ui/card';

type VideoCardProps = {
  title: string;
  description: string;
  thumbnailUrl: string;
  thumbnailDescription: string;
  thumbnailHint: string;
  youtubeId: string;
};

export function VideoCard({
  title,
  description,
  thumbnailUrl,
  thumbnailDescription,
  thumbnailHint,
  youtubeId
}: VideoCardProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Card className="overflow-hidden h-full flex flex-col group cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
          <div className="relative h-48 w-full">
            <Image
              src={thumbnailUrl}
              alt={thumbnailDescription}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              data-ai-hint={thumbnailHint}
            />
            <div className="absolute inset-0 bg-black/30 transition-all duration-300 group-hover:bg-accent/40" />
            <div className="absolute inset-0 flex items-center justify-center">
              <PlayCircle className="h-16 w-16 text-white/70 transition-all duration-300 group-hover:text-white group-hover:scale-110" />
            </div>
          </div>
          <CardContent className="p-4 flex-grow">
            <h3 className="font-headline text-xl font-bold">{title}</h3>
            <p className="text-sm text-muted-foreground mt-1">{description}</p>
          </CardContent>
        </Card>
      </DialogTrigger>
      <DialogContent className="max-w-3xl p-0 border-0">
        <div className="aspect-video">
          <iframe
            className="w-full h-full rounded-lg"
            src={`https://www.youtube.com/embed/${youtubeId}`}
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        </div>
      </DialogContent>
    </Dialog>
  );
}
