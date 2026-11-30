import type { HostConfig } from '../types/catalog';

interface HostBadgeProps {
  host: HostConfig;
  showPrefix?: boolean;
  prefixMobileOnly?: boolean;
  className?: string;
}

export function HostBadge({
  host,
  showPrefix = false,
  prefixMobileOnly = false,
  className = '',
}: HostBadgeProps) {
  const prefixClass = prefixMobileOnly
    ? 'md:hidden text-[#5f6368] dark:text-[#9aa0a6]'
    : 'text-[#5f6368] dark:text-[#9aa0a6]';

  return (
    <span
      title={host.description ?? `שרת הפעלה: ${host.label}`}
      className={`inline-flex items-center gap-1.5 text-xs ${className}`.trim()}
    >
      {showPrefix && <span className={prefixClass}>שרת הפעלה:</span>}
      <span
        className="h-2 w-2 rounded-full shrink-0"
        style={{ backgroundColor: host.color }}
        aria-hidden="true"
      />
      <span className="font-medium text-[#3c4043] dark:text-[#d2d5d9]">{host.label}</span>
    </span>
  );
}
