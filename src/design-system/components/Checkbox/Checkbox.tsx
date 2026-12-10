import * as RadixCheckbox from '@radix-ui/react-checkbox';
import { Check } from 'lucide-react';
import { useId } from 'react';
import { cn } from '../../utils/cn';

export interface CheckboxProps {
  label: string;
  description?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
}

export function Checkbox({
  label,
  description,
  checked,
  defaultChecked,
  onCheckedChange,
  disabled,
  className,
}: CheckboxProps) {
  const id = useId();

  return (
    <div className={cn('flex items-start gap-2.5', className)}>
      <RadixCheckbox.Root
        id={id}
        checked={checked}
        defaultChecked={defaultChecked}
        onCheckedChange={(state) => onCheckedChange?.(state === true)}
        disabled={disabled}
        className={cn(
          'mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border border-border-default bg-bg-surface transition-colors cursor-pointer',
          'data-[state=checked]:border-action-primary data-[state=checked]:bg-action-primary data-[state=checked]:text-text-on-brand',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-primary focus-visible:ring-offset-1 focus-visible:ring-offset-bg-canvas',
          'disabled:cursor-not-allowed disabled:opacity-50'
        )}
      >
        <RadixCheckbox.Indicator>
          <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
        </RadixCheckbox.Indicator>
      </RadixCheckbox.Root>

      <div className="flex flex-col gap-0.5">
        <label
          htmlFor={id}
          className={cn(
            'text-sm font-medium leading-5 text-text-primary cursor-pointer',
            disabled && 'cursor-not-allowed opacity-50'
          )}
        >
          {label}
        </label>
        {description && <p className="text-xs leading-4 text-text-secondary">{description}</p>}
      </div>
    </div>
  );
}
