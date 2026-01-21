import { HabitCategory } from "../types";

type Props = {
  category: HabitCategory | "All";
  sort: "streak" | "name" | "points";
  status: "all" | "active" | "paused";
  onChange: (patch: Partial<Pick<Props, "category" | "sort" | "status">>) => void;
};

const categories: (HabitCategory | "All")[] = [
  "All",
  "Health",
  "Learning",
  "Productivity",
  "Fitness",
  "Wellness",
  "Mindfulness"
];

export const FiltersBar = ({ category, sort, status, onChange }: Props) => {
  return (
    <div className="panel filters">
      <div>
        <p className="eyebrow">Dashboard filters</p>
        <h3>Sort and focus</h3>
      </div>
      <div className="filter-controls">
        <label className="field">
          <span>Category</span>
          <select value={category} onChange={(e) => onChange({ category: e.target.value as Props["category"] })}>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Status</span>
          <select value={status} onChange={(e) => onChange({ status: e.target.value as Props["status"] })}>
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="paused">Paused</option>
          </select>
        </label>
        <label className="field">
          <span>Sort</span>
          <select value={sort} onChange={(e) => onChange({ sort: e.target.value as Props["sort"] })}>
            <option value="streak">Streak</option>
            <option value="points">XP</option>
            <option value="name">Name</option>
          </select>
        </label>
      </div>
    </div>
  );
};
