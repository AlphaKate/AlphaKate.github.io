export const HUB_VERSION = '1.0.2';
export const HUB_RELEASE_DATE = '2026-12-01';
export const SEMVER_REGEX = /^\d+\.\d+\.\d+$/;

export interface ReleaseNote {
  version: string;
  date: string;
  highlights: string[];
}

export const HUB_RELEASES: ReleaseNote[] = [
  {
    version: '1.0.2',
    date: '2026-12-01',
    highlights: [
      'ביטול פתיחה כפולה: פתיחת האפליקציה מתבצעת כעת אך ורק דרך כפתור "פתח".',
      'הצגת תווית מידע ברורה "שרת הפעלה" (GitHub Pages / שרת חיצוני) בעיצוב טקסטואלי נקי שאינו נראה ככפתור.',
    ],
  },
  {
    version: '1.0.1',
    date: '2026-12-01',
    highlights: [
      'הפיכת תגית השרת המארח (GitHub Pages / שרת חיצוני) לכפתור קישור לחיץ בתצוגת רשת ורשימה.',
      'הוספת תווית ברורה לכפתור קישור המאגר ב-GitHub לצד כפתור הפתיחה.',
      'שיפור אמינות פתיחת הקישורים מתפריט 9 הנקודות.',
    ],
  },
  {
    version: '1.0.0',
    date: '2026-11-30',
    highlights: [
      'השקה ראשונה של AlphaKate Apps Hub בעברית (RTL) בעיצוב Google Material Design 3.',
      'תצוגות גוגל מתחלפות: רשת כרטיסיות, רשימת טבלה, ותפריט 9 הנקודות.',
      'קטלוג מרכזי אחד (public/apps.json) לכל האפליקציות והשרתים עם ניהול גרסה עצמי.',
    ],
  },
];

export function isValidSemVer(version: string): boolean {
  return SEMVER_REGEX.test(version);
}

export function formatHubVersion(version: string = HUB_VERSION): string {
  return `v${version}`;
}
