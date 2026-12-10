import { forwardRef, type InputHTMLAttributes, useId } from 'react';
import { cn } from '../../utils/cn';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, hint, error, id, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const messageId = `${inputId}-message`;

    return (
      <div className="flex w-full flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-xs font-medium leading-4 text-text-primary">
            {label}
          </label>
        )}

        <input
          ref={ref}
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={error || hint ? messageId : undefined}
          className={cn(
            'h-9 w-full rounded-sm border bg-bg-surface px-3 text-sm text-text-primary transition-colors',
            'placeholder:text-text-muted',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-primary focus-visible:ring-offset-1 focus-visible:ring-offset-bg-canvas',
            'disabled:cursor-not-allowed disabled:opacity-50',
            error ? 'border-status-danger-text' : 'border-border-default',
            className
          )}
          {...props}
        />

        {error ? (
          <p id={messageId} role="alert" className="text-xs text-status-danger-text">
            {error}
          </p>
        ) : hint ? (
          <p id={messageId} className="text-xs text-text-secondary">
            {hint}
          </p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = 'Input';
