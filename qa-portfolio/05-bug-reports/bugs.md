# Bug Reports

---

### BUG001 — Movimentação permitida em ativo já baixado
**Severidade:** Alta | **Prioridade:** Alta
**Passos:** 1) Selecionar ativo com status "Baixado"; 2) Registrar movimentação para outro colaborador
**Resultado esperado:** sistema deve bloquear a movimentação
**Resultado atual:** sistema permite a movimentação normalmente, alterando o responsável de um ativo já baixado
**Ambiente:** Homologação
**Responsável:** Time de desenvolvimento
**Status:** Aberto

### BUG002 — QR Code duplicado ao cadastrar ativos em lote
**Severidade:** Alta | **Prioridade:** Alta
**Passos:** 1) Cadastrar múltiplos ativos em sequência rápida via importação
**Resultado esperado:** cada ativo recebe um QR Code único
**Resultado atual:** em cadastros simultâneos, dois ativos podem receber o mesmo QR Code
**Ambiente:** Homologação
**Responsável:** Time de desenvolvimento
**Status:** Corrigido

### BUG003 — Filtro de relatório por área não persiste ao paginar
**Severidade:** Baixa | **Prioridade:** Baixa
**Passos:** 1) Filtrar relatório por área; 2) Navegar para a página 2 dos resultados
**Resultado esperado:** filtro deve permanecer aplicado
**Resultado atual:** filtro é resetado ao mudar de página
**Ambiente:** Homologação
**Responsável:** Time de desenvolvimento
**Status:** Aberto

### BUG004 — Alerta de ciclo de vida não considera fuso horário
**Severidade:** Média | **Prioridade:** Média
**Passos:** 1) Configurar data de fim de ciclo de vida próxima da meia-noite
**Resultado esperado:** alerta gerado no dia correto conforme fuso local
**Resultado atual:** alerta é gerado com um dia de atraso
**Ambiente:** Homologação
**Responsável:** Time de desenvolvimento
**Status:** Aberto

### BUG005 — Cadastro de licença com data de validade retroativa é aceito
**Severidade:** Média | **Prioridade:** Média
**Passos:** ver CT003
**Resultado esperado:** sistema deve alertar/impedir data retroativa
**Resultado atual:** sistema salva normalmente, sem alerta
**Ambiente:** Homologação
**Responsável:** Time de desenvolvimento
**Status:** Aberto

### BUG006 — Histórico de movimentação não registra usuário responsável pela ação
**Severidade:** Média | **Prioridade:** Média
**Passos:** 1) Registrar movimentação de ativo
**Resultado esperado:** histórico deve indicar qual usuário realizou a movimentação
**Resultado atual:** histórico registra apenas data e novo responsável, sem indicar quem executou
**Ambiente:** Homologação
**Responsável:** Time de desenvolvimento
**Status:** Aberto

### BUG007 — Exportação de relatório trava com grande volume de ativos
**Severidade:** Alta | **Prioridade:** Média
**Passos:** 1) Gerar relatório com mais de 5.000 ativos
**Resultado esperado:** exportação concluída em tempo aceitável
**Resultado atual:** requisição expira (timeout) sem gerar o arquivo
**Ambiente:** Homologação
**Responsável:** Time de desenvolvimento
**Status:** Aberto

### BUG008 — QR Code não escaneável quando impresso em baixa resolução
**Severidade:** Baixa | **Prioridade:** Baixa
**Passos:** 1) Imprimir etiqueta de QR Code na impressora padrão do time
**Resultado esperado:** leitura do QR Code sem falhas
**Resultado atual:** leitor não reconhece o código em impressões de baixa resolução
**Ambiente:** Produção
**Responsável:** Time de desenvolvimento
**Status:** Aberto

### BUG009 — Baixa de ativo não bloqueia edição de dados cadastrais
**Severidade:** Média | **Prioridade:** Média
**Passos:** 1) Selecionar ativo já baixado; 2) Editar modelo/número de série
**Resultado esperado:** dados de ativo baixado não deveriam ser editáveis
**Resultado atual:** edição é permitida normalmente
**Ambiente:** Homologação
**Responsável:** Time de desenvolvimento
**Status:** Aberto

