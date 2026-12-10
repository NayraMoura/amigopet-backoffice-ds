import type { BadgeVariant } from '../../design-system';

export type SitterStatus = 'Pendente' | 'Ajustes solicitados' | 'Aprovado' | 'Reprovado';
export type BookingStatus =
  'Solicitado' | 'Em andamento' | 'Aceito' | 'Concluído' | 'Com ocorrência';
export type PaymentStatus = 'Aguardando' | 'Retido' | 'Recusado' | 'Repassado' | 'Em análise';

export interface SitterItem {
  id: string;
  name: string;
  location: string;
  docsCount: string;
  submittedAt: string;
  status: SitterStatus;
}

export interface BookingItem {
  id: string;
  tutorPet: string;
  sitter: string;
  period: string;
  amount: string;
  paymentStatus: PaymentStatus;
  status: BookingStatus;
}

export const initialSitters: SitterItem[] = [
  {
    id: 's1',
    name: 'Marina Souza',
    location: 'Fortaleza · Cães e gatos',
    docsCount: '3 de 3',
    submittedAt: 'há 3 dias',
    status: 'Pendente',
  },
  {
    id: 's2',
    name: 'Carlos Lima',
    location: 'Eusébio · Cães',
    docsCount: '2 de 3',
    submittedAt: 'há 2 dias',
    status: 'Ajustes solicitados',
  },
  {
    id: 's3',
    name: 'Beatriz Alves',
    location: 'Fortaleza · Gatos',
    docsCount: '3 de 3',
    submittedAt: 'há 1 dia',
    status: 'Pendente',
  },
  {
    id: 's4',
    name: 'Rafael Mota',
    location: 'Caucaia · Cães',
    docsCount: '3 de 3',
    submittedAt: 'há 5 h',
    status: 'Aprovado',
  },
  {
    id: 's5',
    name: 'Luana Prado',
    location: 'Fortaleza · Cães e gatos',
    docsCount: '1 de 3',
    submittedAt: 'há 4 dias',
    status: 'Reprovado',
  },
];

export const initialBookings: BookingItem[] = [
  {
    id: '#1047',
    tutorPet: 'Paulo R. · Thor (cão)',
    sitter: 'Marina Souza',
    period: '12–15 dez',
    amount: 'R$ 360',
    paymentStatus: 'Aguardando',
    status: 'Solicitado',
  },
  {
    id: '#1046',
    tutorPet: 'Ana C. · Mel (gata)',
    sitter: 'Rafael Mota',
    period: '10–14 dez',
    amount: 'R$ 480',
    paymentStatus: 'Retido',
    status: 'Em andamento',
  },
  {
    id: '#1042',
    tutorPet: 'João V. · Bidu (cão)',
    sitter: 'Beatriz Alves',
    period: '09–11 dez',
    amount: 'R$ 240',
    paymentStatus: 'Recusado',
    status: 'Aceito',
  },
  {
    id: '#1039',
    tutorPet: 'Lia M. · Nina (gata)',
    sitter: 'Carlos Lima',
    period: '05–08 dez',
    amount: 'R$ 300',
    paymentStatus: 'Repassado',
    status: 'Concluído',
  },
  {
    id: '#1035',
    tutorPet: 'Davi S. · Rex (cão)',
    sitter: 'Marina Souza',
    period: '03–06 dez',
    amount: 'R$ 420',
    paymentStatus: 'Em análise',
    status: 'Com ocorrência',
  },
];

export const sitterStatusBadge: Record<SitterStatus, BadgeVariant> = {
  Pendente: 'warning',
  'Ajustes solicitados': 'info',
  Aprovado: 'success',
  Reprovado: 'danger',
};

export const bookingStatusBadge: Record<BookingStatus, BadgeVariant> = {
  Solicitado: 'warning',
  'Em andamento': 'info',
  Aceito: 'neutral',
  Concluído: 'success',
  'Com ocorrência': 'danger',
};

export const paymentStatusBadge: Record<PaymentStatus, BadgeVariant> = {
  Aguardando: 'neutral',
  Retido: 'info',
  Recusado: 'danger',
  Repassado: 'success',
  'Em análise': 'warning',
};
