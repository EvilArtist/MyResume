interface SkillBarProps {
  level: 1 | 2 | 3 | 4 | 5;
}

export function SkillBar({ level }: SkillBarProps) {
  const percentage = (level / 5) * 100;

  return (
    <div className="h-2.5 w-full overflow-hidden rounded-full border border-gray-300 bg-white">
      <div
        className="h-full rounded-full bg-[var(--cv-accent)]"
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}
