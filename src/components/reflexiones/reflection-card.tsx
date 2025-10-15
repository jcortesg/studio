'use client'

import { Bookmark, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

type ReflectionCardProps = {
  quote: string;
  author: string;
};

export function ReflectionCard({ quote, author }: ReflectionCardProps) {
    const { toast } = useToast()

    const handleShare = () => {
        navigator.clipboard.writeText(`"${quote}" - ${author}`);
        toast({
            title: "Copiado al portapapeles",
            description: "La reflexión ha sido copiada para que puedas compartirla.",
        })
    }
    
    const handleSave = () => {
        toast({
            title: "Guardado",
            description: "Esta reflexión ha sido guardada en tus favoritos (función simulada).",
        })
    }

  return (
    <Card className="h-[350px] flex flex-col justify-between p-6 shadow-lg transition-all duration-300 hover:shadow-xl hover:border-accent">
      <CardContent className="p-0 flex items-center justify-center text-center flex-grow">
        <div>
          <p className="text-2xl font-headline italic">
            &ldquo;{quote}&rdquo;
          </p>
          <p className="mt-4 text-right text-muted-foreground">- {author}</p>
        </div>
      </CardContent>
      <CardFooter className="p-0 justify-end gap-2">
        <Button variant="ghost" size="icon" onClick={handleSave} aria-label="Guardar reflexión">
          <Bookmark className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon" onClick={handleShare} aria-label="Compartir reflexión">
          <Share2 className="h-5 w-5" />
        </Button>
      </CardFooter>
    </Card>
  );
}
