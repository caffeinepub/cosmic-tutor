import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Brain, Layers } from 'lucide-react';
import TopicQuiz from '../quiz/TopicQuiz';
import TopicFlashcards from '../flashcards/TopicFlashcards';

interface LearnSectionProps {
  topic: string;
  content: {
    title: string;
    intro: string;
    sections: Array<{
      title: string;
      content?: string;
      subsections?: Array<{
        title: string;
        items: string[];
      }>;
      callout?: string;
    }>;
  };
}

type ViewMode = 'learn' | 'quiz' | 'flashcards';

export default function LearnSection({ topic, content }: LearnSectionProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('learn');

  if (viewMode === 'quiz') {
    return (
      <div>
        <Button 
          variant="ghost" 
          onClick={() => setViewMode('learn')}
          className="mb-4"
        >
          ← Back to Learning
        </Button>
        <TopicQuiz topic={topic} onComplete={() => setViewMode('learn')} />
      </div>
    );
  }

  if (viewMode === 'flashcards') {
    return (
      <div>
        <Button 
          variant="ghost" 
          onClick={() => setViewMode('learn')}
          className="mb-4"
        >
          ← Back to Learning
        </Button>
        <TopicFlashcards topic={topic} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Activity Bar */}
      <Card>
        <CardContent className="flex flex-wrap gap-3 p-4">
          <Button 
            variant="outline" 
            className="gap-2"
            onClick={() => setViewMode('learn')}
          >
            <BookOpen className="h-4 w-4" />
            Learn
          </Button>
          <Button 
            variant="outline" 
            className="gap-2"
            onClick={() => setViewMode('quiz')}
          >
            <Brain className="h-4 w-4" />
            Take Quiz
          </Button>
          <Button 
            variant="outline" 
            className="gap-2"
            onClick={() => setViewMode('flashcards')}
          >
            <Layers className="h-4 w-4" />
            Flashcards
          </Button>
        </CardContent>
      </Card>

      {/* Content */}
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">{content.title}</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm max-w-none dark:prose-invert">
          <p className="text-lg leading-relaxed text-muted-foreground">{content.intro}</p>

          {content.sections.map((section, idx) => (
            <div key={idx} className="mt-8">
              <h3 className="mb-4 text-2xl font-semibold">{section.title}</h3>
              {section.content && (
                <p className="mb-4 text-muted-foreground">{section.content}</p>
              )}

              {section.subsections?.map((subsection, subIdx) => (
                <div key={subIdx} className="mb-6">
                  <h4 className="mb-3 text-xl font-medium">{subsection.title}</h4>
                  <ul className="space-y-2">
                    {subsection.items.map((item, itemIdx) => {
                      const [term, ...descParts] = item.split(':');
                      const description = descParts.join(':');
                      
                      return (
                        <li key={itemIdx} className="flex gap-3">
                          <span className="text-primary">•</span>
                          <span>
                            {description ? (
                              <>
                                <strong className="font-semibold text-foreground">{term}:</strong>
                                <span className="text-muted-foreground">{description}</span>
                              </>
                            ) : (
                              <span className="text-muted-foreground">{item}</span>
                            )}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}

              {section.callout && (
                <div className="mt-4 rounded-lg border-l-4 border-primary bg-accent/50 p-4">
                  <p className="text-sm font-medium text-foreground">{section.callout}</p>
                </div>
              )}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
