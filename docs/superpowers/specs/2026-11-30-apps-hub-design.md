# מסמך אפיון: AlphaKate Apps Hub

**תאריך:** 2026-11-30  
**סביבת עבודה:** `c:\Katy\GeminiCoding\AppsHub`  
**גרסה ראשונית:** `1.0.0` (`v1.0.0`)

---

## 1. מטרה ולמה עכשיו (Intent & Why)
לרכז תחת שער כניסה אחד, נקי ומהיר את כל אפליקציות ה-Web שבנית ומתארחות היום ב-GitHub Pages תחת `AlphaKate`, תוך תכנון מובנה מהיום הראשון להוספת אפליקציות משרתים חיצוניים בשלב הבא — בפורמט **תצוגות של גוגל**, עם **מספר גרסה ברור לכל אפליקציה** ו**ניהול גרסה מסודר לדף הנחיתה עצמו**.

---

## 2. מטרות, מה לא כלול וממה נימנע (Goals, Non-Goals, Anti-Goals)

### מטרות (Goals)
- **קטלוג מרכזי אחד (`public/apps.json`):** מחזיק את כל האפליקציות, הגרסאות והשרתים המארחים (GitHub Pages ושרתים חיצוניים בעתיד) ללא צורך בשינוי קוד כשמוסיפים שרת או אפליקציה חדשה.
- **תצוגות בסגנון גוגל (Material Design 3 / Google Workspace & Drive, עברית RTL):**
  - **סרגל עליון (Google App Bar):** שם ולוגו המרכז, שורת חיפוש מעוגלת (כולל קיצור מקלדת `/`), בורר תצוגה (**רשת ↔ רשימה**), כפתור **9 הנקודות** (Google Quick App Launcher), החלפת מצב **בהיר/כהה**, ותג **גרסת דף הנחיתה** לחיץ (`vX.Y.Z`, `LTR`).
  - **שבבי סינון ומיון (Filter Chips & Sort):** `הכל`, `מועדפים` (נשמרים ב-`localStorage`), ושבב דינמי לכל שרת שמוגדר ב-`apps.json` (`GitHub Pages`, `שרת חיצוני`, וכל שרת חדש בעתיד), בתוספת מיון לפי סדר הקטלוג / א'-ת' / תאריך עדכון / שרת.
  - **תצוגת רשת (Google Drive Grid / Cards):** כרטיסיות Material 3 נקיות עם אייקון צבעוני, שם, תיאור קצר, תג גרסה (`LTR`), תג שרת מארח, תג סטטוס (כאשר אינו `active`), כוכב מועדפים, כפתור פתיחה ישיר, וקישור משני למאגר GitHub (כשקיים).
  - **תצוגת רשימה (Google Drive List View):** שורות טבלה קומפקטיות עם שם ותיאור, גרסה (`LTR`), שרת מארח, קטגוריה, תאריך עדכון אחרון, כוכב מועדפים וכפתור פתיחה.
  - **תפריט 9 הנקודות (Quick Launcher):** חלונית צפה קלאסית בסגנון Google Workspace המציגה את האפליקציות הזמינות לפתיחה (מועדפים ראשונים) עם אייקון, שם קצר וגרסה לפתיחה בלחיצה אחת.
- **ניהול גרסה מסודר לדף הנחיתה עצמו:**
  - מקור אמת יחיד `src/constants/version.ts` (`HUB_VERSION`, בפורמט SemVer `X.Y.Z`, מוצג `vX.Y.Z` ב-`LTR`) המסונכרן עם `package.json` ו-`CHANGELOG.md`.
  - תג הגרסה מוצג קבוע בראש הדף; לחיצה עליו פותחת חלונית **"אודות והיסטוריית גרסאות"**.
  - סקריפט `npm run version:bump -- patch|minor|major` שמעדכן אטומית את שלושת הקבצים יחד.
  - בדיקות אוטומטיות (Vitest) שמוודאות בכל בנייה ו-CI שסנכרון הגרסה ו-`public/apps.json` תקינים.
- **PWA ואבטחה:** מותאם להתקנה על מסך הבית באייפון ובמחשב (אייקוני PNG אמיתיים ל-iOS + `manifest.json` יחסי), מדיניות CSP מחמירה, אפס מעקב חיצוני, ו-`target="_blank" rel="noopener noreferrer"` לכל קישור חיצוני.
- **פרסום בענן:** מאגר GitHub ציבורי תחת `AlphaKate` עם CI/CD ב-GitHub Actions (`.github/workflows/deploy.yml`).

### מה לא כלול בגרסה 1.0.0 (Non-Goals)
- ללא שרת צד-אחורי, מסד נתונים או התחברות משתמשים.
- ללא שליפה חיה מ-GitHub API בזמן ריצה (נבחרה גישת הקטלוג המרכזי `apps.json`).
- ללא מסך עריכה מובנה בתוך הדפדפן (עדכון אפליקציות מתבצע ב-`public/apps.json` מקומית או ישירות בממשק GitHub, ומפעיל פריסה אוטומטית).
- ללא שינוי בקוד של 4 האפליקציות הקיימות.

