import { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  hint?: string;
  id: string;
};

export function TextField({ label, hint, id, ...props }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="label">
        {label}
      </label>
      <input id={id} className="input" {...props} />
      {hint && <p className="mt-1 text-xs text-stone-500">{hint}</p>}
    </div>
  );
}

type AreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  hint?: string;
};

export function TextArea({ label, hint, id, ...props }: AreaProps) {
  return (
    <div>
      <label htmlFor={id} className="label">
        {label}
      </label>
      <textarea id={id} className="input min-h-[96px] resize-y" {...props} />
      {hint && <p className="mt-1 text-xs text-stone-500">{hint}</p>}
    </div>
  );
}

export function TagInput({
  label,
  tags,
  onChange,
  placeholder,
}: {
  label: string;
  tags: string[];
  onChange: (tags: string[]) => void;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="label">{label}</label>
      <div className="flex flex-wrap gap-2 rounded-lg border border-stone-300 bg-white p-2 focus-within:border-stone-900 focus-within:ring-2 focus-within:ring-stone-900/10">
        {tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1 rounded-md bg-stone-100 px-2 py-1 text-xs font-medium text-stone-700"
          >
            {tag}
            <button
              type="button"
              aria-label={`Remove ${tag}`}
              className="text-stone-400 hover:text-stone-700"
              onClick={() => onChange(tags.filter((t) => t !== tag))}
            >
              ×
            </button>
          </span>
        ))}
        <input
          className="min-w-[8rem] flex-1 border-0 bg-transparent p-1 text-sm focus:outline-none"
          placeholder={placeholder ?? 'Type and press Enter'}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && e.currentTarget.value.trim()) {
              e.preventDefault();
              const v = e.currentTarget.value.trim();
              if (!tags.includes(v)) onChange([...tags, v]);
              e.currentTarget.value = '';
            }
          }}
        />
      </div>
    </div>
  );
}
