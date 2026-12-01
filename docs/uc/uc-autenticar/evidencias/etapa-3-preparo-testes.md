# Evidência — Etapa 3, preparação dos testes

**Data:** 2026-12-01

## Ferramentas instaladas

- Vitest: `5.1.2`
- Testing Library React: `16.3.3`
- Testing Library Jest DOM: `6.8.0`
- jsdom: `31.0.1`

## Teste de fumaça

Arquivo: `fitvital-frontend/src/App.test.tsx`

Comando: `pnpm test`

Resultado inicial:

- Test Files: `1 passed`
- Tests: `1 passed`
- Código de saída: `0`

## Falha proposital

O título `FitVital` foi trocado por `FitVital quebrado`.

Resultado:

- Test Files: `1 failed`
- Tests: `1 failed`
- Falha: `Unable to find an accessible element with the role "heading" and name "FitVital"`
- Código de saída: `1`

## Restauração

O título foi restaurado para `FitVital`.

Resultado:

- Test Files: `1 passed`
- Tests: `1 passed`
- Código de saída: `0`

## Verificações relacionadas

- `pnpm build`: código de saída `0`
- `pnpm lint`: código de saída `0`
- `pnpm install --frozen-lockfile`: código de saída `0`

Registro: esta conferência não é TDD. Ela prova que o executor consegue acusar uma diferença em código que já existia.

## Cobertura ampliada

- Foram adicionados 9 testes no estado atual: 3 arquivos e 9 testes passaram.
- `src/indexHtml.test.ts` confirma `lang="pt-BR"`.
- `src/App.test.tsx` confirma que uma rota inexistente não cria uma tela conhecida.
- `pnpm verify` reúne instalação pelo lockfile, lint, testes e build.
