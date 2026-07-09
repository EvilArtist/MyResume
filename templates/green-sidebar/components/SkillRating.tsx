interface SkillRatingProps {
  level: 1 | 2 | 3 | 4 | 5;
}

export function SkillRating({ level }: SkillRatingProps) {
  return (
    <div className="flex gap-1.5">
      {Array.from({ length: 5 }, (_, index) => {
        const filled = index < level;

        return (
          <span
            key={index}
            className={`h-2.5 w-2.5 rounded-full border border-white ${
              filled ? 'bg-white' : 'bg-transparent'
            }`}
          />
        );
      })}
    </div>
  );
}
