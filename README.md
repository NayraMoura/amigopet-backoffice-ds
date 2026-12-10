# Amigo Pet — Backoffice Design System

![Status](https://img.shields.io/badge/status-entrega_fase_1-FFD400)
![React](https://img.shields.io/badge/react-19-61DAFB)
![TypeScript](https://img.shields.io/badge/typescript-6-3178C6)
![Storybook](https://img.shields.io/badge/storybook-11-EF5BDA)

Aplicação demonstrativa de backoffice do **Amigo Pet** e biblioteca de interface construída para uso pela equipe interna. O painel permite acompanhar solicitações, validar cadastros de sitters, revisar documentos, monitorar pagamentos e pendências, filtrar agendamentos e alternar entre Light e Dark Mode.

Descrição breve sobre a plataforma Amigo Pet (projeto pessoal desenvolvido por Nayra Moura): Plataforma marketplace que aproxima tutores de profissionais de cuidados para pets. A Amigo Pet permite cadastrar pet sitters, tutores e pets, criar pedidos de contratação com cálculo de valor e registrar pagamentos em diferentes métodos.

Este repositório separa deliberadamente os componentes reutilizáveis da regra de interface da aplicação:

- `src/design-system/`: tokens, foundations e componentes genéricos.
- `src/features/`: regras e telas do domínio do Backoffice.
- `src/App.tsx` e `src/App.stories.tsx`: composição da aplicação e demonstração interativa.

## Índice

- [O que o sistema faz](#o-que-o-sistema-faz)
- [Como executar](#como-executar)
- [Como utilizar](#como-utilizar)
- [Contratos e tipos de dados](#contratos-e-tipos-de-dados)
- [Arquitetura e decisões](#arquitetura-e-decisões)
- [Tecnologias](#tecnologias)
- [Design System](#design-system)
- [Qualidade e acessibilidade](#qualidade-e-acessibilidade)
- [Registro de uso de IA](#registro-de-uso-de-ia)
- [Contribuições da equipe](#contribuições-da-equipe)

## O que o sistema faz

### Propósito

Centralizar, em uma interface administrativa, a operação diária da plataforma Amigo Pet.

### Funcionalidades principais

- Visão de indicadores operacionais: agendamentos, sitters pendentes, pagamentos retidos e ocorrências.
- Busca de pedidos, tutores, pets e sitters.
- Filtro de agendamentos por status.
- Fila de aprovação de sitters com documentos, status e envio.
- Modal de revisão com checklist, decisão da triagem e justificativa.
- Fila de alertas e pendências da operação.
- Alternância persistida entre Light e Dark Mode.
- Exportação simulada da tabela de agendamentos, com feedback na interface.
- Catálogo acessível dos componentes em Storybook com controles e estados de interação.

## Como executar

### Pré-requisitos

- Node.js 20 ou superior.
- npm 10 ou superior.
- Navegador moderno.

### Instalação

```bash
npm install
```

### Aplicação local

```bash
npm run dev
```

Acesse `http://localhost:5173`.

### Storybook

```bash
npm run storybook
```

Acesse `http://localhost:6006`.

### Comandos de validação

```bash
npm run lint
npm run test:run
npm run build
npm run build-storybook
npm run preview
```

## Como utilizar

### Fluxo do Backoffice

1. Use a barra de pesquisa para localizar pedido, tutor/pet ou sitter.
2. Selecione o período no filtro superior da visão geral.
3. Filtre agendamentos pelas abas **Todos**, **Solicitados**, **Em andamento**, **Concluídos** ou **Com ocorrência**.
4. Clique em **Revisar** ou **Abrir** na fila de sitters.
5. Confira o checklist de documentos, selecione a decisão e registre uma observação.
6. Para ajustes ou reprovação, a justificativa é obrigatória.
7. Salve a decisão para atualizar o estado da tabela e gerar um alerta de confirmação.

### Integração com o Design System

Consome componentes pela exportação pública:

```tsx
import { Button, Input, Select } from './src/design-system';

<Button variant="filled" tone="brand">Salvar</Button>
<Input label="Pesquisar" placeholder="Pedido, sitter ou tutor" />
<Select
  label="Decisão da triagem"
  options={[
    { value: 'Aprovado', label: 'Aprovar cadastro' },
    { value: 'Reprovado', label: 'Reprovar cadastro' },
  ]}
/>
```

## Contratos e tipos de dados

As entidades da interface são definidas em `src/features/dashboard/mockData.ts`.

### SitterItem

```ts
interface SitterItem {
  id: string;
  name: string;
  location: string;
  docsCount: string;
  submittedAt: string;
  status: SitterStatus;
}

type SitterStatus = 'Pendente' | 'Ajustes solicitados' | 'Aprovado' | 'Reprovado';
```

### BookingItem

```ts
interface BookingItem {
  id: string;
  tutorPet: string;
  sitter: string;
  period: string;
  amount: string;
  paymentStatus: PaymentStatus;
  status: BookingStatus;
}

type BookingStatus = 'Solicitado' | 'Em andamento' | 'Aceito' | 'Concluído' | 'Com ocorrência';

type PaymentStatus = 'Aguardando' | 'Retido' | 'Recusado' | 'Repassado' | 'Em análise';
```

### Contrato da revisão de sitter

```ts
onSave(
  sitterId: string,
  newStatus: SitterStatus,
  note: string
): void;
```

Regras:

- `note` é obrigatória para `Ajustes solicitados` e `Reprovado`.
- `Aprovado`, `Pendente` e os estados restantes podem seguir sem observação.
- O tema usa a chave `amigopet-ds-theme` no `localStorage`; os valores permitidos são `light` e `dark`.

### Contrato público dos componentes principais

O catálogo completo, tipos gerados e exemplos interativos estão no Storybook. Os componentes exportados são:

- `Button`: variantes `filled`, `outline` e `ghost`; tons `brand` e `neutral`; tamanhos `sm` e `md`.
- `Input`: suporta `label`, `hint`, `error`, `disabled` e atributos nativos de `<input>`.
- `Checkbox`: baseado em Radix UI; suporta `label`, `description`, estado controlado e não controlado.
- `Card`: composição por `CardHeader`, `CardTitle`, `CardDescription`, `CardContent` e `CardFooter`.
- `Alert`: variantes `success`, `warning`, `danger` e `info`, com título e descrição.
- `Badge`: variantes `neutral`, `success`, `warning`, `danger` e `info`.
- `Select`: baseado em Radix UI; aceita `options`, `value`, `defaultValue`, `label`, `aria-label` e `onValueChange`.

## Arquitetura e decisões

### Histórico de decisões

| Decisão                             | Motivo                                                                                           |
| ----------------------------------- | ------------------------------------------------------------------------------------------------ |
| React + TypeScript                  | Tipagem forte, componentização e ergonomia para evoluir o painel e o catálogo.                   |
| Tailwind CSS v4 + CSS semântico     | Integração direta com Vite, utilities previsíveis e consumo centralizado de aliases.             |
| Radix UI para Checkbox e Select     | Padrões acessíveis de teclado, foco e composição sem reimplementar primitivas complexas.         |
| Storybook 11                        | Documentação viva, estados isolados, testes de interação e auditoria de acessibilidade.          |
| Dados mockados no feature dashboard | Permite validar fluxos, estados e arquitetura antes da disponibilidade do backend.               |
| Separação Design System / features  | Evita acoplamento visual x domínio e permite governança independente dos componentes.            |
| Tokens em duas camadas              | Primitivos fornecem a fonte visual; semânticos traduzem essa fonte para contexto de uso e temas. |
| Tema por atributo `data-theme`      | Permite alternar toda a aplicação sem reconstruir estilos ou duplicar componentes.               |

### Estrutura de pastas

```text
src/
├── App.tsx                 # Composição da aplicação
├── App.stories.tsx         # Cenário integrado no Storybook
├── features/dashboard/     # Telas e dados do domínio
├── design-system/
│   ├── components/         # Componentes reutilizáveis
│   ├── hooks/              # Comportamentos compartilhados
│   ├── tokens/             # Tokens CSS e tipagem TypeScript
│   └── utils/              # Utilitários internos
├── GOVERNANCE.md           # Processo de evolução do Design System
└── test/setup.ts           # Configuração dos testes
```

## Tecnologias

### Frontend

- React 19.
- TypeScript 6.
- Tailwind CSS 4.3.
- Radix UI 1.x (`Checkbox`, `Dialog` e `Select`).
- Lucide React para ícones.

### Documentação e qualidade

- Vite 8 para desenvolvimento e build.
- Storybook 11 para documentação, controles e testes visuais/interativos.
- `@storybook/addon-a11y` com axe-core para acessibilidade automatizada.
- Vitest 5, Testing Library e Playwright para testes unitários e browser.
- ESLint 10 para análise estática.

Não há backend ou banco de dados nesta entrega; os dados são estáticos e mantidos em memória pelo estado React.

## Design System

Figma (Foundations, Tokens e Protótipo): https://www.figma.com/design/Pyj7zpG01OVjYIT9FxURWi/Amigo_Pet?node-id=0-1&t=o0fTcb6BAjYv9tNh-1

### Foundations

A base visual está em `src/design-system/tokens/tokens.css` e `src/design-system/tokens/tokens.ts`:

- Paletas semânticas para superfície, texto, ações, borda e status.
- Tipografia Inter.
- Escala de espaçamento em múltiplos de 4px.
- Raios `sm`, `md` e `full`.
- Elevações `sm`, `md` e `lg`.
- Temas Light e Dark sincronizados pelo atributo `data-theme="dark"` no elemento `<html>`.

### Governança

O processo de aprovação, versionamento, convenções de commit e critérios de aceite está definido em [`src/GOVERNANCE.md`](src/GOVERNANCE.md).

Um componente novo só deve ser aprovado quando:

- Usa tokens semânticos, sem cores hardcoded.
- Possui tipagem e propriedades documentadas.
- Tem história no Storybook.
- Tem estados e casos reais do backoffice.
- Passa por auditoria de acessibilidade.
- Mantém navegação por teclado e tratamento de estados inválidos.

## Qualidade e acessibilidade

- Contraste validado manualmente em pares críticos de Light e Dark Mode.
- Auditoria automatizada com `@storybook/addon-a11y`.
- Labels e textos acessíveis em controles, estados visuais e modal.
- Navegação por teclado nos componentes Radix.
- Hierarquia de headings revisada no conteúdo principal e nas seções.
- Build e tipagem validados por `npm run build`.
- Testes de interação documentados no Storybook.

## Registro de uso de IA

### Onde a IA foi utilizada

- **Arquitetura e Governança:** apoio na estruturação das camadas do Design System em `src/design-system/`, isoladas de `src/features/`, e na definição de critérios de governança.
- **Tradução de Tokens:** apoio na conversão das variáveis exportadas do Figma em variáveis CSS semânticas e no mapeamento para utilities do Tailwind CSS v4.
- **Aceleração de Código e Documentação:** geração de boilerplate inicial dos componentes acessíveis (Button, Input, Checkbox, Card, Alert, Badge e Select), das stories do Storybook e da tela demonstrativa do Backoffice.

### Por que foi utilizada

Reduzir tempo em código repetitivo, tipagens TypeScript, stories e mapeamento de tokens, permitindo concentrar a revisão humana em consistência visual, acessibilidade e integração fiel entre Figma e código dentro do prazo de entrega.

### Como as saídas foram validadas

- Contraste validado manualmente com pares críticos no WebAIM Contrast Checker; ajustes no token primário do Dark Mode para atender contraste mínimo de 4.5:1.
- Auditoria automatizada com `@storybook/addon-a11y` em Light e Dark Mode. Violações relacionadas a nomeação do Select e hierarquia de headings foram identificadas e corrigidas.
- Testes de interação no Storybook, testes manuais no navegador para filtros, modal de revisão e tema, além de `tsc -b`, `npm run build` e `npm run build-storybook`.
- Todas as decisões visuais, arquiteturais e de acessibilidade tiveram revisão técnica antes da entrega.

## Contribuições da equipe

### Nayra Moura — Desenvolvimento e Engenharia de Design System

Definição da arquitetura do repositório e `GOVERNANCE.md`; configuração do ambiente React, TypeScript, Tailwind v4, Radix UI e Storybook com addon de acessibilidade e tema; sincronização dos tokens em `tokens.css` e `tokens.ts`; implementação dos componentes; desenvolvimento da interface demo e modal de revisão; validação de WCAG, testes de interação e documentação técnica.

### João Vicente — UI/UX e Design System no Figma

Criação e refinamento do Style Guide no Figma: paleta de cores, tipografia, espaçamento, elevação e ícones; configuração das variáveis e modos Light/Dark; desenho do dashboard Backoffice em ambos os modos.
