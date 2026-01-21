import { Achievement } from "../types";

type Props = {
  achievements: Achievement[];
};

export const AchievementsPanel = ({ achievements }: Props) => {
  return (
    <div className="panel achievements">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Gamification</p>
          <h3>Badges & wins</h3>
        </div>
        <span className="pill">Feature 5</span>
      </div>
      <div className="achievements-grid">
        {achievements.map((badge) => (
          <div
            key={badge.id}
            className={badge.earned ? "badge earned" : "badge"}
            style={{ borderColor: badge.color }}
          >
            <div className="badge-icon" style={{ backgroundColor: badge.color }}>
              {badge.earned ? "🏅" : "🔒"}
            </div>
            <div>
              <h4>{badge.title}</h4>
              <p>{badge.description}</p>
              <span className="pill pill-soft">{badge.earned ? "Unlocked" : "Locked"}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