### ממה נימנע (Anti-Goals)
- הכנסת רשימת האפליקציות בקוד קשיח (Hardcoded) במקום טעינה מ-`public/apps.json`.
- שבירה של נתיבים בפריסה בשורש הדומיין (`https://alphakate.github.io/`) או בתת-נתיב (`https://alphakate.github.io/AppsHub/`).
- אי-התאמה שקטה בין מספר הגרסה המוצג בממשק לבין `package.json` ו-`CHANGELOG.md`.
- שיבוש תצוגת מספרי גרסה (`v1.8.0`, `001.003.000`) בתוך טקסט RTL.
- פתיחת קישורים מפרוטוקולים לא בטוחים (`javascript:`, `data:`) מתוך ה-JSON.

---

## 3. אילוצים ותשתית (Constraints)
- **מיקום הפרויקט:** `c:\Katy\GeminiCoding\AppsHub` (מאגר Git חדש על ענף `main`).
- **פריסה:** GitHub Pages דרך `.github/workflows/deploy.yml` (Node 20 → `npm ci` → `npm test` → `npm run build` → פריסה של `./dist`).
- **נתיבים וטעינה:** `base: './'` ב-Vite וטעינת `./apps.json` עם `{ cache: 'no-cache' }` כך ששינויים בקטלוג משתקפים מיד לאחר פריסה.
- **שפה וטיפוגרפיה:** עברית RTL (`lang="he" dir="rtl"`), גופני `Assistant` / `Heebo` וגופן `Roboto Mono` למספרי גרסה.
- **אבטחה:** תג `Content-Security-Policy` מחמיר (`default-src 'self'`, `script-src 'self'`, `style-src 'self' 'unsafe-inline' https://fonts.googleapis.com`, `font-src 'self' https://fonts.gstatic.com data:`, `img-src 'self' data:`, `connect-src 'self'`, `object-src 'none'`, `base-uri 'self'`).

---

## 4. גישות שנשקלו והבחירה (Approaches)
1. **גישה א' (נבחרה):** React 18 + TypeScript + Tailwind CSS + Vite + `public/apps.json`. תואמת לסטאק ול-GitHub Actions שכבר עובדים ב-`MyDailyGoalListProc` וב-`Mom70PartyApp`, מאפשרת תצוגות Google Material 3 עשירות, בדיקות סכמה וגרסה אוטומטיות, ופריסה אוטומטית גם בעריכת `apps.json` ישירות ב-GitHub. *פשרה:* כולל שלב build אוטומטי ב-CI.
2. **גישה ב' (נדחתה):** HTML/CSS/JS נקי ללא build. פשוטה יותר בתלויות, אך פחות נוחה לתחזוקה, לבדיקות אוטומטיות ולהרחבת תצוגות.
3. **גישה ג' (נדחתה ל-v1):** כמו א' + מסך עריכת קטלוג מובנה בדפדפן. מוסיפה מורכבות של ניהול טיוטות מקומיות מול הקובץ המפורסם.

---

## 5. מבנה הקטלוג (`public/apps.json`) והנתונים ההתחלתיים
- **שדות עליונים:** `schemaVersion` (`1`), `updatedAt` (`YYYY-MM-DD`), `hosts` (מערך `{ id, label, color, description? }`), ו-`apps`.
- **שדות לכל אפליקציה:** `id`, `name`, `subtitle`, `url?`, `repoUrl?`, `hostId`, `version`, `status` (`active` | `beta` | `coming-soon`), `category`, `icon`, `accentColor`, `updatedAt`.
- **חוזה `coming-soon`:**
  - עבור `active` ו-`beta`, השדה `url` הוא חובה (`http:` או `https:`).
  - עבור `coming-soon`, השדה `url` הוא אופציונלי (יכול להיות חסר או `""`, אך אם סופק חייב להיות `http:` / `https:` תקין).
  - אפליקציית `coming-soon` ללא `url` מציגה כפתור פתיחה מושבת ("בקרוב") ואינה מופיעה בתפריט 9 הנקודות. אם יש לה `url`, היא נפתחת כתצוגה מקדימה ("תצוגה מקדימה ↗").
- **אפליקציות פתיחה (GitHub Pages):**
  1. **DocScanner Web** (`doc-scanner`) — `https://alphakate.github.io/DocScannerWeb/` — גרסה `1.6.0` — `2026-11-23`
  2. **Mom v7.0** (`mom-70-party`) — `https://alphakate.github.io/Mom70PartyApp/` — גרסה `001.003.000` — `2026-11-25`
  3. **יומי & התפתחות** (`daily-process`) — `https://alphakate.github.io/daily-process/` — גרסה `v1.7.1` — `2026-11-30`
  4. **Playlist Studio** (`playlist-studio`) — `https://alphakate.github.io/playlist-studio/` — גרסה `v1.8.0` — `2026-11-29`
- **שרתים מוגדרים מראש:** `github-pages` (`GitHub Pages`) ו-`external` (`שרת חיצוני`, ריק בהתחלה עם הודעת הדרכה ברורה).
- **כלי עזר מקומי (לפיתוח בלבד):** `npm run catalog:check-local` סורק את תיקיות האפליקציות השכנות ומתריע על פער גרסאות מול `public/apps.json`.

---

## 6. החלטות יישום שהושארו למפתח (Left to the Builder)
חלוקת רכיבי React, הגדרות Tailwind ופלטת צבעי Material 3 (בהיר וכהה), מיפוי אייקוני Lucide וברירת המחדל, יצירת אייקוני PNG ל-PWA, קבצי בדיקות Vitest, ותיעוד `README.md`.