### BUG010 — Campo de busca de colaborador (RH) não ignora acentuação
**Severidade:** Baixa | **Prioridade:** Baixa
**Passos:** 1) Buscar colaborador digitando nome sem acento
**Resultado esperado:** busca deve encontrar o colaborador independente de acentuação
**Resultado atual:** busca não retorna resultado se o nome cadastrado tiver acento
**Ambiente:** Homologação
**Responsável:** Time de desenvolvimento
**Status:** Corrigido

---

### BUG011 — Busca por categoria retorna negócios fora da região definida
**Severidade:** Média | **Prioridade:** Média
**Passos:** 1) Buscar categoria "academias" limitando por raio de 10km
**Resultado esperado:** somente negócios dentro do raio definido
**Resultado atual:** alguns resultados retornam fora do raio configurado
**Ambiente:** Homologação
**Responsável:** Time de desenvolvimento
**Status:** Aberto

### BUG012 — Erro ao analisar reputação de negócio sem avaliações
**Severidade:** Alta | **Prioridade:** Alta
**Passos:** ver CT014
**Resultado esperado:** sistema deve tratar ausência de dados
**Resultado atual:** exceção não tratada interrompe o processamento do lead
**Ambiente:** Homologação
**Responsável:** Time de desenvolvimento
**Status:** Corrigido

### BUG013 — Proposta enviada em duplicidade para o mesmo lead
**Severidade:** Alta | **Prioridade:** Alta
**Passos:** 1) Reprocessar um lote de leads que já recebeu proposta
**Resultado esperado:** sistema não deve reenviar proposta para lead já contatado
**Resultado atual:** proposta é enviada novamente, gerando duplicidade
**Ambiente:** Homologação
**Responsável:** Time de desenvolvimento
**Status:** Aberto

### BUG014 — Análise de Instagram falha para perfis privados
**Severidade:** Baixa | **Prioridade:** Baixa
**Passos:** 1) Rodar análise de Instagram para negócio com perfil privado
**Resultado esperado:** sistema deve sinalizar "perfil privado — sem dados" e seguir o fluxo
**Resultado atual:** processo trava aguardando dados que nunca chegam
**Ambiente:** Homologação
**Responsável:** Time de desenvolvimento
**Status:** Aberto

### BUG015 — Mensagem do bot não reconhece resposta fora do padrão esperado
**Severidade:** Média | **Prioridade:** Média
**Passos:** 1) Responder à proposta do bot com uma mensagem de áudio
**Resultado esperado:** bot deve solicitar mensagem em texto de forma amigável
**Resultado atual:** bot não responde, conversa fica sem retorno
**Ambiente:** Produção
**Responsável:** Time de desenvolvimento
**Status:** Aberto

### BUG016 — Status do lead não atualiza para "respondido" em tempo real
**Severidade:** Baixa | **Prioridade:** Baixa
**Passos:** 1) Cliente responde à proposta; 2) Consultar painel de leads imediatamente
**Resultado esperado:** status atualizado em tempo real
**Resultado atual:** status leva alguns minutos para refletir a resposta
**Ambiente:** Homologação
**Responsável:** Time de desenvolvimento
**Status:** Aberto

### BUG017 — E-mail de proposta cai em spam com frequência
**Severidade:** Média | **Prioridade:** Alta
**Passos:** 1) Enviar proposta por e-mail para uma amostra de leads
**Resultado esperado:** entrega na caixa de entrada principal
**Resultado atual:** taxa relevante de e-mails caindo em spam
**Ambiente:** Produção
**Responsável:** Time de desenvolvimento
**Status:** Aberto

### BUG018 — Contexto da conversa não é repassado ao atendimento humano
**Severidade:** Alta | **Prioridade:** Alta
**Passos:** ver CT019
**Resultado esperado:** histórico da conversa com o bot deve ser visível no atendimento humano
**Resultado atual:** atendimento humano começa do zero, sem contexto
**Ambiente:** Homologação
**Responsável:** Time de desenvolvimento
**Status:** Aberto
