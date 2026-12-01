# Project profile — FitVital

**Status:** confirmado pela inspeção, com itens pendentes

## Sistema

- Nome: FitVital
- Domínio: gestão de academias e personal trainers
- Ator principal confirmado pela documentação: aluno
- Back end: NestJS com TypeScript em `fitvital-backend/`
- Front end: pasta `fitvital-frontend/`, ainda sem base confirmada
- Banco: PostgreSQL
- Infraestrutura prevista: Docker

## Referência

- Primeiro slice documentado: UC01 — Solicitar Agendamento de Treino

## Autenticação

- Existe validação local de JWT Bearer HMAC HS256 no módulo de agendamento.
- Não foi confirmada emissão de token ou endpoint de login.
- `JWT_SECRET` é configuração de ambiente e não deve ser incluído em artefatos.

## Fontes confirmadas

- M1–M6 em `docs/Trabalhos/`
- Backend NestJS em `fitvital-backend/`
- Documentação de UC08 em `docs/prompts/artefatos/`

## Pendências

- Pasta `method/`
- Perfil específico de front end
- MATERIAL específico de autenticação além de M1–M6
- API de autenticação
