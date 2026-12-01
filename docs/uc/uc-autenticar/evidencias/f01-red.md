# Evidência — F01 RED

**Data:** 2026-12-01

## Comando

`pnpm test`

## Resultado

- Test Files: `1 failed`
- Tests: `4 failed`

## Falhas observadas

| Teste | Comportamento esperado | Resultado |
|---|---|---|
| CA01 | `/` muda para `/login` | recebeu `/` |
| CA02 | `/login` mostra `Login` | encontrou apenas `FitVital` |
| CA03 | `/dashboard` mostra `Dashboard` | encontrou apenas `FitVital` |
| CA04 | `/unauthorized` mostra `Acesso negado` | encontrou apenas `FitVital` |

## Leitura

Os testes executaram. A falha foi pelo comportamento de rota/tela ausente. Não houve falha de importação, compilação ou configuração.
