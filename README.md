# Amigo Pet — Backoffice Design System

Design System e aplicação de demonstração (Backoffice Operacional) do **Amigo Pet**, construído com **React, TypeScript, Tailwind CSS v4, Radix UI e Storybook**, seguindo critérios de acessibilidade **WCAG AA** e arquitetura de tokens em duas camadas (Primitivos → Semânticos com suporte a Light e Dark Mode).

- **Figma (Foundations, Tokens e Protótipo):** `[COLE_AQUI_O_LINK_DO_FIGMA]`

---

## 1. Foundations e Tokens

Os tokens estão centralizados em `src/design-system/tokens/tokens.css` (sincronizados a partir do `variables.json` exportado do Figma) e tipados em `tokens.ts`:

- **Foundations:** paleta de 6 famílias (`Brand`, `Neutral`, `Success`, `Warning`, `Danger`, `Info`), tipografia `Inter`, escala de espaçamento em múltiplos de `4px`, raios de borda (`6px`, `12px`, `full`) e 3 níveis de elevação.
- **Tokens Semânticos (Aliases):** mapeamento desacoplado (`--color-bg-canvas`, `--color-bg-surface`, `--color-action-primary`, status, etc.) que permite alternar instantaneamente entre **Light Mode** e **Dark Mode** via atributo `data-theme="dark"` na tag `<html>`.

---

## 2. Componentes Entregues

Todos os componentes obrigatórios (e 2 adicionais usados no Backoffice) estão em `src/design-system/components/` com documentação interativa no Storybook:

- **Obrigatórios:** `Button`, `Input`, `Checkbox` (Radix UI), `Card`, `Alert`
- **Extras do domínio:** `Badge`, `Select` (Radix UI)
- **Hook de Tema:** `useTheme` (alternância Light/Dark com persistência em `localStorage`)

---

## 3. Instalação e Como Rodar

### Pré-requisitos

- Node.js 18+ e npm

### Comandos

```bash
# 1. Instalar dependências
npm install

# 2. Rodar a interface demo (Backoffice)
npm run dev
# Acesse: http://localhost:5173

# 3. Rodar a documentação interativa (Storybook)
npm run storybook
# Acesse: http://localhost:6006

# 4. Validar builds de produção
npm run build
npm run build-storybook
```
