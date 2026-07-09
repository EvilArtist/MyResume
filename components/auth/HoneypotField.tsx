'use client';

import { useEffect, useState } from 'react';

interface HoneypotFieldProps {
  value: string;
  onChange: (value: string) => void;
}

export function useHoneypotField(): [string, (value: string) => void] {
  const [value, setValue] = useState('');

  useEffect(() => {
    setValue('');
    const timer = window.setTimeout(() => setValue(''), 100);
    return () => window.clearTimeout(timer);
  }, []);

  return [value, setValue];
}

export function HoneypotField({ value, onChange }: HoneypotFieldProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
    >
      <label htmlFor="hp_field_confirm">Leave this field empty</label>
      <input
        id="hp_field_confirm"
        name="hp_field_confirm"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        readOnly
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onFocus={(event) => event.currentTarget.removeAttribute('readonly')}
      />
    </div>
  );
}
