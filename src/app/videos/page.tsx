import { VideoCard } from '@/components/videos/video-card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const videos = [
  {
    id: 1,
    title: 'El Poder de la Oración',
    description: 'Un corto sobre cómo la oración puede transformar tu día a día.',
    thumbnailId: 'video-thumb-1',
    youtubeId: 'dQw4w9WgXcQ' // Example video ID
  },
  {
    id: 2,
    title: 'Comunidad y Hermandad',
    description: 'Descubre la importancia de caminar junto a otros en la fe.',
    thumbnailId: 'video-thumb-2',
    youtubeId: 'dQw4w9WgXcQ'
  },
  {
    id: 3,
    title: 'La Creación: Obra Maestra de Dios',
    description: 'Un viaje visual a través de la majestuosidad de la naturaleza.',
    thumbnailId: 'video-thumb-3',
    youtubeId: 'dQw4w9WgXcQ'
  },
];

export default function VideosPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold">
          Videos Inspiradores
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Contenido audiovisual seleccionado para nutrir tu espíritu y fortalecer tu fe.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {videos.map((video) => {
          const thumbnail = PlaceHolderImages.find(img => img.id === video.thumbnailId);
          return (
            <VideoCard
              key={video.id}
              title={video.title}
              description={video.description}
              thumbnailUrl={thumbnail?.imageUrl || ''}
              thumbnailDescription={thumbnail?.description || 'Video thumbnail'}
              thumbnailHint={thumbnail?.imageHint || ''}
              youtubeId={video.youtubeId}
            />
          );
        })}
      </div>
    </div>
  );
}
