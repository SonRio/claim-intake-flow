import { useRef, useState } from 'react';
import type { DocumentKey, UploadedFile } from '../../types';
import { validateFile, formatFileSize } from '../../lib/file-validation';
import { ALLOWED_EXTENSIONS } from '../../data/claim-config';
import { useI18n } from '../../i18n/i18n-context';

const ACCEPT = ALLOWED_EXTENSIONS.map((e) => `.${e}`).join(',');

/** One document slot: drop target / file picker with type+size validation, a
 *  simulated upload-progress bar, and an uploaded-state row with remove. */
export function DocumentSlot({
  docKey,
  required,
  value,
  onChange,
}: {
  docKey: DocumentKey;
  required: boolean;
  value?: UploadedFile;
  onChange: (file: UploadedFile | null) => void;
}) {
  const { t } = useI18n();
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState<number | null>(null);

  function handleFile(file: File | undefined) {
    if (!file) return;
    const fail = validateFile(file);
    if (fail) {
      setError(fail === 'type' ? t.errors.errFileType : t.errors.errFileSize);
      return;
    }
    setError(null);
    // Simulate an upload with a short progress animation (mock submission).
    setProgress(0);
    const meta: UploadedFile = { name: file.name, size: file.size, type: file.type };
    const timer = setInterval(() => {
      setProgress((p) => {
        const nextVal = (p ?? 0) + 20;
        if (nextVal >= 100) {
          clearInterval(timer);
          setProgress(null);
          onChange(meta);
          return null;
        }
        return nextVal;
      });
    }, 80);
  }

  const badge = required ? (
    <span className="rounded-full bg-bad/10 px-2 py-0.5 text-[11px] font-semibold text-bad">
      {t.required}
    </span>
  ) : (
    <span className="rounded-full bg-line-soft px-2 py-0.5 text-[11px] text-muted">
      {t.optional}
    </span>
  );

  return (
    <div className="rounded-2xl border border-line bg-surface p-3.5">
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-sm font-semibold text-fg">{t.documentNames[docKey]}</span>
        {badge}
      </div>

      {value ? (
        <div className="flex items-center justify-between gap-3 rounded-xl bg-accent-soft px-3 py-2">
          <span className="min-w-0 flex-1 truncate text-sm text-fg" title={value.name}>
            ✓ {value.name}
            <span className="ml-2 text-muted">{formatFileSize(value.size)}</span>
          </span>
          <button
            type="button"
            onClick={() => onChange(null)}
            className="shrink-0 text-sm font-medium text-bad hover:underline"
          >
            {t.remove}
          </button>
        </div>
      ) : progress !== null ? (
        <div className="space-y-1.5 px-1 py-2">
          <p className="text-xs text-muted">{t.uploading}</p>
          <div className="h-2 overflow-hidden rounded-full bg-line-soft">
            <div
              className="h-full rounded-full bg-accent transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex w-full flex-col items-center gap-1 rounded-xl border border-dashed border-line py-4 text-center transition-colors hover:border-accent hover:bg-accent-soft/40"
        >
          <span className="text-sm font-medium text-fg-soft">{t.uploadPrompt}</span>
          <span className="text-xs text-muted">{t.uploadHint}</span>
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={ACCEPT}
        className="sr-only"
        onChange={(e) => {
          handleFile(e.target.files?.[0]);
          e.target.value = '';
        }}
      />

      {error && (
        <p role="alert" className="mt-2 text-sm text-bad">
          {error}
        </p>
      )}
    </div>
  );
}
