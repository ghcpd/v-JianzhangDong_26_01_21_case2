import { useMemo, useState } from "react";
import { Habit, HabitCategory } from "./types";
import { HabitForm } from "./components/HabitForm";
import { HabitCard } from "./components/HabitCard";
import { FiltersBar } from "./components/FiltersBar";
import { AchievementsPanel } from "./components/AchievementsPanel";
import { StatsHeader } from "./components/StatsHeader";
import { deriveAchievements, updateHabitCompletion } from "./utils";

const seedHabits: Habit[] = [
  {
    id: "1",
    name: "Morning Run",
    category: "Fitness",
    frequency: "Daily",
    color: "#06B6D4",
    icon: "🏃",
    paused: false,
    streak: 2,
    lastCompleted: new Date().toISOString(),
    totalCompletions: 8,
    points: 80
  },
  {
    id: "2",
    name: "Read 20 pages",
    category: "Learning",
    frequency: "Daily",
    color: "#6366F1",
    icon: "📚",
    paused: false,
    streak: 5,
    lastCompleted: new Date().toISOString(),
    totalCompletions: 15,
    points: 150
  },
  {
    id: "3",
    name: "Inbox Zero",
    category: "Productivity",
    frequency: "Daily",
    color: "#F97316",
    icon: "✅",
    paused: true,
    streak: 1,
    lastCompleted: null,
    totalCompletions: 4,
    points: 40
  }
];

type FilterState = {
  category: HabitCategory | "All";
  sort: "streak" | "name" | "points";
  status: "all" | "active" | "paused";
};

export default function App() {
  const [habits, setHabits] = useState<Habit[]>(seedHabits);
  const [filters, setFilters] = useState<FilterState>({ category: "All", sort: "streak", status: "all" });

  const filteredHabits = useMemo(() => {
    let list = [...habits];
    if (filters.category !== "All") list = list.filter((h) => h.category === filters.category);
    if (filters.status === "active") list = list.filter((h) => !h.paused);
    if (filters.status === "paused") list = list.filter((h) => h.paused);

    list.sort((a, b) => {
      if (filters.sort === "name") return a.name.localeCompare(b.name);
      if (filters.sort === "points") return b.points - a.points;
      return b.streak - a.streak;
    });
    return list;
  }, [habits, filters]);

  const achievements = useMemo(() => deriveAchievements(habits), [habits]);

  const addHabit = (habit: Habit) => setHabits((prev) => [...prev, habit]);

  const completeHabit = (id: string) => {
    setHabits((prev) => prev.map((h) => (h.id === id ? updateHabitCompletion(h) : h)));
  };

  const pauseHabit = (id: string) => {
    setHabits((prev) => prev.map((h) => (h.id === id ? { ...h, paused: !h.paused } : h)));
  };

  const deleteHabit = (id: string) => {
    const confirmDelete = window.confirm("Delete this habit? Progress will be lost.");
    if (!confirmDelete) return;
    setHabits((prev) => prev.filter((h) => h.id !== id));
  };

  return (
    <div className="page">
      <StatsHeader habits={habits} />

      <section className="grid">
        <HabitForm onAdd={addHabit} />
        <FiltersBar {...filters} onChange={(patch) => setFilters((f) => ({ ...f, ...patch }))} />
      </section>

      <section className="panel">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Dashboard</p>
            <h3>Habit board with streaks</h3>
          </div>
          <span className="pill">Features 2, 3, 4</span>
        </div>
        <div className="habits-grid">
          {filteredHabits.map((habit) => (
            <HabitCard
              key={habit.id}
              habit={habit}
              onComplete={completeHabit}
              onPause={pauseHabit}
              onDelete={deleteHabit}
            />
          ))}
          {filteredHabits.length === 0 && <p className="empty">No habits match this filter.</p>}
        </div>
      </section>

      <AchievementsPanel achievements={achievements} />
    </div>
  );
}
