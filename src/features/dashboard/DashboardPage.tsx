import { useMemo, useState } from 'react';
import {
  AlertCircle,
  CalendarCheck2,
  CheckCircle2,
  Clock,
  Download,
  Info,
  LayoutDashboard,
  ListChecks,
  MessageSquare,
  Moon,
  PawPrint,
  Sun,
  UserRoundCheck,
  WalletCards,
} from 'lucide-react';
import {
  Alert,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Select,
  cn,
  useTheme,
} from '../../design-system';
import {
  bookingStatusBadge,
  initialBookings,
  initialSitters,
  paymentStatusBadge,
  sitterStatusBadge,
  type BookingStatus,
  type SitterItem,
  type SitterStatus,
} from './mockData';
import { SitterReviewModal } from './SitterReviewModal';

const navItems = [
  { label: 'Visão geral', icon: LayoutDashboard, active: true },
  { label: 'Agendamentos', icon: CalendarCheck2, active: false },
  { label: 'Sitters', icon: UserRoundCheck, active: false },
  { label: 'Tutores e pets', icon: PawPrint, active: false },
  { label: 'Pagamentos', icon: WalletCards, active: false },
  { label: 'Ocorrências', icon: MessageSquare, active: false },
  { label: 'Registro de atividades', icon: ListChecks, active: false },
];

type BookingFilter = 'Todos' | BookingStatus;

