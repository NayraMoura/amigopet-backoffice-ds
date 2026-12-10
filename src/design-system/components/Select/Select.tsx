import * as RadixSelect from '@radix-ui/react-select';
import { Check, ChevronDown } from 'lucide-react';
import { useId } from 'react';
import { cn } from '../../utils/cn';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps {
  label?: string;
  'aria-label'?: string;
  placeholder?: string;
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  error?: string;
  className?: string;
}

export function Select({
  label,
  'aria-label': ariaLabel,
  placeholder = 'Selecione uma opção',
  options,
  value,
  defaultValue,
  onValueChange,
  disabled,
  error,
  className,
}: SelectProps) {
  const id = useId();

  return (
    <div className={cn('flex w-full flex-col gap-1.5', className)}>
      {label && (
        <label htmlFor={id} className="text-xs font-medium leading-4 text-text-primary">
          {label}
        </label>
      )}

      <RadixSelect.Root
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange}
        disabled={disabled}
      >
        <RadixSelect.Trigger
          id={id}
          aria-label={ariaLabel}
          aria-invalid={Boolean(error)}
          className={cn(
            'inline-flex h-9 w-full items-center justify-between rounded-sm border bg-bg-surface px-3 text-sm text-text-primary transition-colors cursor-pointer',
            'data-[placeholder]:text-text-muted',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-primary focus-visible:ring-offset-1 focus-visible:ring-offset-bg-canvas',
            'disabled:cursor-not-allowed disabled:opacity-50',
            error ? 'border-status-danger-text' : 'border-border-default'
          )}
        >
          <RadixSelect.Value placeholder={placeholder} />
          <RadixSelect.Icon asChild>
            <ChevronDown className="h-4 w-4 text-text-secondary" aria-hidden="true" />
          </RadixSelect.Icon>
        </RadixSelect.Trigger>

        <RadixSelect.Portal>
          <RadixSelect.Content
            position="popper"
            sideOffset={4}
            className="z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-sm border border-border-default bg-bg-surface p-1 text-text-primary shadow-md"
          >
            <RadixSelect.Viewport>
              {options.map((option) => (
                <RadixSelect.Item
                  key={option.value}
                  value={option.value}
                  className={cn(
                    'relative flex cursor-pointer select-none items-center rounded-sm py-2 pl-8 pr-3 text-sm outline-none',
                    'focus:bg-bg-subtle data-[state=checked]:font-medium data-[state=checked]:text-action-primary'
                  )}
                >
                  <span className="absolute left-2.5 flex h-4 w-4 items-center justify-center">
                    <RadixSelect.ItemIndicator>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </RadixSelect.ItemIndicator>
                  </span>
                  <RadixSelect.ItemText>{option.label}</RadixSelect.ItemText>
                </RadixSelect.Item>
              ))}
            </RadixSelect.Viewport>
          </RadixSelect.Content>
        </RadixSelect.Portal>
      </RadixSelect.Root>

      {error && (
        <p role="alert" className="text-xs text-status-danger-text">
          {error}
        </p>
      )}
    </div>
  );
}
