# Evidência — F03 RED

**Data:** 2026-12-01

## Primeira execução

Comando: `pnpm test`

Resultado: falha por `Failed to resolve import "./apiClient"`.

Classificação: não foi RED válido. Nenhum teste chegou a comparar o comportamento.

## Mínimo para repetir

Foi criado `src/api/apiClient.ts` com `getApiUrl()` retornando `''`.

## Segunda execução

Comando: `pnpm test`

Resultado:

- Test Files: `1 failed | 1 passed`
- Tests: `1 failed | 6 passed`
- Falha: recebido `''`, esperado `http://api.exemplo.test:4000`

Classificação: RED válido. O teste executou e a comparação mostrou que a variável de ambiente ainda não era usada.
