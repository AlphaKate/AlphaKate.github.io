# AlphaKate Apps Hub — מרכז האפליקציות שלי

דף נחיתה מרכזי בעברית (`RTL`) בעיצוב **Google Material Design 3** (בפורמט תצוגות גוגל: תצוגת רשת, תצוגת רשימה ותפריט 9 הנקודות), המרכז את כל האפליקציות שבנית ב-GitHub Pages ומוכן מהיום הראשון להוספת אפליקציות משרתים חיצוניים.

---

## יכולות עיקריות
- **תצוגות בסגנון גוגל:**
  - **תצוגת רשת (Grid View):** כרטיסיות נקיות בסגנון Google Workspace / Drive.
  - **תצוגת רשימה (List View):** טבלה מסודרת עם גרסה, שרת מארח, קטגוריה ותאריך עדכון.
  - **תפריט 9 הנקודות (Quick Launcher):** פתיחה מהירה של כל האפליקציות הזמינות (מועדפים ראשונים).
- **חיפוש, סינון ומיון:** חיפוש מיידי (קיצור מקלדת `/`), סינון לפי שרת מארח (`GitHub Pages`, `שרת חיצוני`, ושרתים נוספים) ומועדפים (`localStorage`), ומצב בהיר/כהה.
- **מספר גרסה לכל אפליקציה + ניהול גרסה לדף הנחיתה עצמו:**
  - כל אפליקציה בקטלוג מציגה את מספר הגרסה שלה (`dir="ltr"`).
  - לדף הנחיתה עצמו יש מקור אמת יחיד ב-[`src/constants/version.ts`](src/constants/version.ts) המסונכרן עם [`package.json`](package.json) ועם [`CHANGELOG.md`](CHANGELOG.md), ומאומת בבדיקות האוטומטיות.

---

## הרצה ופיתוח מקומי

```bash
npm install
npm run dev
```

בדיקות ובנייה לייצור:

```bash
npm test
npm run build
npm run preview
```

> **טיפ ב-Windows PowerShell:** אם מדיניות ההרצה חוסמת את `npm.ps1`, הריצו `npm.cmd` (למשל `npm.cmd test`).

---

## איך מוסיפים אפליקציה משרת חיצוני (או מעדכנים גרסת אפליקציה)?

כל האפליקציות והשרתים מנוהלים בקובץ אחד: [`public/apps.json`](public/apps.json).
אפשר לערוך אותו מקומית או ישירות בממשק האתר של GitHub — הדחיפה לענף `main` תפעיל בדיקות ופריסה אוטומטית.

### דוגמה להוספת אפליקציה משרת חיצוני (למשל `MarketingContentApp`):
הוסיפו אובייקט חדש למערך `"apps"` בקובץ `public/apps.json`:

```json
{
  "id": "marketing-studio",
  "name": "סטודיו שיווק לעסק",
  "subtitle": "תכנון וייצור תוכן שיווקי שבועי לפייסבוק ואינסטגרם",
  "url": "https://your-external-server.example.com",
  "hostId": "external",
  "version": "0.1.0",
  "status": "active",
  "category": "שיווק ותוכן",
  "icon": "megaphone",
  "accentColor": "#9334e6",
  "updatedAt": "2026-12-01"
}
```

### טיפים להוספה:
- **שרת חדש מותאם אישית:** אפשר גם להוסיף אובייקט חדש למערך `"hosts"` (למשל `"id": "hetzner"` או `"id": "vercel"`) ושבב הסינון עבורו יופיע אוטומטית בראש העמוד.
- **אפליקציה שטרם עלתה לאוויר:** הגדירו `"status": "coming-soon"` ואפשר להשמיט את `"url"` (או להשאיר `""`) עד שהכתובת תהיה מוכנה.
- **בדיקת סנכרון מול התיקיות המקומיות:**
  ```bash
  npm run catalog:check-local
  ```

---

## קידום גרסה לדף הנחיתה עצמו (`Apps Hub`)

כדי לקדם את מספר הגרסה של דף הנחיתה בצורה מסונכרנת ב-`package.json`, ב-`src/constants/version.ts` וב-`CHANGELOG.md`:

```bash
npm run version:bump -- patch   # 1.0.0 -> 1.0.1
npm run version:bump -- minor   # 1.0.0 -> 1.1.0
npm run version:bump -- major   # 1.0.0 -> 2.0.0
```

לאחר מכן עדכנו את תיאור השינויים ב-`CHANGELOG.md` וב-`HUB_RELEASES` והריצו `npm test`.

---

## פריסה ב-GitHub Pages

המאגר כולל תהליך אוטומטי ב-[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) שרץ בכל Push לענף `main`:
1. מריץ את כל הבדיקות (`npm test`) — כולל אימות הסכמה של `public/apps.json` וסנכרון הגרסה.
2. בונה את האתר (`npm run build`).
3. מפרסם את `./dist` ל-GitHub Pages.

---

## נגישות, פרטיות, אבטחה וקוד פתוח

- [הצהרת נגישות (תקן ישראלי 5568 / WCAG 2.1 AA)](ACCESSIBILITY.md)
- [מדיניות פרטיות](PRIVACY.md)
- [מדיניות אבטחה](SECURITY.md)
- [רישיון קוד פתוח (MIT)](LICENSE)
