# Relatório da fase A — Autenticar usuário

**Status:** Proposta

## Objetivo

Registrar a especificação e a rastreabilidade antes da implementação da primeira entrega web.

## Tabela de cobertura

| Item | Destino | Teste ou prova proposta |
|---|---|---|
| RF01 | F01 — rotas e telas iniciais | Renderizar `/login` e conferir título |
| RF02 | Pergunta aberta P2/P4 | Nenhum teste até o contrato ser confirmado |
| RF03 | ADR-001 e P3 | Nenhum teste sem endpoint confirmado |
| RF04 | P5 | Teste após definir resposta da API |
| RN01 | Pergunta aberta P3/P4 | Teste unitário ou de integração quando houver mecanismo |
| RN02 | F02 — formulário preparado | Teste caracterização de ausência de requisição |
| CA01 | F01 | Teste de rota |
| CA02 | F02 | Teste de componente |
| CA03 | F02 | Teste de ausência de `fetch`, `XMLHttpRequest` e envio nativo |
| CA04 | Base do projeto | Teste da variável de ambiente |
| CA05 | F01 ou decisão separada | Teste de idioma HTML |

## Fatias propostas

| Fatia | Comportamento | Dependência |
|---|---|---|
| F01 | Rotas e telas iniciais | Base do projeto |
| F02 | Formulário de login preparado sem autenticação | F01 |
| F03 | Endereço da API via ambiente | Base do projeto |

## Definition of Ready

Não aprovado. Bloqueia:
- confirmação do código do UC;
- confirmação do MATERIAL específico;
- confirmação da API de autenticação;
- existência da base `method/`;
- criação do projeto front end.
