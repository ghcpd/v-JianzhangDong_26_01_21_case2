import { useState } from "react";
import { Habit, HabitCategory } from "../types";

const categories: HabitCategory[] = [
  "Health",
  "Learning",
  "Productivity",
  "Fitness",
  "Wellness",
  "Mindfulness"
];

const palette = ["#7C3AED", "#6366F1", "#06B6D4", "#22C55E", "#F97316", "#EC4899"];
const icons = ["🔥", "📚", "✅", "🏃", "🌿", "🧘", "🛡️", "🎯"];

type Props = {
  onAdd: (habit: Habit) => void;
};

export const HabitForm = ({ onAdd }: Props) => {
  const [name, setName] = useState("Evening Stretch");
  const [category, setCategory] = useState<HabitCategory>("Health");
  const [frequency, setFrequency] = useState<"Daily" | "Weekly" | "Custom">("Daily");
  const [color, setColor] = useState(palette[0]);
  const [icon, setIcon] = useState(icons[0]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const newHabit: Habit = {
      id: crypto.randomUUID(),
      name: name.trim(),
      category,
      frequency,
      color,
      icon,
      paused: false,
      streak: 0,
      lastCompleted: null,
      totalCompletions: 0,
      points: 0
    };
    onAdd(newHabit);
    setName("");
  };

  return (
    <form className="panel" onSubmit={submit}>
      <div className="panel-header">
        <div>
          <p className="eyebrow">Add & manage habits</p>
          <h3>Create a new habit</h3>
        </div>
        <span className="pill">Feature 1</span>
      </div>

      <label className="field">
        <span>Name</span>
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Write 500 words"
        />
      </label>

      <div className="field-row">
        <label className="field">
          <span>Category</span>
          <select value={category} onChange={(e) => setCategory(e.target.value as HabitCategory)}>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Frequency</span>
          <select value={frequency} onChange={(e) => setFrequency(e.target.value as typeof frequency)}>
            <option value="Daily">Daily</option>
            <option value="Weekly">Weekly</option>
            <option value="Custom">Custom</option>
          </select>
        </label>
      </div>

      <div className="field-row">
        <label className="field">
          <span>Accent color</span>
          <div className="swatches">
            {palette.map((swatch) => (
              <button
                type="button"
                key={swatch}
                className={swatch === color ? "swatch active" : "swatch"}
                style={{ backgroundColor: swatch }}
                onClick={() => setColor(swatch)}
                aria-label={`Choose ${swatch}`}
              />
            ))}
          </div>
        </label>
        <label className="field">
          <span>Icon</span>
          <div className="swatches icons">
            {icons.map((ic) => (
              <button
                type="button"
                key={ic}
                className={ic === icon ? "swatch active" : "swatch"}
                onClick={() => setIcon(ic)}
                aria-label={`Choose icon ${ic}`}
              >
                {ic}
              </button>
            ))}
          </div>
        </label>
      </div>

      <button className="primary" type="submit">
        Add habit
      </button>
    </form>
  );
};
