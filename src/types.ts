export type HabitCategory = "Health" | "Learning" | "Productivity" | "Fitness" | "Wellness" | "Mindfulness";

export type Habit = {
  id: string;
  name: string;
  category: HabitCategory;
  frequency: "Daily" | "Weekly" | "Custom";
  color: string;
  icon: string;
  paused: boolean;
  streak: number;
  lastCompleted: string | null;
  totalCompletions: number;
  points: number;
};

export type Achievement = {
  id: string;
  title: string;
  description: string;
  earned: boolean;
  color: string;
};
