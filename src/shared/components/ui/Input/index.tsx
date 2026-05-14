import React, { useId } from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  /**
   * Field-level error message. When provided (non-empty), the input is
   * rendered in the invalid visual state and the message is shown below.
   */
  error?: string;
  /**
   * Marks the input as invalid without rendering a field-level message.
   * Useful when the error is surfaced elsewhere (e.g. a form-level alert)
   * but the field should still reflect the invalid state visually and
   * for assistive technology.
   */
  invalid?: boolean;
  helperText?: string;
}

/**
 * Input component
 * A reusable input field with label, validation states and a11y wiring.
 */
export function Input({
  label,
  error,
  invalid,
  helperText,
  id,
  className = '',
  'aria-describedby': ariaDescribedBy,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const errorId = `${inputId}-error`;
  const helperId = `${inputId}-helper`;
  const isInvalid = Boolean(error) || Boolean(invalid);
  const describedBy =
    [error ? errorId : null, helperText && !error ? helperId : null, ariaDescribedBy]
      .filter(Boolean)
      .join(' ') || undefined;

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-[var(--text-primary)] mb-2"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        aria-invalid={isInvalid || undefined}
        aria-describedby={describedBy}
        className={`w-full px-3 py-2.5 bg-[var(--bg-surface)] text-[var(--text-primary)] border rounded-[var(--radius-md)] transition-all duration-200 focus:outline-none focus:ring-2 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed ${
          isInvalid
            ? 'border-[var(--danger)] focus:ring-[var(--danger)]'
            : 'border-[var(--border-default)] focus:ring-[var(--primary)]'
        } ${className}`}
        {...props}
      />
      {error && (
        <p id={errorId} className="mt-1 text-sm text-[var(--danger)]">
          {error}
        </p>
      )}
      {helperText && !error && (
        <p id={helperId} className="mt-1 text-sm text-[var(--text-muted)]">
          {helperText}
        </p>
      )}
    </div>
  );
}
