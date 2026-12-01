# ADR-001 — Autenticação remota adiada na primeira entrega web

**Status:** Proposta

## Contexto

M1–M6 mencionam autenticação como operação necessária, mas não definem credenciais, endpoint, formato de resposta, perfis ou mecanismo de sessão. A implementação atual do backend contém um guard JWT para verificar tokens em rotas protegidas, mas não apresenta endpoint de emissão de token.

## Decisão proposta

Na primeira entrega da interface, criar telas, rotas, formulário preparado e configuração da API sem enviar credenciais ou implementar sessão. Consumir autenticação remota somente depois de confirmar o contrato do backend.

## Consequências

- Positivas: evita inventar contrato ou armazenar segredo.
- Negativas: o formulário não autentica neste recorte.
- Limitacao: os requisitos reais de login seguem pendentes.