export function DashboardPage() {
  const { theme, toggleTheme } = useTheme();
  const [sitters, setSitters] = useState<SitterItem[]>(initialSitters);
  const [search, setSearch] = useState('');
  const [period, setPeriod] = useState('hoje');
  const [bookingFilter, setBookingFilter] = useState<BookingFilter>('Todos');
  const [selectedSitter, setSelectedSitter] = useState<SitterItem | null>(null);
  const [feedback, setFeedback] = useState<{ title: string; description: string } | null>(null);

  const pendingSittersCount = sitters.filter((s) => s.status === 'Pendente').length;

  const filteredBookings = useMemo(() => {
    return initialBookings.filter((item) => {
      const matchesTab = bookingFilter === 'Todos' || item.status === bookingFilter;
      const query = search.trim().toLowerCase();
      const matchesSearch =
        !query ||
        item.id.toLowerCase().includes(query) ||
        item.tutorPet.toLowerCase().includes(query) ||
        item.sitter.toLowerCase().includes(query);
      return matchesTab && matchesSearch;
    });
  }, [bookingFilter, search]);

  const filteredSitters = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return sitters;
    return sitters.filter(
      (s) => s.name.toLowerCase().includes(query) || s.location.toLowerCase().includes(query)
    );
  }, [sitters, search]);

  function handleSaveReview(sitterId: string, newStatus: SitterStatus, note: string) {
    const target = sitters.find((s) => s.id === sitterId);
    setSitters((prev) => prev.map((s) => (s.id === sitterId ? { ...s, status: newStatus } : s)));
    setSelectedSitter(null);
    setFeedback({
      title: `Revisão salva: ${target?.name ?? 'Sitter'} → ${newStatus}`,
      description: note || 'Status atualizado na fila de aprovação.',
    });
  }

  const filterTabs: { label: string; value: BookingFilter; count: number }[] = [
    { label: 'Todos', value: 'Todos', count: initialBookings.length },
    {
      label: 'Solicitados',
      value: 'Solicitado',
      count: initialBookings.filter((b) => b.status === 'Solicitado').length,
    },
    {
      label: 'Em andamento',
      value: 'Em andamento',
      count: initialBookings.filter((b) => b.status === 'Em andamento').length,
    },
    {
      label: 'Concluídos',
      value: 'Concluído',
      count: initialBookings.filter((b) => b.status === 'Concluído').length,
    },
    {
      label: 'Com ocorrência',
      value: 'Com ocorrência',
      count: initialBookings.filter((b) => b.status === 'Com ocorrência').length,
    },
  ];

  return (
    <div className="flex min-h-screen bg-bg-canvas text-text-primary">
      {/* Sidebar */}
      <aside className="hidden w-60 shrink-0 flex-col border-r border-border-default bg-bg-surface p-4 lg:flex">
        <div className="mb-6 flex items-center gap-3 px-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-sm bg-action-primary text-sm font-bold text-text-on-brand">
            A
          </div>
          <div>
            <p className="text-sm font-semibold leading-5 text-text-primary">Amigo Pet</p>
            <p className="text-xs text-text-secondary">Backoffice</p>
          </div>
        </div>

        <nav aria-label="Navegação principal" className="flex flex-1 flex-col gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                type="button"
                aria-current={item.active ? 'page' : undefined}
                className={cn(
                  'flex items-center gap-3 rounded-sm px-3 py-2 text-left text-sm font-medium transition-colors cursor-pointer',
                  item.active
                    ? 'bg-bg-brand-subtle text-action-primary'
                    : 'text-text-secondary hover:bg-bg-subtle hover:text-text-primary'
                )}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <p className="px-2 pt-4 text-xs text-text-muted">v1.0.0 · Amigo Pet DS</p>
      </aside>

      <div className="flex flex-1 flex-col">
        <header className="flex flex-col gap-4 border-b border-border-default bg-bg-surface px-6 py-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
              Backoffice / Operação
            </p>
            <h1 className="text-2xl font-semibold leading-8 text-text-primary">Visão geral</h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="w-full sm:w-64">
              <Input
                aria-label="Buscar pedido, sitter ou tutor"
                placeholder="Buscar pedido, sitter ou tutor"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="w-36">
              <Select
                aria-label="Filtrar por período"
                value={period}
                onValueChange={setPeriod}
                options={[
                  { value: 'hoje', label: 'Hoje' },
                  { value: '7d', label: 'Últimos 7 dias' },
                  { value: '30d', label: 'Últimos 30 dias' },
                ]}
              />
            </div>

            <Button
              variant="outline"
              tone="neutral"
              onClick={toggleTheme}
              aria-label={`Alternar para ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
            >
              {theme === 'light' ? (
                <Moon className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Sun className="h-4 w-4" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">{theme === 'light' ? 'Dark' : 'Light'}</span>
            </Button>
          </div>
        </header>

        <main className="mx-auto flex w-full max-w-7xl flex-col gap-6 p-6">
          {feedback && (
            <Alert
              variant="success"
              title={feedback.title}
              description={feedback.description}
              icon={<CheckCircle2 className="h-4 w-4" />}
            />
          )}

          <section
            aria-label="Indicadores principais"
            className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
          >
            <Card>
              <CardHeader>
                <CardDescription>Agendamentos hoje</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold leading-10 text-text-primary">42</p>
                <p className="mt-1 text-xs text-text-secondary">8 aguardando aceite do sitter</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardDescription>Sitters pendentes de validação</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold leading-10 text-text-primary">
                  {String(pendingSittersCount).padStart(2, '0')}
                </p>
                <p className="mt-1 text-xs text-text-secondary">Mais antigo há 3 dias</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardDescription>Pagamentos retidos</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold leading-10 text-text-primary">R$ 18.420,53</p>
                <p className="mt-1 text-xs text-text-secondary">
                  Liberam após conclusão do serviço
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardDescription>Ocorrências abertas</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold leading-10 text-text-primary">03</p>
                <div className="mt-1.5">
                  <Badge variant="danger">1 sem responsável</Badge>
                </div>
              </CardContent>
            </Card>
          </section>

          <section className="grid gap-6 lg:grid-cols-12">
            <Card className="lg:col-span-8">
              <CardHeader className="flex-row items-center justify-between gap-4">
                <div>
                  <CardTitle>Fila de aprovação de sitters</CardTitle>
                  <CardDescription>Documentos e antecedentes aguardando revisão</CardDescription>
                </div>
                <Button variant="outline" tone="neutral" size="sm" onClick={() => setSearch('')}>
                  Ver todos
                </Button>
              </CardHeader>

              <CardContent className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-y border-border-default bg-bg-subtle text-xs text-text-secondary">
                      <th className="px-3 py-2.5 font-medium">Sitter</th>
                      <th className="px-3 py-2.5 font-medium">Documentos</th>
                      <th className="px-3 py-2.5 font-medium">Enviado</th>
                      <th className="px-3 py-2.5 font-medium">Status</th>
                      <th className="px-3 py-2.5 text-right font-medium">Ação</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-default">
                    {filteredSitters.map((sitter) => (
                      <tr key={sitter.id} className="hover:bg-bg-subtle/50">
                        <td className="px-3 py-3">
                          <p className="font-medium text-text-primary">{sitter.name}</p>
                          <p className="text-xs text-text-secondary">{sitter.location}</p>
                        </td>
                        <td className="px-3 py-3 text-text-secondary">{sitter.docsCount}</td>
                        <td className="px-3 py-3 text-text-secondary">{sitter.submittedAt}</td>
                        <td className="px-3 py-3">
                          <Badge variant={sitterStatusBadge[sitter.status]}>{sitter.status}</Badge>
                        </td>
                        <td className="px-3 py-3 text-right">
                          <Button
                            size="sm"
                            variant={sitter.status === 'Pendente' ? 'filled' : 'outline'}
                            tone={sitter.status === 'Pendente' ? 'brand' : 'neutral'}
                            onClick={() => setSelectedSitter(sitter)}
                          >
                            {sitter.status === 'Pendente' ? 'Revisar' : 'Abrir'}
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>

            <Card className="lg:col-span-4">
              <CardHeader>
                <CardTitle>Alertas e pendências</CardTitle>
                <CardDescription>Eventos críticos da operação</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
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
              </CardContent>
            </Card>
          </section>

          <Card>
            <CardHeader className="flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle>Agendamentos recentes</CardTitle>
                <div className="mt-3 flex flex-wrap gap-2">
                  {filterTabs.map((tab) => {
                    const isActive = bookingFilter === tab.value;
                    return (
                      <Button
                        key={tab.value}
                        size="sm"
                        variant={isActive ? 'filled' : 'outline'}
                        tone={isActive ? 'brand' : 'neutral'}
                        className="rounded-full"
                        onClick={() => setBookingFilter(tab.value)}
                      >
                        {tab.label} · {tab.count}
                      </Button>
                    );
                  })}
                </div>
              </div>

              <Button
                variant="outline"
                tone="neutral"
                size="sm"
                onClick={() =>
                  setFeedback({
                    title: 'Exportação iniciada',
                    description: `${filteredBookings.length} agendamentos preparados para CSV.`,
                  })
                }
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Exportar
              </Button>
            </CardHeader>

            <CardContent className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-y border-border-default bg-bg-subtle text-xs text-text-secondary">
                    <th className="px-3 py-2.5 font-medium">Pedido</th>
                    <th className="px-3 py-2.5 font-medium">Tutor · Pet</th>
                    <th className="px-3 py-2.5 font-medium">Sitter</th>
                    <th className="px-3 py-2.5 font-medium">Período</th>
                    <th className="px-3 py-2.5 font-medium">Valor</th>
                    <th className="px-3 py-2.5 font-medium">Pagamento</th>
                    <th className="px-3 py-2.5 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-default">
                  {filteredBookings.map((booking) => (
                    <tr key={booking.id} className="hover:bg-bg-subtle/50">
                      <td className="px-3 py-3 font-medium text-text-primary">{booking.id}</td>
                      <td className="px-3 py-3 text-text-primary">{booking.tutorPet}</td>
                      <td className="px-3 py-3 text-text-secondary">{booking.sitter}</td>
                      <td className="px-3 py-3 text-text-secondary">{booking.period}</td>
                      <td className="px-3 py-3 font-medium text-text-primary">{booking.amount}</td>
                      <td className="px-3 py-3">
                        <Badge variant={paymentStatusBadge[booking.paymentStatus]}>
                          {booking.paymentStatus}
                        </Badge>
                      </td>
                      <td className="px-3 py-3">
                        <Badge variant={bookingStatusBadge[booking.status]}>{booking.status}</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </main>
      </div>

      {selectedSitter && (
        <SitterReviewModal
          sitter={selectedSitter}
          onClose={() => setSelectedSitter(null)}
          onSave={handleSaveReview}
        />
      )}
    </div>
  );
}
