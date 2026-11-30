import { ExternalLink } from 'lucide-react';
import type { HostConfig } from '../types/catalog';

interface HostBadgeProps {
  host: HostConfig;
  url?: string;
  launchable: boolean;
  className?: string;
}

export function HostBadge({ host, url, launchable, className = '' }: HostBadgeProps) {
  const baseClass =
    'inline-flex items-center gap-1.5 rounded-md border border-[#e0e3e7] dark:border-[#3c4043] bg-[#f8fafd] dark:bg-[#131314] px-2.5 py-0.5 text-xs font-medium text-[#444746] dark:text-[#c4c7c5]';

  const content = (
    <>
      <span
        className="h-1.5 w-1.5 rounded-full shrink-0"
        style={{ backgroundColor: host.color }}
        aria-hidden="true"
      />
      <span>{host.label}</span>
      {launchable && url && <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />}
    </>
  );

  if (launchable && url) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        title={`פתח ב-${host.label}`}
        className={`${baseClass} cursor-pointer transition-colors hover:border-[#1a73e8] hover:bg-[#edf2fa] hover:text-[#0b57d0] dark:hover:border-[#8ab4f8] dark:hover:bg-[#282a2c] dark:hover:text-[#a8c7fa] ${className}`.trim()}
      >
        {content}
      </a>
    );
  }

  return <span className={`${baseClass} ${className}`.trim()}>{content}</span>;
}
