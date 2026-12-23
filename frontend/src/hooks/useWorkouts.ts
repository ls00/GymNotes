"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/services/api";
import {
  CreateWorkoutPlan,
  CreateWorkoutSession,
  Exercise,
  ExerciseProgress,
  WorkoutPlan,
  WorkoutSessionResponse,
} from "@/types";

const FALLBACK_EXERCISES: Exercise[] = [
  { id: "10000000-0000-4000-8000-000000000001", name: "Agachamento livre", muscleGroup: "QUADRICEPS", equipment: "BARBELL", secondaryMuscleGroups: ["HAMSTRINGS", "GLUTES"] },
  { id: "10000000-0000-4000-8000-000000000002", name: "Supino reto com barra", muscleGroup: "CHEST", equipment: "BARBELL", secondaryMuscleGroups: ["SHOULDERS", "TRICEPS"] },
  { id: "10000000-0000-4000-8000-000000000003", name: "Remada curvada", muscleGroup: "BACK", equipment: "BARBELL", secondaryMuscleGroups: ["BICEPS"] },
  { id: "10000000-0000-4000-8000-000000000004", name: "Levantamento terra", muscleGroup: "BACK", equipment: "BARBELL", secondaryMuscleGroups: ["HAMSTRINGS", "GLUTES"] },
  { id: "10000000-0000-4000-8000-000000000005", name: "Desenvolvimento com halteres", muscleGroup: "SHOULDERS", equipment: "DUMBBELL", secondaryMuscleGroups: ["TRICEPS"] },
  { id: "10000000-0000-4000-8000-000000000006", name: "Rosca direta", muscleGroup: "BICEPS", equipment: "BARBELL", secondaryMuscleGroups: ["FOREARMS"] },
  { id: "10000000-0000-4000-8000-000000000007", name: "Tríceps na polia", muscleGroup: "TRICEPS", equipment: "CABLE", secondaryMuscleGroups: [] },
  { id: "10000000-0000-4000-8000-000000000008", name: "Leg press", muscleGroup: "QUADRICEPS", equipment: "MACHINE", secondaryMuscleGroups: ["GLUTES"] },
  { id: "10000000-0000-4000-8000-000000000009", name: "Mesa flexora", muscleGroup: "HAMSTRINGS", equipment: "MACHINE", secondaryMuscleGroups: ["GLUTES"] },
  { id: "10000000-0000-4000-8000-000000000010", name: "Elevação lateral", muscleGroup: "SHOULDERS", equipment: "DUMBBELL", secondaryMuscleGroups: [] },
  { id: "10000000-0000-4000-8000-000000000011", name: "Prancha", muscleGroup: "CORE_ABS", equipment: "BODYWEIGHT", secondaryMuscleGroups: [] },
  { id: "10000000-0000-4000-8000-000000000012", name: "Corrida na esteira", muscleGroup: "CARDIO", equipment: "CARDIO_MACHINE", secondaryMuscleGroups: [] },
];

export function useWorkouts() {
  const queryClient = useQueryClient();

  // Fichas de treino do usuário
  const usePlans = () =>
    useQuery<WorkoutPlan[]>({
      queryKey: ["workouts", "plans"],
      queryFn: async () => {
        const response = await api.get<WorkoutPlan[]>("/workouts/plans");
        localStorage.setItem("gymnotes_workout_plans", JSON.stringify(response.data));
        return response.data;
      },
      initialData: () => {
        if (typeof window === "undefined") return undefined;
        const storedPlans = localStorage.getItem("gymnotes_workout_plans");
        if (!storedPlans) return undefined;

        try {
          return JSON.parse(storedPlans) as WorkoutPlan[];
        } catch {
          localStorage.removeItem("gymnotes_workout_plans");
          return undefined;
        }
      },
      enabled: typeof window !== "undefined" && !!localStorage.getItem("gymnotes_token"),
    });

  const useSearchExercises = () =>
    useQuery<Exercise[]>({
      queryKey: ["workouts", "exercises"],
      queryFn: async () => {
        const response = await api.get<{ content: Exercise[] }>(
          "/workouts/exercises/search?q=&page=0&size=500"
        );
        localStorage.setItem("gymnotes_exercises", JSON.stringify(response.data.content));
        return response.data.content;
      },
      initialData: () => {
        if (typeof window === "undefined") return undefined;
        const storedExercises = localStorage.getItem("gymnotes_exercises");
        if (!storedExercises) return undefined;

        try {
          return JSON.parse(storedExercises) as Exercise[];
        } catch {
          localStorage.removeItem("gymnotes_exercises");
          return FALLBACK_EXERCISES;
        }
      },
      placeholderData: FALLBACK_EXERCISES,
      enabled: typeof window !== "undefined" && !!localStorage.getItem("gymnotes_token"),
      staleTime: 1000 * 60 * 5,
    });

  // Criar ficha de treino
  const useCreatePlan = () =>
    useMutation({
      mutationFn: async (plan: CreateWorkoutPlan) => {
        const response = await api.post<WorkoutPlan>("/workouts/plans", plan);
        return response.data;
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["workouts", "plans"] });
      },
    });

  const useUpdatePlan = () =>
    useMutation({
      mutationFn: async ({ planId, plan }: { planId: string; plan: CreateWorkoutPlan }) => {
        const response = await api.put<WorkoutPlan>(`/workouts/plans/${planId}`, plan);
        return response.data;
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["workouts", "plans"] });
      },
    });

  // Histórico de sessões de treino
  const useSessionHistory = () =>
    useQuery<WorkoutSessionResponse[]>({
      queryKey: ["workouts", "history"],
      queryFn: async () => {
        const response = await api.get<WorkoutSessionResponse[]>("/workouts/sessions/history");
        return response.data;
      },
    });

  // Registrar nova sessão de treino executada
  const useCreateSession = () =>
    useMutation({
      mutationFn: async (session: CreateWorkoutSession) => {
        const response = await api.post<WorkoutSessionResponse>("/workouts/sessions", session);
        return response.data;
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["workouts", "history"] });
        queryClient.invalidateQueries({ queryKey: ["social", "feed"] });
      },
    });

  // Evolução de carga por exercício
  const useExerciseProgress = (exerciseId?: string) =>
    useQuery<ExerciseProgress[]>({
      queryKey: ["workouts", "progress", exerciseId],
      queryFn: async () => {
        if (!exerciseId) return [];
        const response = await api.get<ExerciseProgress[]>(`/workouts/exercises/${exerciseId}/progress`);
        return response.data;
      },
      enabled: !!exerciseId,
    });

  return {
    usePlans,
    useSearchExercises,
    useCreatePlan,
    useUpdatePlan,
    useSessionHistory,
    useCreateSession,
    useExerciseProgress,
  };
}
