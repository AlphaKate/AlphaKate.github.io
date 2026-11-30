export type LegalTab = 'accessibility' | 'privacy' | 'security' | 'opensource';

export interface OpenSourcePackage {
  name: string;
  packageName: string;
  version: string;
  license: string;
  purpose: string;
  url: string;
}

export const REPO_URL = 'https://github.com/AlphaKate/AlphaKate.github.io';
export const ISSUES_URL = 'https://github.com/AlphaKate/AlphaKate.github.io/issues';
export const SECURITY_ADVISORY_URL =
  'https://github.com/AlphaKate/AlphaKate.github.io/security/advisories/new';
export const COMPLIANCE_UPDATED_AT = '2026-12-01';

export const OPEN_SOURCE_PACKAGES: OpenSourcePackage[] = [
  {
    name: 'React & React DOM',
    packageName: 'react',
    version: '^18.3.1',
    license: 'MIT',
    purpose: 'ספריית ממשק משתמש מבוססת רכיבים.',
    url: 'https://react.dev',
  },
  {
    name: 'Lucide React',
    packageName: 'lucide-react',
    version: '^0.475.0',
    license: 'ISC',
    purpose: 'אייקונים וקטוריים נגישים וקלי משקל.',
    url: 'https://lucide.dev',
  },
  {
    name: 'Tailwind CSS',
    packageName: 'tailwindcss',
    version: '^3.4.17',
    license: 'MIT',
    purpose: 'מערכת עיצוב גמישה בסגנון Material Design 3.',
    url: 'https://tailwindcss.com',
  },
  {
    name: 'Vite',
    packageName: 'vite',
    version: '^6.0.7',
    license: 'MIT',
    purpose: 'כלי בנייה ופיתוח מהיר לאפליקציות Web.',
    url: 'https://vite.dev',
  },
  {
    name: 'TypeScript',
    packageName: 'typescript',
    version: '^5.7.2',
    license: 'Apache-2.0',
    purpose: 'בדיקת טיפוסים סטטית להגברת יציבות ואמינות הקוד.',
    url: 'https://www.typescriptlang.org',
  },
  {
    name: 'Vitest',
    packageName: 'vitest',
    version: '^3.0.5',
    license: 'MIT',
    purpose: 'מסגרת בדיקות אוטומטיות לאימות הקטלוג, הגרסה והאבטחה.',
    url: 'https://vitest.dev',
  },
  {
    name: 'PostCSS',
    packageName: 'postcss',
    version: '^8.4.49',
    license: 'MIT',
    purpose: 'עיבוד אופטימלי של גיליונות סגנון CSS.',
    url: 'https://postcss.org',
  },
  {
    name: 'Autoprefixer',
    packageName: 'autoprefixer',
    version: '^10.4.20',
    license: 'MIT',
    purpose: 'התאמה אוטומטית של CSS לתאימות בדפדפנים השונים.',
    url: 'https://github.com/postcss/autoprefixer',
  },
];
