import { type ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '../../utils/cn';

export type ButtonVariant = 'filled' | 'outline' | 'ghost';
export type ButtonTone = 'brand' | 'neutral';
export type ButtonSize = 'sm' | 'md';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  tone?: ButtonTone;
  size?: ButtonSize;
}

const variantClasses: Record<ButtonVariant, Record<ButtonTone, string>> = {
  filled: {
    brand:
      'bg-action-primary text-text-on-brand hover:bg-action-primary-hover border border-transparent',
    neutral: 'bg-text-primary text-bg-surface hover:opacity-90 border border-transparent',
  },
  outline: {
    brand:
      'bg-transparent text-action-primary border border-action-primary hover:bg-bg-brand-subtle',
    neutral: 'bg-bg-surface text-text-primary border border-border-default hover:bg-bg-subtle',
  },
  ghost: {
    brand: 'bg-transparent text-action-primary hover:bg-bg-brand-subtle border border-transparent',
    neutral:
      'bg-transparent text-text-secondary hover:bg-bg-subtle hover:text-text-primary border border-transparent',
  },
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-xs gap-1.5',
  md: 'h-9 px-3.5 text-sm gap-2',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant = 'filled', tone = 'brand', size = 'md', type = 'button', ...props },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          'inline-flex items-center justify-center rounded-sm font-medium transition-colors cursor-pointer',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-canvas',
          'disabled:pointer-events-none disabled:opacity-50',
          variantClasses[variant][tone],
          sizeClasses[size],
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';
