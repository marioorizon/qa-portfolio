# Estratégia de Testes

## Abordagem
Estratégia baseada em risco: prioriza fluxos críticos de negócio (cadastro/baixa de ativos, geração e envio de propostas) antes de casos de borda.

## Pirâmide de testes aplicada
- **Base — Testes de API:** validação de contrato, regras de negócio e integrações, via Postman/Newman
- **Meio — Testes E2E (UI):** fluxos críticos do usuário, via Cypress e Playwright
- **Topo — Testes manuais exploratórios:** cenários de exceção e usabilidade, difíceis de automatizar

## Tipos de teste e quando são aplicados
| Tipo | Quando |
|---|---|
| Smoke | A cada deploy em homologação, antes de liberar para testes completos |
| Sanity | Após correção pontual de bug, validando apenas a área afetada |
| Funcional | A cada nova funcionalidade/user story entregue |
| Regressão | Antes de cada release, via suíte automatizada no CI |
| UAT | Antes do go-live, com validação do PO sobre os critérios de aceite |

## Critérios de priorização de testes
Casos de teste classificados como **Crítico / Alto / Médio / Baixo**, com base no impacto de negócio caso a funcionalidade falhe (ex.: falha em baixa de ativo é crítica; falha em filtro de relatório é baixa).

## Ferramentas por camada
- API: Postman + Newman (CI)
- E2E: Cypress (fluxos principais) e Playwright (cross-browser)
- Performance: k6
- Dados de teste: scripts SQL dedicados
