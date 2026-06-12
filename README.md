# Claims Intake Wizard

A **bilingual (English / Tiếng Việt)**, five-step insurance claim submission
wizard. The form adapts to the claim type — outpatient, inpatient, and dental
each ask for different fields and documents — with ICD-10 autocomplete, document
upload with validation, a review step, and full keyboard support. All
client-side, no backend.

**Live demo:** https://sonrio.github.io/claim-intake-flow/

---

## Why this exists

Members submit claims through a multi-step form. A well-designed intake form
adapts to the claim type, validates as it goes, and never loses the member's
work — reducing back-and-forth and speeding up processing.

Built as a submission for an AI engineering challenge. This README documents the
**decisions and trade-offs**, not just how to run it.

## Running locally

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # 43 unit tests (Vitest)
npm run build      # type-check + production build to dist/
npm run preview    # serve the production build
```

Requires Node 18+.

## The five steps

1. **Claim type** — Outpatient / Inpatient / Dental. The choice drives every
   later step (fields + required documents).
2. **Member & policy** — pre-filled from mock data (editable): name, policy
   number, member ID, date of birth, plus an optional dependent selector.
3. **Diagnosis & treatment** — free-text diagnosis, **ICD-10 autocomplete** over
   120 codes, treatment date (single for OP/dental, **date range** for inpatient
   with auto length-of-stay), provider name with suggestions, and — for
   inpatient — admission reason.
4. **Documents** — required vs optional slots **per claim type**, file-type and
   size validation (PDF/JPG/PNG, ≤ 10 MB), an upload progress indicator, and a
   block on proceeding while required docs are missing.
5. **Review & submit** — a full summary with per-section **Edit** jumps, an
   accuracy-confirm checkbox, and a mock submit (logs the payload to the console
   and shows a success screen with a reference number).

## Conditional logic, in one place

Every claim-type difference flows from one source of truth,
`src/data/claim-config.ts`:

- `CLAIM_DOCUMENTS` — required/optional documents per type. The **dental
  treatment plan** is conditionally required only when "major dental" is ticked.
- `isDateRange` — inpatient captures admission + discharge dates (and auto
  length-of-stay); others capture a single date.
- File rules (allowed types, 10 MB cap).

The Step 3/4 forms, the validators, and the review summary all read this config,
so requirements can never drift between the form, validation, and the summary.

## Key design decisions

**Pure logic, thin UI.** The brain of the wizard is a set of pure functions —
`validation.ts` (per-step validators → error map), `document-requirements.ts`
(which docs are required given type + flags), `icd10-search.ts` (ranked
autocomplete), `length-of-stay.ts`, `file-validation.ts`. None touch React, so
all 43 tests run without rendering a component, and the UI is just a renderer.

**Reducer + context for state, no form library.** Form state lives in one
reducer (`hooks/wizard-context.tsx`) and is **persisted to sessionStorage**, so
back/forward navigation and even a full refresh never lose data. With pure
validators already in place, a form library (react-hook-form, Formik) would add
weight for little gain at five steps. Errors are shown only after a blocked
"Next" press, so the form doesn't shout before the user has tried to proceed.

**ICD-10 autocomplete without a dependency.** 120 codes filter instantly with a
small ranked substring search (code-prefix > code-substring > description), full
keyboard navigation (↑/↓/Enter/Esc), and outside-click close. A fuzzy-search
library would be heavier and less predictable at this scale.

**Provider input via native `<datalist>`.** The provider field needs free text
*with* suggestions — exactly what `<datalist>` gives for free, accessibly, with
zero custom code.

**Mock upload, real validation.** Files are validated (type + size) for real;
the upload itself is simulated with a short progress animation and only
serialisable metadata (name/size/type) is stored — enough for the review summary
and a mock submission, and safe to persist to sessionStorage.

**Keyboard-first.** The step area is a `<form>`, so Enter advances (or submits on
the last step); the ICD-10 combobox intercepts Enter to select. Tab order is
natural, the progress stepper is clickable to any visited step, and errors use
`role="alert"`.

**Bilingual EN/VI + theming, like the sibling projects.** UI strings live in a
typed dictionary (`i18n/strings.ts`); a tiny context swaps languages. Light/dark
is one set of CSS variables toggled by a `.dark` class — the whole UI re-themes
with zero `dark:` duplication. Both choices persist and apply before first paint.

**Where I deliberately stopped.** No real upload backend, no router, no state
library, no auth. Depth here is in the conditional logic, validation edge cases,
accessibility, and no-data-loss UX — not architecture.

## Project structure

```
src/
├── types.ts                     # domain model (ClaimType, WizardData, …)
├── data/
│   ├── claim-config.ts          # conditional logic: docs per type + file rules
│   ├── icd10-codes.ts           # 120 ICD-10 codes
│   └── mock-data.ts             # member, dependents, provider suggestions
├── lib/                         # pure, fully unit-tested core
│   ├── validation.ts            # per-step validators → error map
│   ├── document-requirements.ts # required docs given type + flags
│   ├── icd10-search.ts          # ranked autocomplete filter
│   ├── length-of-stay.ts        # inpatient bed-day calc
│   ├── file-validation.ts       # type/size checks + size formatting
│   └── initial-data.ts          # pre-filled wizard state factory
├── hooks/
│   ├── wizard-context.tsx       # reducer + sessionStorage persistence
│   ├── use-step-errors.ts       # localized errors after a blocked Next
│   └── use-theme.ts             # light/dark + localStorage
├── i18n/                        # typed EN/VI strings + provider
├── components/
│   ├── top-bar.tsx · progress-stepper.tsx · wizard-shell.tsx · wizard-nav.tsx
│   ├── ui/                      # form-controls, icd10-autocomplete
│   └── steps/                   # one component per step + document-slot + success
└── App.tsx
```

## Tech stack

Vite · React 18 · TypeScript (strict) · Tailwind CSS (CSS-variable theming) ·
Vitest. Type set in **Bricolage Grotesque** + **Hanken Grotesk**. No runtime
dependencies beyond React.

## Testing

```bash
npm test   # 43 tests
```

- `validation.test.ts` — every step's rules, including inpatient date-range and
  dependent conditionals, and the future-DOB guard.
- `document-requirements.test.ts` — required/optional per type, major-dental
  conditional, and the missing-docs gate.
- `icd10-search.test.ts` — ranking, case-insensitivity, no-match, limit, and the
  ≥ 100-code dataset guarantee.
- `length-of-stay.test.ts` — inclusive bed-days, boundaries, invalid ranges.
- `file-validation.test.ts` — type/size rules, the 10 MB boundary, extension
  fallback.

## Deployment

A GitHub Actions workflow (`.github/workflows/deploy.yml`) runs the tests,
builds, and publishes `dist/` to GitHub Pages on every push to `main`. The Vite
`base` is relative, so the same build also works at a host root or `file://`.

## Time spent

~4–5 hours: ~1h on the data model + conditional config, ~1.5h on the pure logic
and its tests, ~2h on the five step components, autocomplete, and upload UX,
~0.5h on theming, the bilingual layer, and deployment.
