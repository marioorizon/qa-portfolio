# Plano de Testes Mestre

**Projetos:** Sistema de Gestão de Estoque de Ativos de TI / Sales Agent IA

## Objetivo
Garantir que as funcionalidades entregues atendam aos requisitos funcionais e não funcionais definidos, com foco em cadastro, movimentação/fluxo principal, integrações e regras de negócio críticas.

## Escopo
**Incluso:** cadastro de ativos, movimentação, baixa, QR Code, alertas de ciclo de vida (Estoque); prospecção, análise de reputação, geração e envio de proposta, atendimento via bot (Sales Agent IA); testes de API, UI (E2E) e performance.
**Fora de escopo:** testes de infraestrutura/rede, testes de penetração (segurança ofensiva).

## Riscos
| Risco | Impacto | Mitigação |
|---|---|---|
| Regras de negócio complexas (elegibilidade, ciclo de vida) mal mapeadas | Alto | Revisão de casos de teste com o PO antes da execução |
| Integrações externas instáveis (corretora, WhatsApp, Google Maps) | Alto | Uso de mocks/stubs em ambiente de teste |
| Massa de dados inconsistente | Médio | Scripts SQL dedicados para geração/limpeza de massa |

## Cronograma
| Etapa | Duração estimada |
|---|---|
| Elaboração de casos de teste | 3 dias |
| Execução manual (funcional/regressão) | 4 dias |
| Automação (API + E2E) | 5 dias |
| Testes de performance | 2 dias |
| Consolidação e relatório final | 1 dia |

## Ambiente
Ambiente de homologação isolado, com banco de dados de teste e integrações externas mockadas.

## Ferramentas
Postman/Newman, Cypress, Playwright, k6, GitHub Actions, SQL.

## Equipe
1 QA (também responsável pelo produto — PO/QA).

## Critérios de Entrada
- Requisitos e critérios de aceite documentados e aprovados
- Ambiente de homologação disponível e estável

## Critérios de Saída
- 100% dos casos de teste "Must have" executados
- Sem bugs críticos ou bloqueantes em aberto
- Testes de regressão automatizados passando no pipeline de CI
