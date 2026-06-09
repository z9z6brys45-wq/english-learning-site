interface ProgressBarProps {
  current: number;
  total: number;
  known: number;
  unknown: number;
}

export function ProgressBar({ current, total, known, unknown }: ProgressBarProps) {
  const pct = total > 0 ? Math.round((current / total) * 100) : 0;
  const knownPct = total > 0 ? Math.round((known / total) * 100) : 0;
  const unknownPct = total > 0 ? Math.round((unknown / total) * 100) : 0;

  return (
    <div className="w-full max-w-lg mx-auto">
      {/* Stats */}
      <div className="flex justify-between text-sm mb-2">
        <span className="text-text-muted">
          Card {current} of {total}
        </span>
        <span className="font-semibold text-text-dark">{pct}%</span>
      </div>

      {/* Bar */}
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden flex">
        <div
          className="h-full bg-green-400 transition-all duration-300"
          style={{ width: `${knownPct}%` }}
        />
        <div
          className="h-full bg-red-300 transition-all duration-300"
          style={{ width: `${unknownPct}%` }}
        />
      </div>

      {/* Legend */}
      <div className="flex justify-between mt-2 text-xs text-text-muted">
        <span className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-green-400 inline-block" />
          Known: {known}
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-red-300 inline-block" />
          Learning: {unknown}
        </span>
      </div>
    </div>
  );
}
