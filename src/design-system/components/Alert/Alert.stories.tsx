import type { Meta, StoryObj } from '@storybook/react-vite';
import { AlertCircle, CheckCircle2, Clock, Info } from 'lucide-react';
import { Alert } from './Alert';

const meta: Meta<typeof Alert> = {
  title: 'Design System/Alert',
  component: Alert,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['success', 'warning', 'danger', 'info'] },
  },
};

export default meta;
type Story = StoryObj<typeof Alert>;

export const Danger: Story = {
  args: {
    variant: 'danger',
    title: 'Pagamento recusado',
    description: 'Pedido #1042 · cartão sem limite',
  },
};

export const BackofficeFeed: Story = {
  render: () => (
    <div className="flex max-w-sm flex-col gap-3">
      <Alert
        variant="danger"
        title="Pagamento recusado"
        description="Pedido #1042 · cartão sem limite"
        icon={<AlertCircle className="h-4 w-4" />}
      />
      <Alert
        variant="warning"
        title="Sitter sem resposta"
        description="Pedido #1047 aguarda aceite há 6 h"
        icon={<Clock className="h-4 w-4" />}
      />
      <Alert
        variant="info"
        title="Repasse agendado"
        description="5 repasses saem amanhã às 09h"
        icon={<Info className="h-4 w-4" />}
      />
      <Alert
        variant="success"
        title="Cadastro aprovado"
        description="Rafael Mota já pode receber pedidos"
        icon={<CheckCircle2 className="h-4 w-4" />}
      />
    </div>
  ),
};
