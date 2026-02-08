import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { useInternetIdentity } from './useInternetIdentity';
import type { UserProfile, QuizAttempt } from '../backend';

// User Profile Queries
export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();
  const { identity } = useInternetIdentity();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching && !!identity,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

// Quiz Progress Queries
export function useRecordQuizAttempt() {
  const { actor } = useActor();
  const { identity } = useInternetIdentity();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ topic, score, totalQuestions }: { topic: string; score: number; totalQuestions: number }) => {
      // If not authenticated, store in session storage
      if (!identity || !actor) {
        const sessionKey = 'cosmic-tutor-quiz-attempts';
        const existing = sessionStorage.getItem(sessionKey);
        const attempts = existing ? JSON.parse(existing) : [];
        attempts.push({
          topic,
          score: BigInt(score),
          timestamp: BigInt(Date.now() * 1000000),
        });
        sessionStorage.setItem(sessionKey, JSON.stringify(attempts));
        return;
      }

      // If authenticated, save to backend
      return actor.recordQuizAttempt(topic, BigInt(score));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['quizProgress'] });
      queryClient.invalidateQueries({ queryKey: ['bestScores'] });
    },
  });
}

export function useGetUserQuizProgress() {
  const { actor, isFetching: actorFetching } = useActor();
  const { identity } = useInternetIdentity();

  return useQuery<QuizAttempt[]>({
    queryKey: ['quizProgress'],
    queryFn: async () => {
      // If not authenticated, get from session storage
      if (!identity || !actor) {
        const sessionKey = 'cosmic-tutor-quiz-attempts';
        const existing = sessionStorage.getItem(sessionKey);
        return existing ? JSON.parse(existing) : [];
      }

      // If authenticated, get from backend
      return actor.getUserQuizProgress();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useGetBestScoresPerTopic() {
  const { actor, isFetching: actorFetching } = useActor();
  const { identity } = useInternetIdentity();

  return useQuery<Array<[string, bigint]>>({
    queryKey: ['bestScores'],
    queryFn: async () => {
      // If not authenticated, calculate from session storage
      if (!identity || !actor) {
        const sessionKey = 'cosmic-tutor-quiz-attempts';
        const existing = sessionStorage.getItem(sessionKey);
        if (!existing) return [];

        const attempts: QuizAttempt[] = JSON.parse(existing);
        const topicMap = new Map<string, bigint>();

        attempts.forEach(attempt => {
          const currentBest = topicMap.get(attempt.topic);
          if (!currentBest || attempt.score > currentBest) {
            topicMap.set(attempt.topic, attempt.score);
          }
        });

        return Array.from(topicMap.entries());
      }

      // If authenticated, get from backend
      return actor.getBestScoresPerTopic();
    },
    enabled: !!actor && !actorFetching,
  });
}
