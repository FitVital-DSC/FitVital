# Evidência — F02 GREEN

**Data:** 2026-12-01

## Implementação

- `/login` mostra um formulário com rótulos `E-mail` e `Senha`.
- O campo de e-mail usa `type="email"`.
- O campo de senha usa `type="password"`.
- O botão usa `type="submit"` e o nome `Entrar`.
- O envio local é interceptado por `preventDefault`.
- Não há chamada à API nem armazenamento de credenciais nesta fatia.

## Testes

- `pnpm test`: 1 arquivo e 6 testes passaram.
- `pnpm build`: código de saída `0`.
- `pnpm lint`: código de saída `0`.
- `pnpm install --frozen-lockfile`: código de saída `0`.

## Caracterização

O teste de RN02 passou antes da implementação como caracterização: o formulário novo não envia `fetch` nem `XMLHttpRequest`, mas o teste observa apenas esses dois meios e os atributos `action` e `formaction`.

## Mutação

Foi incluída propositalmente uma chamada `fetch('/api/login')` no `onSubmit`.

Resultado: o teste RN02 falhou com `fetchSpy` chamado uma vez.

A mutação foi removida e os 6 testes passaram novamente.

## Refatoração

Não houve refatoração separada.
