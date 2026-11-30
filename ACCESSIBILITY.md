# הצהרת נגישות / Accessibility Statement — AlphaKate Apps Hub

_עודכן לאחרונה: 2026-12-01_

## עברית — מחויבות לתקן ישראלי 5568 ו-WCAG 2.1 AA

**AlphaKate Apps Hub** תוכנן ונבנה תוך הקפדה על נגישות לכלל המשתמשות והמשתמשים, בהתאם להנחיות **תקן ישראלי 5568 (ת"י 5568)** לנגישות תכנים באינטרנט ולהנחיות **W3C WCAG 2.1 ברמה AA**.

### התאמות הנגישות המיושמות באתר
- **שפה וכיווניות סמנטית:** מבנה HTML5 תקני (`lang="he" dir="rtl"`), היררכיית כותרות ברורה ואזורי ציון (`header`, `main`, `footer`, `role="dialog"`, `role="tablist"`).
- **ניווט מלא במקלדת:** מעבר בין כל הרכיבים באמצעות `Tab` / `Shift+Tab`, דילוג מהיר לתוכן הראשי (`דלג לתוכן הראשי`), קיצור מקלדת `/` למיקוד מיידי בשדה החיפוש, ומקש `Escape` לסגירת תפריטים וחלוניות.
- **סימון מיקוד ברור (`Focus Visible`):** מסגרת מיקוד בולטת וברורה לכל כפתור, קישור ושדה בעת ניווט במקלדת.
- **הודעות לקורא מסך (`ARIA Live`):** תיאורי `aria-label`, `aria-pressed`, `aria-expanded` ועדכון דינמי של כמות האפליקציות המוצגות לאחר סינון או חיפוש.
- **פקדי התאמת נגישות מובנים באתר** (לחיצה על סמל הנגישות בסרגל העליון או בקישור בתחתית העמוד):
  - **גודל גופן:** רגיל (`100%`), גדול (`112.5%`) או ענק (`125%`).
  - **ניגודיות גבוהה:** חיזוק גבולות, טקסטים וניגודיות במצב בהיר וכהה.
  - **הפחתת אנימציות:** כיבוי מעברים והנפשות (ובתמיכה אוטומטית בהעדפת המערכת `prefers-reduced-motion`).
- **כיוון מספרים וגרסאות:** סימון מפורש של מספרי גרסה ותאריכים עם `dir="ltr"` למניעת שיבוש קריאה בטקסט RTL.

### תחולת ההצהרה והחרגה לאפליקציות חיצוניות
הצהרה זו חלה על דף הנחיתה **AlphaKate Apps Hub** (`https://alphakate.github.io/`) בלבד. כל אפליקציה חיצונית הנפתחת דרך הקטלוג (ב-GitHub Pages או בשרתים חיצוניים) עומדת בפני עצמה ומנהלת את רמת הנגישות שלה בנפרד.

### פנייה ומשוב בנושאי נגישות
נשמח לקבל כל הערה, הצעה לשיפור או דיווח על בעיית נגישות דרך עמוד הפרויקט ב-GitHub:
- **דיווח ומשוב:** https://github.com/AlphaKate/AlphaKate.github.io/issues

---

## English Summary

**AlphaKate Apps Hub** targets conformance with **Israeli Standard 5568** and **W3C WCAG 2.1 Level AA**. Key implemented features include semantic RTL HTML5 landmarks, a Skip-to-Content link, complete keyboard navigation (`/` search shortcut, `Escape` modal dismissal, visible focus rings), screen-reader `aria-live` status announcements, and built-in persisted controls for Font Scaling (`100%` / `112.5%` / `125%`), High Contrast mode, and Reduced Motion. Accessibility issues may be reported at https://github.com/AlphaKate/AlphaKate.github.io/issues.
