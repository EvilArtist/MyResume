interface SkillRatingProps {
  level: 1 | 2 | 3 | 4 | 5;
}

export function SkillRating({ level }: SkillRatingProps) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }, (_, index) => {
        const filled = index < level;

        return (
          <span
            key={index}
            className={`h-3 w-3 rounded-full border border-[var(--cv-accent)] ${
              filled ? 'bg-[var(--cv-accent)]' : 'bg-transparent'
            }`}
          />
        );
      })}
    </div>
  );
}
