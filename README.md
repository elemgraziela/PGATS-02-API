# API de Transferências

Esta API permite registro, login, consulta de usuários e transferências de valores, com regras de negócio para aprendizado de testes e automação.

## Instalação

1. Instale as dependências:
   ```sh
   npm install express swagger-ui-express
   ```

2. Inicie o servidor:
   ```sh
   node server.js
   ```

## Endpoints

- `POST /users/register` — Registro de usuário
- `POST /users/login` — Login
- `GET /users` — Consulta de usuários
- `POST /transfer` — Transferência de valores
- `GET /api-docs` — Documentação Swagger

## Regras de Negócio
- Login exige usuário e senha.
- Não é permitido registrar usuários duplicados.
- Transferências para não favorecidos só são permitidas se o valor for menor que R$ 5.000,00.

## Testes

A API foi estruturada para facilitar testes automatizados com Supertest.
