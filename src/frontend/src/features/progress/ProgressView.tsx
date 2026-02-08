import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trophy, TrendingUp, Calendar, Award } from 'lucide-react';
import { useGetUserQuizProgress, useGetBestScoresPerTopic } from '../../hooks/useQueries';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function ProgressView() {
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;

  const { data: progress = [], isLoading: progressLoading } = useGetUserQuizProgress();
  const { data: bestScores = [], isLoading: scoresLoading } = useGetBestScoresPerTopic();

  if (!isAuthenticated) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-6 w-6 text-primary" />
            Your Progress
          </CardTitle>
          <CardDescription>Track your learning journey</CardDescription>
        </CardHeader>
        <CardContent>
          <Alert>
            <AlertDescription>
              Sign in to save your quiz progress and track your learning journey across sessions!
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    );
  }

  if (progressLoading || scoresLoading) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-muted-foreground">Loading your progress...</p>
        </CardContent>
      </Card>
    );
  }

  const topicNames: Record<string, string> = {
    'solar-system': 'Solar System',
    'black-holes': 'Black Holes',
    'stars': 'Stars'
  };

  // Get latest attempt per topic
  const latestAttempts = new Map<string, typeof progress[0]>();
  progress.forEach(attempt => {
    if (!latestAttempts.has(attempt.topic) || 
        attempt.timestamp > latestAttempts.get(attempt.topic)!.timestamp) {
      latestAttempts.set(attempt.topic, attempt);
    }
  });

  const bestScoresMap = new Map(bestScores);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-6 w-6 text-primary" />
            Your Progress
          </CardTitle>
          <CardDescription>Track your learning journey</CardDescription>
        </CardHeader>
        <CardContent>
          {progress.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-muted-foreground">
                No quiz attempts yet. Take a quiz to start tracking your progress!
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold">
                  <Award className="h-5 w-5 text-primary" />
                  Best Scores
                </h3>
                <div className="grid gap-3 sm:grid-cols-3">
                  {Object.keys(topicNames).map(topic => {
                    const score = bestScoresMap.get(topic);
                    return (
                      <Card key={topic}>
                        <CardContent className="p-4">
                          <p className="mb-2 text-sm font-medium text-muted-foreground">
                            {topicNames[topic]}
                          </p>
                          {score !== undefined ? (
                            <div className="flex items-baseline gap-2">
                              <span className="text-3xl font-bold text-primary">
                                {Math.round((Number(score) / 6) * 100)}%
                              </span>
                              <span className="text-sm text-muted-foreground">
                                ({Number(score)}/6)
                              </span>
                            </div>
                          ) : (
                            <p className="text-sm text-muted-foreground">Not attempted</p>
                          )}
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>

              <div>
                <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold">
                  <Calendar className="h-5 w-5 text-primary" />
                  Recent Attempts
                </h3>
                <div className="space-y-2">
                  {Array.from(latestAttempts.values())
                    .sort((a, b) => Number(b.timestamp - a.timestamp))
                    .slice(0, 5)
                    .map((attempt, idx) => {
                      const percentage = Math.round((Number(attempt.score) / 6) * 100);
                      const date = new Date(Number(attempt.timestamp) / 1000000);
                      
                      return (
                        <Card key={idx}>
                          <CardContent className="flex items-center justify-between p-4">
                            <div>
                              <p className="font-medium">{topicNames[attempt.topic]}</p>
                              <p className="text-sm text-muted-foreground">
                                {date.toLocaleDateString()} at {date.toLocaleTimeString()}
                              </p>
                            </div>
                            <Badge 
                              variant={percentage >= 80 ? 'default' : percentage >= 60 ? 'secondary' : 'outline'}
                              className="text-lg"
                            >
                              {percentage}%
                            </Badge>
                          </CardContent>
                        </Card>
                      );
                    })}
                </div>
              </div>

              <div className="rounded-lg border border-border/40 bg-accent/50 p-4">
                <div className="flex items-start gap-3">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Keep Learning!</p>
                    <p className="text-sm text-muted-foreground">
                      You've completed {progress.length} quiz{progress.length !== 1 ? 'es' : ''}. 
                      Keep exploring to master cosmic knowledge!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
