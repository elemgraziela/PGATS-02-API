# Documentação - Teste de Performance com K6

1. **Thresholds**
**Localização:** [transferencia.test.js]

```javascript
thresholds: {
  'http_req_duration': ['p(95)<2000']
}
```

**Uso:** 95% das requisições HTTP devem ser respondidas em menos de 2 segundos. 

--------------------------

2. **Checks**
**Localização:** [helpers/utils.js]

```javascript
export function ensureStatus(response, expectedStatus) {
  return check(response, {
    [`status is ${expectedStatus}`]: (r) => r && r.status === expectedStatus
  });
}
```

**Usado em:** [transferencia.test.js]

**Uso:** Validações de resposta HTTP. Cada check conta como pass/fail no relatório final. Permite detectar erros como status 409 (usuário já existe) ou 404 (endpoint não encontrado) sem interromper a execução.

------------------------------

3. **Helpers**
**Localização:** 
- [helpers/utils.js]
- [helpers/auth.js]

**Uso:** Evita repetição de lógica comum 

----------------------------

4. **Trends**
**Localização:** [transferencia.test.js]

```javascript
const transferTrend = new Trend('transfer_duration');
```

**Uso:** [transferencia.test.js]

```javascript
if (res && res.timings && res.timings.duration === 'number') {
  transferTrend.add(res.timings.duration);
}
```

**Uso:** mostra métrica customizada. Gera estatísticas (p95, avg, max) no relatório.

---------------------------------

5. **Faker**
**Localização:** [helpers/utils.js]

```javascript
import faker from 'k6/x/faker';

export function randomUsername() {
  try {
    return faker.internet.userName();
  } catch (e) {
    return `user_${Math.random().toString(36).substring(2, 10)}`;
  }
}
```

**Uso:** Gera dados aleatórios (usernames, passwords) para cada VU. 

---------------------------------

6. **Variável de Ambiente**
**Localização:** [helpers/utils.js]

```javascript
export function getBaseUrl() {
  return __ENV.BASE_URL || 'http://localhost:3000';
}
```

**Uso:** [transferencia.test.js]


**Uso:** Permite testar contra diferentes URLs sem alterar código. 

--------------------------------

7. **Stages**
**Localização:** [transferencia.test.js]

```javascript
stages: [
  { duration: '10s', target: 20 },   // Ramp-up
  { duration: '30s', target: 20 },   // Load constante
  { duration: '10s', target: 0 },    // Ramp-down
]
```

**Uso:** Simula os usuários crescendo gradualmente. 

----------------------------

8. **Reaproveitamento de Resposta**
**Localização:** [transferencia.test.js]

```javascript
export function setup() {
  return { baseUrl };
}

export default function (data) {
  const baseUrl = data.baseUrl;
  ...
}
```

**Uso:** Roda UMA VEZ antes de todos os VUs, então seus dados são compartilhados. 

--------------------------------

9. **Data-Driven Testing **
**Localização:** [transferencia.test.js]

```javascript
const transferData = new SharedArray('transferData', function () {
  return JSON.parse(open('./data/transferencia.data.json'));
});
```

**Arquivo de dados:** [data/transferencia.data.json]

**Uso:** [transferencia.test.js]

```javascript
const user = transferData[vuIndex % transferData.length];
```

**Uso:** SharedArray permite compartilhar dados sem duplicação 

----------------------

10. **Groups**
**Localização:** [transferencia.test.js]

```javascript
group('Main flow: register -> login -> transfer', function () {
  group('Register user', function () { ... });
  group('Login user', function () { ... });
  group('Make transfer', function () { ... });
});
```

**Uso:** Organiza requisições em blocos 

-------------------------


### Web Dashboard 
```bash
K6_WEB_DASHBOARD=true K6_WEB_DASHBOARD_EXPORT=true k6 run test/k6/transferencia.test.js
```

-------------------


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
