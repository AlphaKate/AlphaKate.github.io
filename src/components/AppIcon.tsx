import {
  Cake,
  CheckCircle2,
  Eye,
  Folder,
  Globe,
  LayoutGrid,
  Megaphone,
  Music,
  ScanText,
  Server,
  Shirt,
  Sparkles,
  Terminal,
  type LucideIcon,
} from 'lucide-react';

const ICON_MAP: Record<string, LucideIcon> = {
  'scan-text': ScanText,
  cake: Cake,
  'check-circle-2': CheckCircle2,
  eye: Eye,
  music: Music,
  megaphone: Megaphone,
  globe: Globe,
  server: Server,
  shirt: Shirt,
  sparkles: Sparkles,
  folder: Folder,
  terminal: Terminal,
  'layout-grid': LayoutGrid,
};

interface AppIconProps {
  name: string;
  className?: string;
}

export function AppIcon({ name, className = 'w-6 h-6' }: AppIconProps) {
  const Icon = ICON_MAP[name] ?? LayoutGrid;
  return <Icon className={className} aria-hidden="true" />;
}
