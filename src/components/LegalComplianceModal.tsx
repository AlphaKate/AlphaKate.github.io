import { useEffect, useState } from 'react';
import {
  Accessibility,
  CheckCircle2,
  Code2,
  ExternalLink,
  Lock,
  RotateCcw,
  Scale,
  Shield,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  COMPLIANCE_UPDATED_AT,
  ISSUES_URL,
  OPEN_SOURCE_PACKAGES,
  REPO_URL,
  SECURITY_ADVISORY_URL,
  type LegalTab,
} from '../constants/legal';
import type { FontScale } from '../types/catalog';
import { STORAGE_KEY } from '../utils/storage';

interface LegalComplianceModalProps {
  open: boolean;
  initialTab: LegalTab;
  onClose: () => void;
  fontScale: FontScale;
  onFontScaleChange: (scale: FontScale) => void;
  highContrast: boolean;
  onToggleHighContrast: () => void;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
  onResetLocalData: () => void;
}

const TABS: Array<{ id: LegalTab; label: string; Icon: typeof Accessibility }> = [
  { id: 'accessibility', label: 'נגישות', Icon: Accessibility },
  { id: 'privacy', label: 'פרטיות', Icon: Lock },
  { id: 'security', label: 'אבטחה', Icon: ShieldCheck },
  { id: 'opensource', label: 'קוד פתוח ומשפטי', Icon: Scale },
];

const FONT_SCALE_OPTIONS: Array<{ id: FontScale; label: string; hint: string }> = [
  { id: 'normal', label: 'רגיל', hint: '100%' },
  { id: 'large', label: 'גדול', hint: '112.5%' },
  { id: 'xlarge', label: 'ענק', hint: '125%' },
];

