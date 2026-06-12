import { CLAIM_TYPES } from '../../types';
import { useI18n } from '../../i18n/i18n-context';
import { useWizard } from '../../hooks/wizard-context';

/** Step 1 — pick a claim type. The choice drives the fields and documents
 *  required in every later step. Selecting auto-advances feel is avoided so the
 *  user can change their mind; "Continue" moves on. */
export function StepClaimType() {
  const { t } = useI18n();
  const { data, update } = useWizard();

  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {CLAIM_TYPES.map((type) => {
        const selected = data.claimType === type;
        return (
          <button
            key={type}
            type="button"
            onClick={() => update({ claimType: type })}
            aria-pressed={selected}
            className={`flex flex-col items-start gap-2 rounded-2xl border p-4 text-left transition-all ${
              selected
                ? 'border-accent bg-accent-soft shadow-glow'
                : 'border-line bg-surface hover:border-accent/50 hover:shadow-soft'
            }`}
          >
            <span
              className={`grid h-10 w-10 place-items-center rounded-xl ${
                selected ? 'bg-accent text-accent-fg' : 'bg-line-soft text-fg-soft'
              }`}
            >
              <ClaimIcon type={type} />
            </span>
            <span className="font-display text-lg font-bold text-fg">
              {t.claimTypeNames[type]}
            </span>
            <span className="text-sm text-muted">{t.claimTypeDesc[type]}</span>
          </button>
        );
      })}
    </div>
  );
}

function ClaimIcon({ type }: { type: string }) {
  const common = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none' } as const;
  if (type === 'INPATIENT')
    return (
      <svg {...common} aria-hidden>
        <path d="M4 20V8h16v12M4 14h16M9 14V11h6v3" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    );
  if (type === 'DENTAL')
    return (
      <svg {...common} aria-hidden>
        <path
          d="M12 3c-3 0-5 1.5-5 4 0 4 1 13 2.5 13S11 16 12 16s1 4 2.5 4S17 11 17 7c0-2.5-2-4-5-4z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    );
  return (
    <svg {...common} aria-hidden>
      <path d="M12 7v10M7 12h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
