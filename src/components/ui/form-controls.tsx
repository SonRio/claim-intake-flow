import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react';

const baseField =
  'w-full rounded-xl border bg-surface px-3.5 py-2.5 text-fg placeholder:text-muted ' +
  'transition-colors focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent';

function borderClass(hasError: boolean): string {
  return hasError ? 'border-bad' : 'border-line';
}

/** Field wrapper: label, optional/required badge, the control, and an error. */
export function Field({
  label,
  htmlFor,
  error,
  optional,
  children,
}: {
  label: string;
  htmlFor?: string;
  error?: string;
  optional?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={htmlFor} className="flex items-center gap-2 text-sm font-medium text-fg-soft">
        {label}
        {optional && (
          <span className="rounded-full bg-line-soft px-2 py-0.5 text-[11px] font-normal text-muted">
            {optional}
          </span>
        )}
      </label>
      {children}
      {error && (
        <p role="alert" className="text-sm text-bad">
          {error}
        </p>
      )}
    </div>
  );
}

export function TextInput({
  hasError,
  className = '',
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { hasError?: boolean }) {
  return <input className={`${baseField} ${borderClass(!!hasError)} ${className}`} {...props} />;
}

export function TextArea({
  hasError,
  className = '',
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { hasError?: boolean }) {
  return (
    <textarea
      className={`${baseField} ${borderClass(!!hasError)} min-h-[88px] resize-y ${className}`}
      {...props}
    />
  );
}

export function Select({
  hasError,
  className = '',
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & { hasError?: boolean }) {
  return (
    <select className={`${baseField} ${borderClass(!!hasError)} ${className}`} {...props}>
      {children}
    </select>
  );
}

/** Accessible checkbox row with a clickable label. */
export function CheckboxRow({
  id,
  checked,
  onChange,
  label,
  hint,
}: {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  hint?: string;
}) {
  return (
    <label htmlFor={id} className="flex cursor-pointer items-start gap-3">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-5 w-5 shrink-0 accent-[rgb(var(--c-accent))]"
      />
      <span className="text-sm">
        <span className="font-medium text-fg">{label}</span>
        {hint && <span className="mt-0.5 block text-muted">{hint}</span>}
      </span>
    </label>
  );
}
