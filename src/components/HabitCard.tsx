import { Habit } from "../types";
import { habitProgressPercent, isToday } from "../utils";

type Props = {
  habit: Habit;
  onComplete: (id: string) => void;
  onPause: (id: string) => void;
  onDelete: (id: string) => void;
};

export const HabitCard = ({ habit, onComplete, onPause, onDelete }: Props) => {
  const progress = habitProgressPercent(habit);
  const doneToday = isToday(habit.lastCompleted);

  return (
    <article className={habit.paused ? "habit-card paused" : "habit-card"}>
      <header>
        <div className="avatar" style={{ backgroundColor: habit.color }}>
          <span>{habit.icon}</span>
        </div>
        <div>
          <p className="eyebrow">{habit.category}</p>
          <h4>{habit.name}</h4>
          <p className="meta">{habit.frequency} · {habit.totalCompletions} completions</p>
        </div>
        <div className="streak">
          <strong>{habit.streak}🔥</strong>
          <small>streak</small>
        </div>
      </header>

      <div className="progress">
        <div className="progress-bar" style={{ width: `${progress}%`, backgroundColor: habit.color }} />
        <div className="progress-meta">
          <span>{progress}% to weekly goal</span>
          {doneToday && <span className="pill pill-quiet">Done today</span>}
        </div>
      </div>

      <footer>
        <div className="chips">
          <span className="pill">XP {habit.points}</span>
          {habit.paused ? <span className="pill pill-quiet">Paused</span> : <span className="pill pill-soft">Active</span>}
        </div>
        <div className="actions">
          <button className="ghost" onClick={() => onPause(habit.id)}>{habit.paused ? "Resume" : "Pause"}</button>
          <button className="ghost" onClick={() => onDelete(habit.id)}>Delete</button>
          <button className="primary" disabled={habit.paused || doneToday} onClick={() => onComplete(habit.id)}>
            {doneToday ? "Completed" : "Mark done"}
          </button>
        </div>
      </footer>
    </article>
  );
};
