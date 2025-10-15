import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, BookOpen } from 'lucide-react';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'home-hero-video');
  const devotionalImage = PlaceHolderImages.find((img) => img.id === 'devotional-book');

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[80vh] w-full flex items-center justify-center text-center text-white">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 p-4 animate-in fade-in slide-in-from-bottom-10 duration-1000 ease-out">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold">
            Cuando Dios entra en tu vida,
            <br />
            todo cambia.
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">
            Descubre el poder de la fe en la transformación.
          </p>
          <Button asChild className="mt-8" size="lg">
            <Link href="/blog">Explorar Enseñanzas</Link>
          </Button>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-foreground">
            Un Nuevo Comienzo
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            “Dios todo lo hace nuevo” es un espacio digital que busca transmitir
            paz, transformación y propósito a través de enseñanzas, reflexiones
            y contenido audiovisual.
          </p>
        </div>
      </section>

      {/* Devotional Section */}
      <section className="py-16 md:py-24 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="relative w-full h-96 md:h-[500px] rounded-lg overflow-hidden shadow-2xl group">
              {devotionalImage && (
                 <Image
                    src={devotionalImage.imageUrl}
                    alt={devotionalImage.description}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    data-ai-hint={devotionalImage.imageHint}
                  />
              )}
               <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
            <div className="text-center md:text-left">
              <h3 className="font-headline text-3xl md:text-4xl font-bold text-foreground">
                Devocional "Tiempo Divino"
              </h3>
              <p className="mt-4 text-lg text-muted-foreground">
                Descubre la mujer que Dios diseñó en ti. Un viaje de 31 días para conectar con tu propósito, fortalecer tu fe y florecer en la gracia divina.
              </p>
              <p className="mt-4 text-md text-muted-foreground italic">
                Por Karen Ortiz
              </p>
              <Button asChild className="mt-8" size="lg">
                <a href="#" target="_blank" rel="noopener noreferrer">
                  <BookOpen className="mr-2" />
                  Adquirir ahora
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>


      {/* Featured Content Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <Link href="/blog">
              <Card className="h-full transform hover:-translate-y-2 transition-transform duration-300 ease-in-out shadow-lg hover:shadow-xl">
                <CardContent className="p-8">
                  <h3 className="font-headline text-2xl font-bold">Blog</h3>
                  <p className="mt-2 text-muted-foreground">
                    Enseñanzas para fortalecer tu fe y encontrar tu propósito.
                  </p>
                  <div className="mt-4 font-semibold text-accent flex items-center justify-center">
                    Leer más <ArrowRight className="ml-2 h-4 w-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>
            <Link href="/videos">
              <Card className="h-full transform hover:-translate-y-2 transition-transform duration-300 ease-in-out shadow-lg hover:shadow-xl">
                <CardContent className="p-8">
                  <h3 className="font-headline text-2xl font-bold">Videos</h3>
                  <p className="mt-2 text-muted-foreground">
                    Contenido audiovisual para inspirar y guiar tu camino.
                  </p>
                   <div className="mt-4 font-semibold text-accent flex items-center justify-center">
                    Ver ahora <ArrowRight className="ml-2 h-4 w-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>
            <Link href="/reflexiones">
              <Card className="h-full transform hover:-translate-y-2 transition-transform duration-300 ease-in-out shadow-lg hover:shadow-xl">
                <CardContent className="p-8">
                  <h3 className="font-headline text-2xl font-bold">
                    Reflexiones
                  </h3>
                  <p className="mt-2 text-muted-foreground">
                    Tarjetas interactivas con frases para meditar y compartir.
                  </p>
                   <div className="mt-4 font-semibold text-accent flex items-center justify-center">
                    Reflexionar <ArrowRight className="ml-2 h-4 w-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>
      
      {/* Closing Quote Section */}
      <section className="py-16 md:py-24 bg-secondary/10">
        <div className="container mx-auto px-4 text-center">
          <blockquote className="max-w-3xl mx-auto">
            <h2 className="font-headline text-3xl md:text-4xl text-foreground">
              &ldquo;Eres una obra maestra, creada con un propósito divino. Camina en tu luz y florece en tu propia gracia.&rdquo;
            </h2>
            <footer className="mt-6 text-md text-muted-foreground">
              Con amor, para ti.
            </footer>
          </blockquote>
        </div>
      </section>

    </div>
  );
}
