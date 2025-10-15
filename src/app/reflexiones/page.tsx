import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { ReflectionCard } from '@/components/reflexiones/reflection-card';

const reflections = [
  {
    id: 1,
    quote: 'La fe no hace las cosas fáciles, las hace posibles.',
    author: 'Lucas 1:37',
  },
  {
    id: 2,
    quote: 'Deja que tu gratitud sea más grande que tu preocupación.',
    author: 'Filipenses 4:6',
  },
  {
    id: 3,
    quote: 'El propósito de la vida es una vida con propósito.',
    author: 'Anónimo',
  },
  {
    id: 4,
    quote: 'Cada día es una nueva oportunidad para cambiar tu vida.',
    author: 'Inspirado en Lamentaciones 3:22-23',
  },
  {
    id: 5,
    quote: 'La paz no es la ausencia de problemas, sino la presencia de Dios.',
    author: 'Anónimo',
  },
];

export default function ReflexionesPage() {
  return (
    <div className="w-full py-16 md:py-24">
       <div className="container mx-auto px-4 text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold">
          Reflexiones Guiadas
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Desliza para descubrir frases y pensamientos para meditar, guardar y compartir.
        </p>
      </div>
      <Carousel
        opts={{
          align: 'start',
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          {reflections.map((reflection) => (
            <CarouselItem key={reflection.id} className="md:basis-1/2 lg:basis-1/3">
              <div className="p-1">
                <ReflectionCard quote={reflection.quote} author={reflection.author} />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="ml-16" />
        <CarouselNext className="mr-16"/>
      </Carousel>
    </div>
  );
}
