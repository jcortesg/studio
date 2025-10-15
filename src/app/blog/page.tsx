'use client';

import { useState } from 'react';
import { ArticleCard } from '@/components/blog/article-card';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const categories = ['Todo', 'Fe', 'Propósito', 'Gratitud', 'Transformación'];

const allPosts = [
  {
    id: 1,
    title: 'Fortaleciendo la Fe en Tiempos de Incertidumbre',
    summary: 'Descubre cómo mantener una fe inquebrantable incluso cuando el futuro parece incierto.',
    category: 'Fe',
    verse: 'Hebreos 11:1',
    imageUrlId: 'blog-post-1',
  },
  {
    id: 2,
    title: 'Encontrando tu Propósito Divino',
    summary: 'Una guía para alinear tus pasiones con el plan que Dios tiene para ti.',
    category: 'Propósito',
    verse: 'Jeremías 29:11',
    imageUrlId: 'blog-post-2',
  },
  {
    id: 3,
    title: 'El Poder de la Gratitud Diaria',
    summary: 'Aprende a cultivar un corazón agradecido y a ver las bendiciones en cada día.',
    category: 'Gratitud',
    verse: '1 Tesalonicenses 5:18',
    imageUrlId: 'blog-post-3',
  },
  {
    id: 4,
    title: 'La Transformación a través del Perdón',
    summary: 'Explora cómo el acto de perdonar puede liberar tu espíritu y renovar tu vida.',
    category: 'Transformación',
    verse: '2 Corintios 5:17',
    imageUrlId: 'blog-post-4',
  },
  {
    id: 5,
    title: 'La Oración como Ancla del Alma',
    summary: 'Técnicas y reflexiones para una vida de oración más profunda y significativa.',
    category: 'Fe',
    verse: 'Filipenses 4:6-7',
    imageUrlId: 'blog-post-5',
  },
  {
    id: 6,
    title: 'Viviendo una Vida con Intención y Propósito',
    summary: 'Pasos prácticos para vivir cada día con un sentido claro de tu misión en la vida.',
    category: 'Propósito',
    verse: 'Efesios 2:10',
    imageUrlId: 'blog-post-6',
  },
];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('Todo');

  const filteredPosts =
    activeCategory === 'Todo'
      ? allPosts
      : allPosts.filter((post) => post.category === activeCategory);

  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold">
          Enseñanzas para el Alma
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Explora artículos diseñados para inspirar, guiar y fortalecer tu
          camino espiritual.
        </p>
      </div>

      <div className="flex justify-center flex-wrap gap-2 mb-12">
        {categories.map((category) => (
          <Button
            key={category}
            variant={activeCategory === category ? 'default' : 'outline'}
            onClick={() => setActiveCategory(category)}
            className="transition-all duration-300"
          >
            {category}
          </Button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPosts.map((post) => {
          const image = PlaceHolderImages.find(img => img.id === post.imageUrlId);
          return (
            <ArticleCard
              key={post.id}
              title={post.title}
              summary={post.summary}
              verse={post.verse}
              imageUrl={image?.imageUrl || ''}
              imageDescription={image?.description || 'Article image'}
              imageHint={image?.imageHint || ''}
            />
          );
        })}
      </div>
    </div>
  );
}
