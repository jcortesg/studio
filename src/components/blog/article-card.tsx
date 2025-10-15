import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '../ui/badge';

type ArticleCardProps = {
  title: string;
  summary: string;
  verse: string;
  imageUrl: string;
  imageDescription: string;
  imageHint: string;
};

export function ArticleCard({
  title,
  summary,
  verse,
  imageUrl,
  imageDescription,
  imageHint,
}: ArticleCardProps) {
  return (
    <Card className="overflow-hidden h-full flex flex-col group transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
      <div className="relative h-48 w-full">
        <Image
          src={imageUrl}
          alt={imageDescription}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          data-ai-hint={imageHint}
        />
      </div>
      <CardHeader>
        <Badge variant="secondary" className="mb-2 w-fit bg-accent/20 text-accent-foreground">{verse}</Badge>
        <CardTitle className="font-headline text-2xl">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-muted-foreground">{summary}</p>
      </CardContent>
    </Card>
  );
}
