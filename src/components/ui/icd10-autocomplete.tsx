import { useEffect, useMemo, useRef, useState } from 'react';
import { searchIcd10, findIcd10 } from '../../lib/icd10-search';
import { useI18n } from '../../i18n/i18n-context';
import { TextInput } from './form-controls';

/**
 * ICD-10 code autocomplete. Filters 120 codes as the user types (code- and
 * description-aware ranking), with full keyboard support: ↑/↓ to move, Enter to
 * select, Esc to close. Selecting commits the code; the chosen description is
 * shown beneath the input.
 */
export function Icd10Autocomplete({
  value,
  onSelect,
  hasError,
}: {
  value: string;
  onSelect: (code: string) => void;
  hasError?: boolean;
}) {
  const { t } = useI18n();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const boxRef = useRef<HTMLDivElement>(null);

  const selected = useMemo(() => findIcd10(value), [value]);
  const results = useMemo(() => (open ? searchIcd10(query) : []), [query, open]);

  // Close on outside click.
  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  function commit(code: string) {
    onSelect(code);
    setQuery('');
    setOpen(false);
    setActive(0);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (!open && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      setOpen(true);
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && results[active]) {
      e.preventDefault();
      commit(results[active].code);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  }

  return (
    <div ref={boxRef} className="relative">
      <TextInput
        type="text"
        role="combobox"
        aria-expanded={open}
        aria-controls="icd10-listbox"
        autoComplete="off"
        hasError={hasError}
        placeholder={t.icd10Placeholder}
        value={open ? query : selected ? `${selected.code} — ${selected.description}` : query}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
          setActive(0);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={onKeyDown}
      />

      {!open && selected && (
        <p className="mt-1 text-xs text-muted">
          {selected.code} · {selected.description}
        </p>
      )}

      {open && query.trim() && (
        <ul
          id="icd10-listbox"
          role="listbox"
          className="absolute z-20 mt-1 max-h-72 w-full overflow-auto rounded-xl border border-line bg-elevated py-1 shadow-lift"
        >
          {results.length === 0 && (
            <li className="px-3.5 py-2 text-sm text-muted">{t.icd10NoMatch}</li>
          )}
          {results.map((item, i) => (
            <li key={item.code} role="option" aria-selected={i === active}>
              <button
                type="button"
                onMouseEnter={() => setActive(i)}
                onClick={() => commit(item.code)}
                className={`flex w-full flex-col items-start gap-0.5 px-3.5 py-2 text-left text-sm ${
                  i === active ? 'bg-accent-soft' : ''
                }`}
              >
                <span className="font-semibold text-fg">{item.code}</span>
                <span className="text-muted">{item.description}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
