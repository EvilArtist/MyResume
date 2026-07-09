import type { SkillItem } from '../../types/cv';

interface SkillLevelPickerProps {
  level: SkillItem['level'];
  onChange: (level: SkillItem['level']) => void;
}

const levels: SkillItem['level'][] = [1, 2, 3, 4, 5];

export function SkillLevelPicker({ level, onChange }: SkillLevelPickerProps) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs font-semibold uppercase tracking-wide text-gray-600">
        Level
      </span>
      <div className="flex gap-2">
        {levels.map((value) => {
          const selected = value <= level;

          return (
            <button
              key={value}
              type="button"
              aria-label={`Set skill level to ${value}`}
              onClick={() => onChange(value)}
              className={`h-5 w-5 rounded-full border-2 border-gray-800 transition ${
                selected ? 'bg-gray-800' : 'bg-white hover:bg-gray-100'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
