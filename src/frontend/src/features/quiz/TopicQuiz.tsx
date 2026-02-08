import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, XCircle, Trophy } from 'lucide-react';
import { quizzes } from '../../content/activities';
import { useRecordQuizAttempt } from '../../hooks/useQueries';

interface TopicQuizProps {
  topic: string;
  onComplete: () => void;
}

export default function TopicQuiz({ topic, onComplete }: TopicQuizProps) {
  const questions = quizzes[topic as keyof typeof quizzes] || [];
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const recordAttempt = useRecordQuizAttempt();

  const handleAnswerSelect = (index: number) => {
    if (showFeedback) return;
    setSelectedAnswer(index);
  };

  const handleSubmit = () => {
    if (selectedAnswer === null) return;
    
    const isCorrect = selectedAnswer === questions[currentQuestion].correctIndex;
    if (isCorrect) {
      setScore(score + 1);
    }
    setShowFeedback(true);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      const finalScore = selectedAnswer === questions[currentQuestion].correctIndex ? score + 1 : score;
      recordAttempt.mutate({ topic, score: finalScore, totalQuestions: questions.length });
      setIsComplete(true);
    }
  };

  if (questions.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-muted-foreground">No quiz available for this topic yet.</p>
        </CardContent>
      </Card>
    );
  }

  if (isComplete) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <Card>
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
            <Trophy className="h-10 w-10 text-primary" />
          </div>
          <CardTitle className="text-3xl">Quiz Complete!</CardTitle>
          <CardDescription>Great job on completing the quiz</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <div className="mb-2 text-5xl font-bold text-primary">{percentage}%</div>
            <p className="text-muted-foreground">
              You scored {score} out of {questions.length}
            </p>
          </div>

          <div className="flex gap-3">
            <Button onClick={onComplete} className="flex-1">
              Back to Learning
            </Button>
            <Button 
              variant="outline" 
              onClick={() => {
                setCurrentQuestion(0);
                setSelectedAnswer(null);
                setShowFeedback(false);
                setScore(0);
                setIsComplete(false);
              }}
              className="flex-1"
            >
              Retake Quiz
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  const question = questions[currentQuestion];
  const isCorrect = selectedAnswer === question.correctIndex;

  return (
    <Card>
      <CardHeader>
        <div className="mb-2 flex items-center justify-between">
          <Badge variant="outline">
            Question {currentQuestion + 1} of {questions.length}
          </Badge>
          <Badge variant="secondary">
            Score: {score}/{questions.length}
          </Badge>
        </div>
        <CardTitle className="text-xl">{question.question}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          {question.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            const isCorrectAnswer = index === question.correctIndex;
            
            let buttonClass = 'justify-start text-left h-auto py-4 px-4';
            if (showFeedback) {
              if (isCorrectAnswer) {
                buttonClass += ' border-green-500 bg-green-500/10';
              } else if (isSelected && !isCorrect) {
                buttonClass += ' border-red-500 bg-red-500/10';
              }
            } else if (isSelected) {
              buttonClass += ' border-primary bg-primary/10';
            }

            return (
              <Button
                key={index}
                variant="outline"
                className={buttonClass}
                onClick={() => handleAnswerSelect(index)}
                disabled={showFeedback}
              >
                <span className="flex-1">{option}</span>
                {showFeedback && isCorrectAnswer && (
                  <CheckCircle2 className="ml-2 h-5 w-5 text-green-500" />
                )}
                {showFeedback && isSelected && !isCorrect && (
                  <XCircle className="ml-2 h-5 w-5 text-red-500" />
                )}
              </Button>
            );
          })}
        </div>

        {showFeedback && (
          <div className={`rounded-lg border-l-4 p-4 ${isCorrect ? 'border-green-500 bg-green-500/10' : 'border-red-500 bg-red-500/10'}`}>
            <p className="mb-1 font-semibold">
              {isCorrect ? '✓ Correct!' : '✗ Incorrect'}
            </p>
            <p className="text-sm text-muted-foreground">{question.explanation}</p>
          </div>
        )}

        <div className="flex gap-3">
          {!showFeedback ? (
            <Button 
              onClick={handleSubmit} 
              disabled={selectedAnswer === null}
              className="flex-1"
            >
              Submit Answer
            </Button>
          ) : (
            <Button onClick={handleNext} className="flex-1">
              {currentQuestion < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
