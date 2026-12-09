# Governança do Design System — Amigo Pet Backoffice

Este documento define as regras de evolução, contribuição e qualidade do Design System.

## 1. Papéis e Decisões

- **Mantenedor (Tech Lead / Design System Owner):** Responsável por aprovar novos tokens, componentes, breaking changes e releases.
- **Contribuidores:** Podem propor novos padrões ou ajustes via Pull Request seguindo o checklist de aceite.

## 2. Como Propor Mudanças

1. Verifique se um componente ou token existente já resolve o problema.
2. Abra uma Issue descrevendo o caso de uso, impacto visual e requisitos de acessibilidade.
3. Implemente a mudança de forma isolada em `src/design-system/` (sem acoplamento às regras de negócio de `src/features/`).

## 3. Versionamento Semântico (SemVer)

Seguimos `MAJOR.MINOR.PATCH`:

- **MAJOR (`1.0.0` → `2.0.0`):** Mudanças que quebram compatibilidade (ex: renomear prop obrigatória, remover variante ou token).
- **MINOR (`1.0.0` → `1.1.0`):** Novos componentes, variantes ou tokens retrocompatíveis.
- **PATCH (`1.0.0` → `1.0.1`):** Correções de bugs visuais, ajustes de contraste ou melhorias internas sem alterar a API.

## 4. Padrão de Commits (Conventional Commits)

- `feat(ds):` novo componente, variante ou token
- `fix(ds):` correção de bug ou acessibilidade
- `docs(ds):` documentação no Storybook ou Markdown
- `refactor(ds):` refatoração interna sem mudança de comportamento
- `chore:` configurações de build, lint, testes ou dependências

## 5. Critérios de Aceite (Definition of Done)

Um componente só é considerado pronto e aprovado para merge se atender a todos os itens:

- [ ] Consome exclusivamente Tokens Semânticos (zero cores ou espaçamentos hardcoded).
- [ ] Possui tipagem TypeScript estrita e `forwardRef` quando aplicável.
- [ ] Possui história no Storybook documentando: **Anatomia, Uso, Quando não usar, Acessibilidade e Exemplos**.
- [ ] Passa com **0 violações** na aba _Accessibility_ (`@storybook/addon-a11y`) e suporta navegação completa por teclado.
- [ ] Possui testes unitários passando (`npm run test:run`).
