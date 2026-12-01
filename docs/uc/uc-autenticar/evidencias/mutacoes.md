# Evidência — mutações do UC Autenticar usuário

**Data:** 2026-12-01

## Mutação RN02

Foi adicionada propositalmente uma chamada `fetch('/api/login')` ao envio.

Resultado efetivo: o teste `does not send the login form (RN02)` falhou e informou uma chamada ao `fetchSpy`.

O código foi restaurado e 6 testes passaram.

## Mutação CA04

`getApiUrl()` foi alterado para retornar `http://localhost:3000`.

Resultado efetivo: o teste recebeu `http://localhost:3000` em vez de `http://api.exemplo.test:4000`.

O código foi restaurado e 7 testes passaram.

## Mutação CA08

O atributo `<html lang>` foi alterado de `pt-BR` para `en`.

Resultado efetivo: `src/indexHtml.test.ts` falhou por não encontrar `pt-BR`.

O atributo foi restaurado e o teste passou.

## Mutação do verificador de navegador

A expectativa de `Dashboard` foi alterada para `Dashboard quebrado`.

Resultado efetivo: Playwright aguardou o título errado até timeout e o comando terminou com código `1`.

O verificador foi restaurado e voltou a passar.
