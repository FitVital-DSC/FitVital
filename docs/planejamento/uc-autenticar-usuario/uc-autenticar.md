# UC — Autenticar usuário

**Status:** Proposta

## Identificação

- Código: não atribuído nos M1–M6
- Nome: Autenticar usuário
- Ator principal: usuário do FitVital; a descrição dos materiais identifica o aluno como usuário central
- Referência de organização: UC01 — Solicitar Agendamento de Treino

## Objetivo

Permitir que uma pessoa usuária informe suas credenciais e obtenha acesso às funcionalidades do sistema.

## Pré-condições

- A pessoa possui uma conta cadastrada.
- O mecanismo de autenticação e o contrato da API estão pendentes de confirmação.

## Fluxo principal

1. A pessoa abre a tela de login.
2. A interface apresenta os campos de credenciais.
3. A pessoa informa seus dados.
4. A aplicação envia as credenciais ao mecanismo definido pelo backend, se houver.
5. Com credenciais válidas, a aplicação conclui o acesso ao perfil autorizado.

## Requisitos funcionais

| ID | Item | Estado |
|---|---|---|
| RF01 | Exibir uma interface de autenticação | Proposto |
| RF02 | Receber as credenciais da pessoa usuária | Pendente |
| RF03 | Validar o acesso por meio da API existente ou confirmada | Pendente |
| RF04 | Informar falha sem revelar detalhes sensíveis | Pendente |

## Regras de negócio

| ID | Item | Estado |
|---|---|---|
| RN01 | Credenciais inválidas não concedem acesso | Proposto |
| RN02 | O formulário não envia credenciais a um endereço não confirmado | Proposto |

## Critérios de aceite

| ID | Critério observável |
|---|---|
| CA01 | Ao abrir `/`, a interface direciona para a tela de login |
| CA02 | A tela de login contém os campos necessários e o botão de envio |
| CA03 | A aplicação não envia credenciais em uma implementação ainda não definida pela API |
| CA04 | O endereço da API pode ser configurado por variável de ambiente |
| CA05 | O idioma da interface está definido como `pt-BR` |

## Pendências

- P1: atribuir o código do caso de uso.
- P2: confirmar quais credenciais existem no cadastro real do aluno.
- P3: confirmar se o backend já possui endpoint de login ou emissão de token.
- P4: confirmar campos, mensagem de erro e destino após autenticação.
- P5: confirmar perfis autorizados e proteção de rotas.

Os itens P2–P5 não são requisitos até haver uma decisão registrada.
