import { useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Input,
  Select,
} from '../../design-system';
import { sitterStatusBadge, type SitterItem, type SitterStatus } from './mockData';

interface SitterReviewModalProps {
  sitter: SitterItem;
  onClose: () => void;
  onSave: (sitterId: string, newStatus: SitterStatus, note: string) => void;
}

export function SitterReviewModal({ sitter, onClose, onSave }: SitterReviewModalProps) {
  const [docIdentity, setDocIdentity] = useState(true);
  const [docAddress, setDocAddress] = useState(sitter.docsCount !== '1 de 3');
  const [docBackground, setDocBackground] = useState(sitter.docsCount === '3 de 3');
  const [decision, setDecision] = useState<SitterStatus>(sitter.status);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(event: FormEvent) {
    event.preventDefault();

    if ((decision === 'Reprovado' || decision === 'Ajustes solicitados') && !note.trim()) {
      setError('Informe a justificativa ou o ajuste necessário antes de salvar.');
      return;
    }

    setError('');
    onSave(sitter.id, decision, note.trim());
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="review-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
    >
      <Card className="w-full max-w-lg shadow-lg">
        <CardHeader className="flex-row items-start justify-between gap-4 border-b border-border-default pb-4">
          <div>
            <div className="flex items-center gap-2">
              <CardTitle id="review-modal-title">Revisão de Sitter</CardTitle>
              <Badge variant={sitterStatusBadge[sitter.status]}>{sitter.status}</Badge>
            </div>
            <CardDescription className="mt-1">
              {sitter.name} · {sitter.location}
            </CardDescription>
          </div>
          <Button
            variant="ghost"
            tone="neutral"
            size="sm"
            onClick={onClose}
            aria-label="Fechar modal de revisão"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </Button>
        </CardHeader>

        <CardContent className="pt-5">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <fieldset className="flex flex-col gap-3">
              <legend className="mb-1 text-xs font-semibold uppercase tracking-wide text-text-secondary">
                Checklist de documentos ({sitter.docsCount})
              </legend>
              <Checkbox
                label="Documento de identidade (RG/CNH)"
                description="Foto legível e dentro do prazo de validade."
                checked={docIdentity}
                onCheckedChange={setDocIdentity}
              />
              <Checkbox
                label="Comprovante de residência atualizado"
                description="Emitido nos últimos 90 dias no nome do sitter."
                checked={docAddress}
                onCheckedChange={setDocAddress}
              />
              <Checkbox
                label="Certidão de antecedentes verificada"
                description="Consulta validada sem pendências."
                checked={docBackground}
                onCheckedChange={setDocBackground}
              />
            </fieldset>

            <Select
              label="Decisão da triagem"
              value={decision}
              onValueChange={(value) => {
                setDecision(value as SitterStatus);
                if (error) setError('');
              }}
              options={[
                { value: 'Aprovado', label: 'Aprovar cadastro' },
                { value: 'Ajustes solicitados', label: 'Solicitar ajustes' },
                { value: 'Reprovado', label: 'Reprovar cadastro' },
                { value: 'Pendente', label: 'Manter pendente' },
              ]}
            />

            <Input
              label="Observação para o histórico"
              placeholder="Ex: Documentação conferida ou pendência identificada"
              hint="Obrigatório ao solicitar ajustes ou reprovar o cadastro."
              value={note}
              onChange={(e) => {
                setNote(e.target.value);
                if (error) setError('');
              }}
              error={error}
            />

            <div className="flex justify-end gap-2 border-t border-border-default pt-4">
              <Button variant="outline" tone="neutral" onClick={onClose}>
                Cancelar
              </Button>
              <Button type="submit" variant="filled" tone="brand">
                Salvar decisão
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
