import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../utils/cn';

export type AlertVariant = 'success' | 'warning' | 'danger' | 'info';

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  variant?: AlertVariant;
  title: string;
  description?: string;
  icon?: ReactNode;
}

const variantClasses: Record<AlertVariant, string> = {
  success: 'bg-status-success-bg text-status-success-text',
  warning: 'bg-status-warning-bg text-status-warning-text',
  danger: 'bg-status-danger-bg text-status-danger-text',
  info: 'bg-status-info-bg text-status-info-text',
};

export function Alert({
  className,
  variant = 'info',
  title,
  description,
  icon,
  children,
  ...props
}: AlertProps) {
  const role = variant === 'danger' || variant === 'warning' ? 'alert' : 'status';

  return (
    <div
      role={role}
      className={cn(
        'flex items-start gap-3 rounded-sm p-3 text-sm',
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {icon && (
        <span className="mt-0.5 shrink-0" aria-hidden="true">
          {icon}
        </span>
      )}
      <div className="flex flex-col gap-0.5">
        <p className="font-semibold leading-5">{title}</p>
        {description && <p className="text-xs opacity-90 leading-4">{description}</p>}
        {children}
      </div>
    </div>
  );
}
