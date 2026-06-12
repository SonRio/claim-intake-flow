import { useI18n } from '../i18n/i18n-context';
import { LANG_LABEL } from '../i18n/strings';
import { useTheme } from '../hooks/use-theme';

/** App header: brand mark on the left, language + theme toggles on the right. */
export function TopBar() {
  const { t, lang, toggleLang } = useI18n();
  const { theme, toggle } = useTheme();

  const iconBtn =
    'grid h-9 w-9 place-items-center rounded-xl border border-line bg-surface text-fg-soft ' +
    'transition-colors hover:border-accent hover:text-accent';

  return (
    <header className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-2.5">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent text-accent-fg shadow-glow">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M5 7h14M5 12h14M5 17h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </span>
        <div className="leading-tight">
          <p className="font-display text-base font-bold text-fg">{t.brand}</p>
          <p className="text-xs text-muted">{t.tagline}</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={toggleLang}
          className={`${iconBtn} w-auto px-3 text-sm font-semibold`}
          aria-label={t.toggleLanguage}
        >
          {LANG_LABEL[lang]}
        </button>
        <button
          type="button"
          onClick={toggle}
          className={iconBtn}
          aria-label={theme === 'dark' ? t.toLight : t.toDark}
        >
          {theme === 'dark' ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
              <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
              <path
                d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
}
