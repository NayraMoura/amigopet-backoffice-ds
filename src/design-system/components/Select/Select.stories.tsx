import type { Meta, StoryObj } from '@storybook/react-vite';
import { Select } from './Select';

const meta: Meta<typeof Select> = {
  title: 'Design System/Select',
  component: Select,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Select>;

export const DecisaoAprovacao: Story = {
  args: {
    label: 'Decisão da triagem',
    placeholder: 'Escolha o status do sitter',
    options: [
      { value: 'aprovado', label: 'Aprovar cadastro' },
      { value: 'ajustes', label: 'Solicitar ajustes' },
      { value: 'reprovado', label: 'Reprovar cadastro' },
    ],
  },
};

export const FiltroPeriodo: Story = {
  args: {
    label: 'Período',
    defaultValue: 'hoje',
    options: [
      { value: 'hoje', label: 'Hoje' },
      { value: '7d', label: 'Últimos 7 dias' },
      { value: '30d', label: 'Últimos 30 dias' },
    ],
  },
};
