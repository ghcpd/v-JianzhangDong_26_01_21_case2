import { Habit } from "../types";

const formatPercent = (value: number) => `${Math.round(value)}%`;

type Props = {
  habits: Habit[];
};

export const StatsHeader = ({ habits }: Props) => {
  const active = habits.filter((h) => !h.paused);
  const averageProgress = active.length
    ? active.reduce((acc, h) => acc + h.totalCompletions, 0) / active.length
    : 0;
  const totalXP = habits.reduce((acc, h) => acc + h.points, 0);
  const longestStreak = Math.max(0, ...habits.map((h) => h.streak));

  return (
    <section className="hero">
      <div>
        <p className="eyebrow">Personal Habit & Gamified Productivity Tracker</p>
        <h1>Level up your habits</h1>
        <p className="lede">
          Build streaks, collect XP, and keep a colorful dashboard of everything you are improving. Stay playful while being disciplined.
        </p>
        <div className="stat-grid">
          <div className="stat">
            <p className="label">Total XP</p>
            <h2>{totalXP}</h2>
            <p className="hint">Earn 10 XP per completion</p>
          </div>
          <div className="stat">
            <p className="label">Active habits</p>
            <h2>{active.length}</h2>
            <p className="hint">Paused items stay safe</p>
          </div>
          <div className="stat">
            <p className="label">Avg completions</p>
            <h2>{averageProgress.toFixed(1)}</h2>
            <p className="hint">Per active habit</p>
          </div>
          <div className="stat">
            <p className="label">Longest streak</p>
            <h2>{longestStreak}</h2>
            <p className="hint">Keep it alive</p>
          </div>
        </div>
      </div>
      <div className="orbital">
        <div className="orbit" />
        <div className="orbit inner" />
        <div className="planet" />
      </div>
    </section>
  );
};
