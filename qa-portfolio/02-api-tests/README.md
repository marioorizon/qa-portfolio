# API Testing — Postman

Coleção de testes de API para os dois sistemas, com autenticação JWT, variáveis de ambiente e assertions de status/schema/tempo de resposta.

## Ambiente (`environment.json`)
```json
{
  "name": "Homologação",
  "values": [
    { "key": "base_url", "value": "https://api.homolog.estoque-ti.local" },
    { "key": "base_url_sales_agent", "value": "https://api.homolog.sales-agent.local" },
    { "key": "token", "value": "" }
  ]
}
```

## Autenticação
```
POST {{base_url}}/auth/login
Body: { "email": "qa@teste.com", "password": "********" }
Tests:
  pm.test("Status 200", () => pm.response.to.have.status(200));
  pm.test("Retorna token JWT", () => pm.expect(pm.response.json().token).to.exist);
  pm.environment.set("token", pm.response.json().token);
```

## Endpoints — Sistema de Estoque

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/ativos` | Cadastrar ativo (físico ou não físico) |
| GET | `/ativos/{id}` | Consultar ativo por ID |
| GET | `/ativos?area=` | Listar ativos com filtro por área |
| PUT | `/ativos/{id}/movimentar` | Registrar movimentação |
| PATCH | `/ativos/{id}/baixa` | Dar baixa em um ativo |
| DELETE | `/ativos/{id}` | (não exposto — baixa é feita via PATCH, nunca exclusão física) |

### Exemplo de teste — cadastro
```
POST {{base_url}}/ativos
Headers: Authorization: Bearer {{token}}
Body: { "tipo": "notebook", "modelo": "Dell Latitude", "numero_serie": "SN12345" }

Tests:
  pm.test("Status 201", () => pm.response.to.have.status(201));
  pm.test("Retorna QR code gerado", () => pm.expect(pm.response.json().qr_code).to.exist);
  pm.test("Tempo de resposta < 2s", () => pm.expect(pm.response.responseTime).to.be.below(2000));
```

### Exemplo de teste — movimentação de ativo baixado (caso negativo, ver BUG001)
```
PUT {{base_url}}/ativos/{{ativo_baixado_id}}/movimentar
Body: { "novo_responsavel_id": "123" }

Tests:
  pm.test("Status 409 - conflito, ativo baixado", () => pm.response.to.have.status(409));
```

## Endpoints — Sales Agent IA

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/leads/buscar` | Buscar negócios por categoria/região |
| GET | `/leads/{id}/analise` | Consultar análise de reputação/site/Instagram |
| POST | `/leads/{id}/proposta` | Gerar e enviar proposta |
| GET | `/leads/{id}/status` | Consultar status do lead no funil |

### Exemplo de teste — geração de proposta
```
POST {{base_url_sales_agent}}/leads/{{lead_id}}/proposta
Headers: Authorization: Bearer {{token}}

Tests:
  pm.test("Status 200", () => pm.response.to.have.status(200));
  pm.test("Canal de envio correto", () => {
    const body = pm.response.json();
    pm.expect(["whatsapp", "email", "whatsapp_email"]).to.include(body.canal_envio);
  });
```

## Execução via Newman (CI)
```bash
newman run collection.json -e environment.json --reporters cli,junit --reporter-junit-export results.xml
```
