import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from 'react';

interface FormFieldProps {
  label: string;
  children: ReactNode;
  layout?: 'stack' | 'inline';
  error?: string;
}

export function FormField({
  label,
  children,
  layout = 'stack',
  error,
}: FormFieldProps) {
  if (layout === 'inline') {
    return (
      <label className="flex items-center justify-between gap-3">
        <span className="min-w-0 flex-1 text-xs font-semibold uppercase tracking-wide text-gray-600">
          {label}
        </span>
        <div className="min-w-0 flex-1 space-y-1">
          {children}
          {error ? <p className="text-xs text-red-600">{error}</p> : null}
        </div>
      </label>
    );
  }

  return (
    <label className="block space-y-1.5">
      <span className="text-xs font-semibold uppercase tracking-wide text-gray-600">
        {label}
      </span>
      {children}
      {error ? <p className="text-xs text-red-600">{error}</p> : null}
    </label>
  );
}

const inputClassName =
  'w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-500 focus:ring-1 focus:ring-gray-400';

const inputErrorClassName =
  'border-red-500 focus:border-red-500 focus:ring-red-400';

export function TextInput({
  hasError = false,
  className = '',
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { hasError?: boolean }) {
  return (
    <input
      className={`${inputClassName} ${hasError ? inputErrorClassName : ''} ${className}`}
      aria-invalid={hasError || undefined}
      {...props}
    />
  );
}

export function TextArea({
  hasError = false,
  className = '',
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { hasError?: boolean }) {
  return (
    <textarea
      className={`${inputClassName} min-h-24 resize-y ${hasError ? inputErrorClassName : ''} ${className}`}
      aria-invalid={hasError || undefined}
      {...props}
    />
  );
}

export function SelectInput(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={inputClassName} {...props} />;
}

export function ColorInput({
  className = '',
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      type="color"
      className={`h-10 w-full max-w-[100px] shrink-0 cursor-pointer rounded-md border border-gray-300 bg-white p-1 ${className}`}
      {...props}
    />
  );
}
