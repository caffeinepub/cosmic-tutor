import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ChevronLeft, ChevronRight, RotateCw } from 'lucide-react';
import { flashcards } from '../../content/activities';

interface TopicFlashcardsProps {
  topic: string;
}

export default function TopicFlashcards({ topic }: TopicFlashcardsProps) {
  const cards = flashcards[topic as keyof typeof flashcards] || [];
  const [currentCard, setCurrentCard] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  if (cards.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-muted-foreground">No flashcards available for this topic yet.</p>
        </CardContent>
      </Card>
    );
  }

  const handlePrevious = () => {
    setCurrentCard((prev) => (prev > 0 ? prev - 1 : cards.length - 1));
    setIsFlipped(false);
  };

  const handleNext = () => {
    setCurrentCard((prev) => (prev < cards.length - 1 ? prev + 1 : 0));
    setIsFlipped(false);
  };

  const card = cards[currentCard];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Badge variant="outline">
          Card {currentCard + 1} of {cards.length}
        </Badge>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsFlipped(!isFlipped)}
          className="gap-2"
        >
          <RotateCw className="h-4 w-4" />
          Flip Card
        </Button>
      </div>

      <Card 
        className="cursor-pointer transition-all hover:shadow-lg"
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <CardContent className="flex min-h-[300px] items-center justify-center p-8">
          <div className="text-center">
            {!isFlipped ? (
              <>
                <p className="mb-2 text-sm font-medium text-muted-foreground">Term</p>
                <h3 className="text-3xl font-bold">{card.term}</h3>
                <p className="mt-4 text-sm text-muted-foreground">Click to reveal definition</p>
              </>
            ) : (
              <>
                <p className="mb-2 text-sm font-medium text-muted-foreground">Definition</p>
                <p className="text-xl leading-relaxed">{card.definition}</p>
              </>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-3">
        <Button
          variant="outline"
          onClick={handlePrevious}
          className="flex-1 gap-2"
        >
          <ChevronLeft className="h-4 w-4" />
          Previous
        </Button>
        <Button
          variant="outline"
          onClick={handleNext}
          className="flex-1 gap-2"
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
