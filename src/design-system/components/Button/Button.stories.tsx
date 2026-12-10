import type { Meta, StoryObj } from '@storybook/react-vite';
import { Check, Download } from 'lucide-react';
import { Button } from './Button';

const meta: Meta<typeof Button> = {
  title: 'Design System/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['filled', 'outline', 'ghost'] },
    tone: { control: 'select', options: ['brand', 'neutral'] },
    size: { control: 'select', options: ['sm', 'md'] },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const BrandFilled: Story = {
  args: { children: 'Revisar', variant: 'filled', tone: 'brand' },
};

export const NeutralOutline: Story = {
  args: { children: 'Abrir', variant: 'outline', tone: 'neutral' },
};

export const WithIcon: Story = {
  render: () => (
    <div className="flex gap-3">
      <Button variant="filled" tone="brand">
        <Check className="h-4 w-4" aria-hidden="true" />
        Aprovar sitter
      </Button>
      <Button variant="outline" tone="neutral">
        <Download className="h-4 w-4" aria-hidden="true" />
        Exportar
      </Button>
    </div>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex gap-3">
        <Button variant="filled" tone="brand">
          Filled Brand
        </Button>
        <Button variant="outline" tone="brand">
          Outline Brand
        </Button>
        <Button variant="ghost" tone="brand">
          Ghost Brand
        </Button>
      </div>
      <div className="flex gap-3">
        <Button variant="filled" tone="neutral">
          Filled Neutral
        </Button>
        <Button variant="outline" tone="neutral">
          Outline Neutral
        </Button>
        <Button variant="ghost" tone="neutral">
          Ghost Neutral
        </Button>
      </div>
    </div>
  ),
};
