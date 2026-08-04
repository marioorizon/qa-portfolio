# Checklist de Testes — Smoke / Regressão

## Smoke (executar a cada deploy)
- [ ] Login/autenticação funcionando
- [ ] Cadastro de ativo físico funcionando
- [ ] Cadastro de ativo não físico funcionando
- [ ] Geração de QR Code funcionando
- [ ] Busca de negócios por categoria retorna resultados
- [ ] Envio de proposta (WhatsApp ou e-mail) funcionando

## Regressão (executar antes de cada release)
- [ ] Todos os casos de teste "Must have" do plano mestre
- [ ] Fluxo completo de movimentação e baixa de ativo
- [ ] Fluxo completo de análise → proposta → atendimento bot → transferência humana
- [ ] Relatórios de inventário com filtros
- [ ] Histórico de movimentações íntegro (não editável)
- [ ] Suíte automatizada (Cypress + Playwright + Postman) passando no CI

## Sanity (após correção de bug pontual)
- [ ] Validar apenas a funcionalidade corrigida
- [ ] Validar funcionalidades diretamente relacionadas/dependentes