export function LegalComplianceModal({
  open,
  initialTab,
  onClose,
  fontScale,
  onFontScaleChange,
  highContrast,
  onToggleHighContrast,
  reducedMotion,
  onToggleReducedMotion,
  onResetLocalData,
}: LegalComplianceModalProps) {
  const [activeTab, setActiveTab] = useState<LegalTab>(initialTab);
  const [resetConfirmed, setResetConfirmed] = useState(false);

  useEffect(() => {
    if (open) {
      setActiveTab(initialTab);
      setResetConfirmed(false);
    }
  }, [open, initialTab]);

  useEffect(() => {
    if (!open) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  function handleResetClick() {
    onResetLocalData();
    setResetConfirmed(true);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 backdrop-blur-sm sm:p-4"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-[28px] border border-[#dadce0] dark:border-[#3c4043] bg-white dark:bg-[#1e1f20] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#e0e3e7] dark:border-[#2e3033] bg-[#f8fafd] dark:bg-[#1a1b1d] px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#edf2fa] dark:bg-[#004a77] text-[#0b57d0] dark:text-[#c2e7ff]">
              <Shield className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2
                id="legal-modal-title"
                className="text-lg font-semibold text-[#1f1f1f] dark:text-[#e3e3e3]"
              >
                נגישות, פרטיות, אבטחה ומשפטי
              </h2>
              <p className="text-xs text-[#5f6368] dark:text-[#9aa0a6]">
                עמידה בתקנים, הגנת פרטיות ורישיונות קוד פתוח · עודכן:{' '}
                <span dir="ltr" className="font-mono">
                  {COMPLIANCE_UPDATED_AT}
                </span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="סגור חלונית נגישות ומידע משפטי"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#5f6368] hover:bg-black/5 dark:text-[#9aa0a6] dark:hover:bg-white/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tab Strip */}
        <div
          role="tablist"
          aria-label="קטגוריות מידע ותקנים"
          className="flex flex-wrap gap-1.5 border-b border-[#e0e3e7] dark:border-[#2e3033] bg-[#f8fafd]/70 dark:bg-[#1a1b1d]/70 px-6 py-2.5"
        >
          {TABS.map(({ id, label, Icon }) => {
            const selected = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  selected
                    ? 'bg-[#c2e7ff] text-[#001d35] dark:bg-[#004a77] dark:text-[#c2e7ff]'
                    : 'text-[#444746] hover:bg-[#e9eef6] dark:text-[#c4c7c5] dark:hover:bg-[#282a2c]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 space-y-4 overflow-y-auto p-6 text-sm leading-6 text-[#3c4043] dark:text-[#c4c7c5]">
          {activeTab === 'accessibility' && (
            <div className="space-y-5" role="tabpanel" aria-label="נגישות">
              {/* Interactive A11y Controls */}
              <section className="rounded-2xl border border-[#d3e3fd] dark:border-[#3c4043] bg-[#f8fafd] dark:bg-[#131314] p-4">
                <h3 className="text-sm font-semibold text-[#1f1f1f] dark:text-[#e3e3e3]">
                  התאמות נגישות מיידיות בדף
                </h3>
                <div className="mt-3 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#444746] dark:text-[#c4c7c5]">
                      גודל גופן
                    </span>
                    <div className="inline-flex rounded-full border border-[#c4c7c5] dark:border-[#3c4043] bg-white dark:bg-[#1e1f20] p-0.5">
                      {FONT_SCALE_OPTIONS.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={fontScale === opt.id}
                          onClick={() => onFontScaleChange(opt.id)}
                          className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                            fontScale === opt.id
                              ? 'bg-[#c2e7ff] text-[#001d35] dark:bg-[#004a77] dark:text-[#c2e7ff]'
                              : 'text-[#444746] hover:bg-[#f0f4f9] dark:text-[#c4c7c5] dark:hover:bg-[#282a2c]'
                          }`}
                        >
                          {opt.label} ({opt.hint})
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-[#e0e3e7] dark:border-[#2e3033] pt-3">
                    <div>
                      <p className="text-xs font-medium text-[#1f1f1f] dark:text-[#e3e3e3]">
                        ניגודיות גבוהה
                      </p>
                      <p className="text-[11px] text-[#5f6368] dark:text-[#9aa0a6]">
                        מחדד גבולות, טקסטים ומסגרות מיקוד במצב בהיר וכהה
                      </p>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={highContrast}
                      onClick={onToggleHighContrast}
                      className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-colors ${
                        highContrast
                          ? 'bg-[#1a73e8] text-white dark:bg-[#8ab4f8] dark:text-[#062e6f]'
                          : 'border border-[#c4c7c5] dark:border-[#3c4043] bg-white dark:bg-[#1e1f20] text-[#444746] dark:text-[#c4c7c5]'
                      }`}
                    >
                      {highContrast ? 'פעיל' : 'כבוי'}
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-[#e0e3e7] dark:border-[#2e3033] pt-3">
                    <div>
                      <p className="text-xs font-medium text-[#1f1f1f] dark:text-[#e3e3e3]">
                        הפחתת אנימציות ותנועה
                      </p>
                      <p className="text-[11px] text-[#5f6368] dark:text-[#9aa0a6]">
                        מכבה מעברים והנפשות בממשק (נתמך גם דרך הגדרת המערכת)
                      </p>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={reducedMotion}
                      onClick={onToggleReducedMotion}
                      className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-colors ${
                        reducedMotion
                          ? 'bg-[#1a73e8] text-white dark:bg-[#8ab4f8] dark:text-[#062e6f]'
                          : 'border border-[#c4c7c5] dark:border-[#3c4043] bg-white dark:bg-[#1e1f20] text-[#444746] dark:text-[#c4c7c5]'
                      }`}
                    >
                      {reducedMotion ? 'פעיל' : 'כבוי'}
                    </button>
                  </div>
                </div>
              </section>

              {/* Accessibility Statement */}
              <section className="space-y-2.5">
                <h3 className="text-sm font-semibold text-[#1f1f1f] dark:text-[#e3e3e3]">
                  הצהרת נגישות — תקן ישראלי 5568 ו-WCAG 2.1 AA
                </h3>
                <p className="text-xs leading-5">
                  אתר <strong>AlphaKate Apps Hub</strong> פותח מתוך מחויבות להנגיש את חוויית השימוש לכלל
                  המשתמשות והמשתמשים, בהתאם להנחיות <strong>תקן ישראלי 5568 (ת&quot;י 5568)</strong>{' '}
                  ולהנחיות הבינלאומיות <strong>W3C WCAG 2.1 ברמה AA</strong>.
                </p>
                <ul className="list-disc space-y-1.5 pr-5 text-xs leading-5">
                  <li>
                    <strong>ניווט במקלדת וקורא מסך:</strong> תמיכה מלאה ב-Tab, קישור &quot;דלג לתוכן
                    הראשי&quot;, קיצור <kbd className="rounded border px-1 font-mono">/</kbd> למיקוד מהיר
                    בחיפוש, מקש <kbd className="rounded border px-1 font-mono">Esc</kbd> לסגירת
                    חלוניות, מסגרות מיקוד ברורות והכרזות <code dir="ltr">aria-live</code>.
                  </li>
                  <li>
                    <strong>כיווניות ומספרים:</strong> תמיכה מלאה בעברית RTL עם בידוד{' '}
                    <code dir="ltr">dir=&quot;ltr&quot;</code> למספרי גרסה ותאריכים למניעת היפוך טקסט.
                  </li>
                  <li>
                    <strong>תחולה ואפליקציות חיצוניות:</strong> הצהרה זו חלה על דף הנחיתה עצמו בלבד.
                    כל אפליקציה חיצונית הנפתחת מהקטלוג מנהלת את נגישותה באופן עצמאי.
                  </li>
                </ul>
                <p className="text-xs">
                  נתקלת בבעיית נגישות או יש לך הצעה לשיפור? ניתן לפתוח פנייה ישירה בעמוד הפרויקט:{' '}
                  <a
                    href={ISSUES_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#0b57d0] dark:text-[#a8c7fa] underline"
                  >
                    <span>דיווח נגישות ב-GitHub</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </p>
              </section>
            </div>
          )}

          {activeTab === 'privacy' && (
            <div className="space-y-4" role="tabpanel" aria-label="פרטיות">
              <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/70 dark:bg-emerald-950/30 p-4">
                <Lock className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-emerald-950 dark:text-emerald-200">
                    ללא שרת אחורי, ללא איסוף מידע וללא מעקב
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-emerald-900/90 dark:text-emerald-300/90">
                    דף הנחיתה הוא יישום סטטי מלא בצד הלקוח (Client-Side) המתארח ב-GitHub Pages. איננו
                    אוספים פרטים מזהים, לא משתמשים בעוגיות מעקב, ולא מפעילים כלי אנליטיקה או פרסום.
                  </p>
                </div>
              </div>

              <div className="space-y-2 text-xs leading-5">
                <h4 className="text-sm font-semibold text-[#1f1f1f] dark:text-[#e3e3e3]">
                  אחסון מקומי בדפדפן בלבד
                </h4>
                <p>
                  ההעדפות שלך (סוג תצוגה, מצב בהיר/כהה, מיון, מועדפים והגדרות נגישות) נשמרות אך ורק
                  במכשירך תחת המפתח{' '}
                  <code dir="ltr" className="rounded bg-[#f0f4f9] dark:bg-[#282a2c] px-1.5 py-0.5 font-mono">
                    {STORAGE_KEY}
                  </code>{' '}
                  ואינן נשלחות לשום שרת.
                </p>

                <h4 className="pt-2 text-sm font-semibold text-[#1f1f1f] dark:text-[#e3e3e3]">
                  שירותים וקישורים חיצוניים
                </h4>
                <ul className="list-disc space-y-1 pr-5">
                  <li>
                    <strong>Google Fonts:</strong> טעינת גופני <code dir="ltr">Assistant</code>,{' '}
                    <code dir="ltr">Heebo</code> ו-<code dir="ltr">Roboto Mono</code> לצורך תצוגה.
                  </li>
                  <li>
                    <strong>אפליקציות מקושרות:</strong> לחיצה על &quot;פתח&quot; מעבירה אותך
                    לאפליקציות נפרדות (ב-GitHub Pages או בשרתים חיצוניים), שלכל אחת מהן מדיניות פרטיות
                    משלה.
                  </li>
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e0e3e7] dark:border-[#3c4043] bg-[#f8fafd] dark:bg-[#131314] p-4">
                <div>
                  <p className="text-xs font-semibold text-[#1f1f1f] dark:text-[#e3e3e3]">
                    מחיקת נתונים מקומיים
                  </p>
                  <p className="text-[11px] text-[#5f6368] dark:text-[#9aa0a6]">
                    איפוס המועדפים, התצוגה והגדרות הנגישות השמורות בדפדפן
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleResetClick}
                  className="inline-flex items-center gap-1.5 rounded-full border border-red-200 dark:border-red-900/60 bg-white dark:bg-[#1e1f20] px-3.5 py-1.5 text-xs font-semibold text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>אפס ומחק העדפות מקומיות</span>
                </button>
              </div>

              {resetConfirmed && (
                <p
                  role="status"
                  className="flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400"
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>ההעדפות המקומיות אופסו ונמחקו בהצלחה.</span>
                </p>
              )}
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-4" role="tabpanel" aria-label="אבטחה">
              <div className="space-y-2.5 text-xs leading-5">
                <h3 className="text-sm font-semibold text-[#1f1f1f] dark:text-[#e3e3e3]">
                  מנגנוני ההגנה והאבטחה באתר
                </h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1a73e8] dark:text-[#a8c7fa]" aria-hidden="true" />
                    <span>
                      <strong>מדיניות CSP מחמירה:</strong> הגבלת מקורות קוד ל-<code dir="ltr">&apos;self&apos;</code>{' '}
                      בלבד, חסימת סקריפטים מוטמעים, <code dir="ltr">object-src &apos;none&apos;</code>{' '}
                      ו-<code dir="ltr">form-action &apos;none&apos;</code> למניעת XSS והזרקות.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1a73e8] dark:text-[#a8c7fa]" aria-hidden="true" />
                    <span>
                      <strong>סינון קישורים ובדיקות CI אוטומטיות:</strong> כל כתובת URL בקטלוג{' '}
                      <code dir="ltr">apps.json</code> מאומתת לפרוטוקולי <code dir="ltr">http/https</code>{' '}
                      בלבד (חסימת <code dir="ltr">javascript:</code> ו-<code dir="ltr">data:</code>), ונבדקת
                      אוטומטית לפני כל פריסה.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1a73e8] dark:text-[#a8c7fa]" aria-hidden="true" />
                    <span>
                      <strong>הגנת קישורים חיצוניים ובידוד דפדפן:</strong> כל הקישורים החיצוניים נפתחים עם{' '}
                      <code dir="ltr">rel=&quot;noopener noreferrer&quot;</code>, בתוספת{' '}
                      <code dir="ltr">X-Content-Type-Options: nosniff</code> ומדיניות Referrer מוקשחת.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1a73e8] dark:text-[#a8c7fa]" aria-hidden="true" />
                    <span>
                      <strong>ללא סודות או הרשאות:</strong> האתר אינו מאחסן מפתחות API, סיסמאות או
                      טוקנים של משתמשים.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-[#e0e3e7] dark:border-[#3c4043] bg-[#f8fafd] dark:bg-[#131314] p-4 text-xs leading-5">
                <p className="font-semibold text-[#1f1f1f] dark:text-[#e3e3e3]">
                  דיווח אחראי על חולשות אבטחה
                </p>
                <p className="mt-1">
                  במקרה של חשד לבעיית אבטחה, יש לדווח באופן פרטי דרך ערוץ GitHub Security Advisories:
                </p>
                <a
                  href={SECURITY_ADVISORY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 font-medium text-[#0b57d0] dark:text-[#a8c7fa] underline"
                >
                  <span>דיווח אבטחה פרטי ב-GitHub</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          )}

          {activeTab === 'opensource' && (
            <div className="space-y-4" role="tabpanel" aria-label="קוד פתוח ומשפטי">
              {/* Disclaimer & Legal Protection */}
              <section className="space-y-2 rounded-2xl border border-[#e0e3e7] dark:border-[#3c4043] bg-[#f8fafd] dark:bg-[#131314] p-4 text-xs leading-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[#1f1f1f] dark:text-[#e3e3e3]">
                    תנאי שימוש, הגבלת אחריות ורישיון MIT
                  </h3>
                  <a
                    href={`${REPO_URL}/blob/main/LICENSE`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#0b57d0] dark:text-[#a8c7fa] underline"
                  >
                    <span dir="ltr">MIT License</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
                <ul className="list-disc space-y-1.5 pr-5">
                  <li>
                    <strong>שימוש &quot;כמות שהוא&quot; (AS IS):</strong> האפליקציה מסופקת לשימוש
                    חופשי בקוד פתוח תחת רישיון MIT, ללא כל אחריות או התחייבות מפורשת או משתמעת
                    לזמינות רציפה או להתאמה למטרה מסוימת.
                  </li>
                  <li>
                    <strong>הגבלת אחריות:</strong> היוצרת אינה אחראית לכל נזק ישיר או עקיף העלול
                    לנבוע משימוש באתר או מאי-זמינותו.
                  </li>
                  <li>
                    <strong>קישורים ושרתים חיצוניים:</strong> האפליקציות המקושרות מהקטלוג (ב-GitHub
                    Pages או בשרתים חיצוניים) פועלות באחריותן הבלעדית ואינן תחת פיקוח מתמיד של דף
                    הנחיתה.
                  </li>
                  <li>
                    <strong>סימני מסחר:</strong> השמות <span dir="ltr">Google</span>,{' '}
                    <span dir="ltr">Material Design</span>, <span dir="ltr">GitHub</span> ו-
                    <span dir="ltr">Spotify</span> שייכים לבעליהם החוקיים. עיצוב האתר שואב השראה
                    מסגנון תצוגות Google ואינו קשור רשמית או ממומן על ידה.
                  </li>
                </ul>
              </section>

              {/* Open Source Packages */}
              <section className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <Code2 className="h-4 w-4 text-[#0b57d0] dark:text-[#a8c7fa]" aria-hidden="true" />
                  <h3 className="text-sm font-semibold text-[#1f1f1f] dark:text-[#e3e3e3]">
                    חבילות קוד פתוח בשימוש הפרויקט
                  </h3>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {OPEN_SOURCE_PACKAGES.map((pkg) => (
                    <div
                      key={pkg.packageName}
                      className="flex items-start justify-between gap-2 rounded-2xl border border-[#e0e3e7] dark:border-[#3c4043] bg-[#f8fafd] dark:bg-[#131314] p-3"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-xs font-semibold text-[#1f1f1f] dark:text-[#e3e3e3]">
                            {pkg.name}
                          </span>
                          <span dir="ltr" className="font-mono text-[10px] text-[#5f6368] dark:text-[#9aa0a6]">
                            {pkg.version}
                          </span>
                          <span
                            dir="ltr"
                            className="rounded bg-[#edf2fa] dark:bg-[#282a2c] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#0b57d0] dark:text-[#a8c7fa]"
                          >
                            {pkg.license}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] leading-4 text-[#5f6368] dark:text-[#9aa0a6]">
                          {pkg.purpose}
                        </p>
                      </div>
                      <a
                        href={pkg.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`אתר הפרויקט של ${pkg.name}`}
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#5f6368] hover:bg-black/5 dark:text-[#9aa0a6] dark:hover:bg-white/10"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-[#e0e3e7] dark:border-[#2e3033] bg-[#f8fafd] dark:bg-[#1a1b1d] px-6 py-3">
          <span className="text-xs text-[#5f6368] dark:text-[#9aa0a6]" dir="ltr">
            © 2026 AlphaKate · MIT License
          </span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-[#1a73e8] px-5 py-1.5 text-xs font-semibold text-white hover:bg-[#1557b0] dark:bg-[#8ab4f8] dark:text-[#062e6f] dark:hover:bg-[#a8c7fa] transition-colors"
          >
            סגור
          </button>
        </div>
      </div>
    </div>
  );
}
