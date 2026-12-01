# Evidência — Etapa 4, conferência integrada

**Data:** 2026-12-01

## Verificação em comando

Comando integrado executado em `fitvital-frontend`:

`pnpm install --frozen-lockfile; pnpm lint; pnpm test; pnpm build`

Resultado:

- Lockfile reproduzível: passou.
- Lint: passou.
- Testes: 2 arquivos e 7 testes passaram.
- Build: passou.

## Navegador real

Servidor temporário: `http://127.0.0.1:5173/`

Rotas conferidas:

| URL | Resultado observado |
|---|---|
| `/` | redirecionou para `/login` |
| `/login` | mostrou `Login`, campos E-mail/Senha e botão Entrar |
| `/dashboard` | mostrou `Dashboard` |
| `/unauthorized` | mostrou `Acesso negado` |

No `/login`, foram inseridos dados fictícios `aluno@example.test` e `senha-teste`.
Ao ativar `Entrar`, a página permaneceu em `/login`; não houve redirecionamento observado.

## Captura

Foi obtida uma captura da tela de login em estado preenchido.

## Limites

- Console de navegador não foi instrumentado por um verificador separado.
- O envio nativo não foi afirmado além da observação de permanência em `/login`.
- Não foram verificados outros navegadores, telas estreitas, produção ou acessibilidade.

## Verificador automatizado

Foi criado `fitvital-frontend/scripts/verificar-navegador.mjs`. O script inicia um servidor Vite temporário em uma porta disponível e o encerra ao terminar; não requer `pnpm dev` em outra janela.

Resultado efetivo, executado sem servidor previamente iniciado:

- `pnpm verify:browser`: passou.
- Rotas `/`, `/login`, `/dashboard` e `/unauthorized` confirmadas.
- Envio permaneceu em `/login`.
- Nenhum erro de console observado.

Foi feita uma mutação proposital trocando a expectativa de `Dashboard` por `Dashboard quebrado`.

Resultado efetivo: o Playwright atingiu timeout esperando o título errado e o comando terminou com código `1`.

A expectativa foi restaurada e `pnpm verify:browser` voltou a passar.
