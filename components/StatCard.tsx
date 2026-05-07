import clsx from 'clsx';

export function StatCard({
  label,
  value,
  delta,
  hint,
  icon,
  tone = 'default',
}: {
  label: string;
  value: string | number;
  delta?: string;
  hint?: string;
  icon?: React.ReactNode;
  tone?: 'default' | 'green' | 'red' | 'amber' | 'blue';
}) {
  const tones: Record<string, string> = {
    default: 'text-text',
    green: 'text-accent-green',
    red: 'text-accent-red',
    amber: 'text-accent-amber',
    blue: 'text-brand',
  };
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between mb-3">
        <span className="label">{label}</span>
        {icon && <div className="text-text-dim">{icon}</div>}
      </div>
      <div className={clsx('text-2xl font-semibold', tones[tone])}>{value}</div>
      {delta && <div className="text-xs text-text-muted mt-1">{delta}</div>}
      {hint && <div className="text-xs text-text-dim mt-2">{hint}</div>}
    </div>
  );
}
