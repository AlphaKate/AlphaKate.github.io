# מדיניות אבטחה / Security Policy — AlphaKate Apps Hub

_עודכן לאחרונה: 2026-12-01_

## גרסאות נתמכות / Supported Versions

| Branch / Target | Supported |
| --- | --- |
| `main` (`https://alphakate.github.io/`) | ✅ נתמך / Supported |

## דיווח על חולשת אבטחה / Reporting a Vulnerability

אם מצאת בעיית אבטחה ב-**AlphaKate Apps Hub**, נא לדווח באופן פרטי ולא בפתיחת Issue ציבורי:
- **GitHub Security Advisories:** https://github.com/AlphaKate/AlphaKate.github.io/security/advisories/new

If you discover a security vulnerability, please report it privately via GitHub Security Advisories at the link above with clear reproduction steps and impact details.

---

## ארכיטקטורת אבטחה והגנה (Security Architecture)

**AlphaKate Apps Hub** פועל כיישום סטטי מלא בצד הלקוח (Client-Side SPA) ללא מסד נתונים, ללא אימות משתמשים, וללא מפתחות API או סודות בקוד:

1. **מדיניות אבטחת תוכן מחמירה (Content Security Policy):**
   - נאכפת בתג `<meta http-equiv="Content-Security-Policy">` עם:
     - `default-src 'self'`
     - `script-src 'self'` (חסימת הרצת סקריפטים חיצוניים או Inline)
     - `object-src 'none'`
     - `base-uri 'self'`
     - `form-action 'none'`
2. **כותרות הגנת דפדפן:**
   - `X-Content-Type-Options: nosniff` למניעת MIME sniffing.
   - `Referrer-Policy: strict-origin-when-cross-origin` להגנה על פרטי ניווט.
   - `Cache-Control: no-cache, no-store, must-revalidate` להבטחת קבלת קובץ קטלוג וגרסה עדכניים.
3. **סינון קישורים ובדיקות CI אוטומטיות:**
   - כל כתובת URL בקטלוג [`public/apps.json`](public/apps.json) עוברת בדיקת `isSafeHttpUrl` המאפשרת פרוטוקול `http:` או `https:` בלבד וחוסמת סכמות מסוכנות כמו `javascript:` ו-`data:`.
   - כל הקישורים החיצוניים נפתחים עם `target="_blank" rel="noopener noreferrer"` למניעת מתקפות Tabnabbing.
   - כל שינוי נבדק אוטומטית לפני פריסה באמצעות `npm test` (בדיקות יחידה ואימות סכמת הקטלוג ב-GitHub Actions).
4. **ללא סודות או הרשאות רגישות:**
   - האפליקציה אינה שומרת סודות, טוקנים או פרטי התחברות ב-`localStorage` או בקוד המקור.
