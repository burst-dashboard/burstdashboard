'use client';

import { useState } from 'react';
import clsx from 'clsx';

export function Toggle({
  defaultChecked = false,
  onChange,
  size = 'md',
}: {
  defaultChecked?: boolean;
  onChange?: (v: boolean) => void;
  size?: 'sm' | 'md';
}) {
  const [checked, setChecked] = useState(defaultChecked);
  return (
    <button
      type="button"
      onClick={() => {
        const next = !checked;
        setChecked(next);
        onChange?.(next);
      }}
      className={clsx(
        'relative inline-flex shrink-0 items-center rounded-full transition-colors',
        size === 'sm' ? 'h-4 w-7' : 'h-5 w-9',
        checked ? 'bg-accent-green' : 'bg-bg-hover border border-border',
      )}
    >
      <span
        className={clsx(
          'inline-block rounded-full bg-white transition-transform',
          size === 'sm' ? 'h-3 w-3' : 'h-4 w-4',
          checked ? (size === 'sm' ? 'translate-x-3.5' : 'translate-x-4') : 'translate-x-0.5',
        )}
      />
    </button>
  );
}
