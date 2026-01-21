import { Achievement, Habit } from "./types";

export const formatDateLabel = (date: Date): string =>
  date.toLocaleDateString("en-US", { month: "short", day: "numeric" });

export const isToday = (value: string | null): boolean => {
  if (!value) return false;
  const today = new Date().toDateString();
  return new Date(value).toDateString() === today;
};

export const updateHabitCompletion = (habit: Habit): Habit => {
  const nowIso = new Date().toISOString();
  const alreadyDoneToday = isToday(habit.lastCompleted);
  const streak = alreadyDoneToday ? habit.streak : habit.streak + 1;
  const points = habit.points + (alreadyDoneToday ? 0 : 10);
  return {
    ...habit,
    lastCompleted: nowIso,
    streak,
    totalCompletions: alreadyDoneToday ? habit.totalCompletions : habit.totalCompletions + 1,
    points
  };
};

export const deriveAchievements = (habits: Habit[]): Achievement[] => {
  const totalPoints = habits.reduce((acc, h) => acc + h.points, 0);
  const longestStreak = Math.max(0, ...habits.map((h) => h.streak));
  const completedHabits = habits.filter((h) => h.totalCompletions >= 5).length;

  return [
    {
      id: "streak",
      title: "Streak Sprinter",
      description: `Keep a streak of ${longestStreak}+ days on any habit.`,
      earned: longestStreak >= 3,
      color: "var(--amber-500)"
    },
    {
      id: "collector",
      title: "Collector",
      description: "Complete 5+ reps on 3 habits.",
      earned: completedHabits >= 3,
      color: "var(--mint-500)"
    },
    {
      id: "points",
      title: "XP Hoarder",
      description: "Earn 200+ XP across habits.",
      earned: totalPoints >= 200,
      color: "var(--blue-500)"
    }
  ];
};

export const habitProgressPercent = (habit: Habit): number => {
  const target = habit.frequency === "Daily" ? 7 : habit.frequency === "Weekly" ? 4 : 10;
  const ratio = Math.min(habit.totalCompletions / target, 1);
  return Math.round(ratio * 100);
};
