import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from './Input';

const meta: Meta<typeof Input> = {
  title: 'Design System/Input',
  component: Input,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: {
    label: 'Buscar no backoffice',
    placeholder: 'Buscar pedido, sitter ou tutor',
  },
};

export const WithHint: Story = {
  args: {
    label: 'Observação da revisão',
    placeholder: 'Ex: Comprovante de residência ilegível',
    hint: 'Esta mensagem será enviada ao sitter por e-mail.',
  },
};

export const WithError: Story = {
  args: {
    label: 'Motivo da reprovação',
    placeholder: 'Descreva a pendência encontrada',
    error: 'Informe o motivo antes de reprovar o cadastro.',
  },
};
