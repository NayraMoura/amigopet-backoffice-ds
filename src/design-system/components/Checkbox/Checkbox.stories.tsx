import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox } from './Checkbox';

const meta: Meta<typeof Checkbox> = {
  title: 'Design System/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

export const Default: Story = {
  args: {
    label: 'Documento de identidade validado',
    description: 'RG ou CNH legível e dentro da validade.',
  },
};

export const ChecklistDocumentos: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Checkbox label="Documento de identidade (RG/CNH)" defaultChecked />
      <Checkbox label="Comprovante de residência atualizado" defaultChecked />
      <Checkbox label="Certidão de antecedentes verificada" />
    </div>
  ),
};
