import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '../Badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './Card';

const meta: Meta<typeof Card> = {
  title: 'Design System/Card',
  component: Card,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Card>;

export const KpiExample: Story = {
  render: () => (
    <div className="grid max-w-md grid-cols-2 gap-4">
      <Card>
        <CardHeader>
          <CardDescription>Agendamentos hoje</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-bold text-text-primary">42</p>
          <p className="mt-1 text-xs text-text-secondary">8 aguardando aceite do sitter</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardDescription>Ocorrências abertas</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-bold text-text-primary">03</p>
          <div className="mt-1.5">
            <Badge variant="danger">1 sem responsável</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  ),
};

export const SectionContainer: Story = {
  render: () => (
    <Card className="max-w-lg">
      <CardHeader>
        <CardTitle>Fila de aprovação de sitters</CardTitle>
        <CardDescription>Documentos e antecedentes aguardando revisão</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-text-secondary">Conteúdo da tabela ou lista entra aqui.</p>
      </CardContent>
    </Card>
  ),
};
