export const HUB_VERSION = '1.4.0';
export const HUB_RELEASE_DATE = '2026-12-22';
export const SEMVER_REGEX = /^\d+\.\d+\.\d+$/;

export interface ReleaseNote {
  version: string;
  date: string;
  highlights: string[];
}

export const HUB_RELEASES: ReleaseNote[] = [
  {
    version: '1.4.0',
    date: '2026-12-22',
    highlights: [
      'הוספת אפליקציית "Local VLM Studio" (local-vlm-pipeline) לקטלוג האפליקציות ב-GitHub Pages, כולל אייקון ייעודי.',
    ],
  },
  {
    version: '1.3.0',
    date: '2026-12-18',
    highlights: [
      'הוספת אפליקציית "סטייליסט אישי" (outfit-stylist) לקטלוג האפליקציות ב-GitHub Pages, כולל אייקון ייעודי.',
    ],
  },
  {
    version: '1.2.0',
    date: '2026-12-01',
    highlights: [
      'הוספת כפתור להעתקת קישור האפליקציה ללוח בכל אפליקציה (בתצוגת רשת ורשימה), כולל חיווי "הועתק" ותמיכה בקורא מסך.',
    ],
  },
  {
    version: '1.1.0',
    date: '2026-12-01',
    highlights: [
      'הוספת הצהרת נגישות לפי ת"י 5568 / WCAG 2.1 AA, קישור דילוג לתוכן ופקדי התאמת נגישות מובנים (הגדלת גופן, ניגודיות גבוהה והפחתת אנימציות).',
      'הוספת מדיניות פרטיות מפורטת, מדיניות אבטחה והקשחת CSP, וכפתור איפוס העדפות מקומיות בלחיצה אחת.',
      'הוספת רישיון MIT, הצהרת קוד פתוח עם ייחוס מלא לחבילות, הגבלת אחריות ("AS IS") והבהרת סימני מסחר, כולל מסמכי LICENSE, PRIVACY.md, SECURITY.md ו-ACCESSIBILITY.md.',
    ],
  },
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
