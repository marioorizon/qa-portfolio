# Casos de Teste — Manual

Cobrindo os projetos **Sistema de Gestão de Estoque** (CT001–CT012) e **Sales Agent IA** (CT013–CT020).

---

### CT001 — Cadastro de ativo físico com dados válidos
**Pré-condição:** usuário autenticado como analista de TI
**Passos:** 1) Acessar tela de cadastro; 2) Preencher tipo, modelo e nº de série; 3) Salvar
**Resultado esperado:** ativo criado, QR Code gerado, status "Disponível"
**Resultado obtido:** conforme esperado
**Status:** Passou

### CT002 — Cadastro de ativo físico sem número de série (campo obrigatório)
**Pré-condição:** usuário autenticado
**Passos:** 1) Acessar tela de cadastro; 2) Deixar nº de série em branco; 3) Tentar salvar
**Resultado esperado:** sistema bloqueia o salvamento e exibe mensagem de campo obrigatório
**Resultado obtido:** conforme esperado
**Status:** Passou

### CT003 — Cadastro de licença de software com data de validade retroativa
**Pré-condição:** usuário autenticado
**Passos:** 1) Acessar cadastro de ativo não físico; 2) Informar data de validade anterior à data atual; 3) Salvar
**Resultado esperado:** sistema deve alertar ou impedir data retroativa
**Resultado obtido:** sistema permitiu salvar sem alerta
**Status:** Falhou (ver BUG005)

### CT004 — Geração de QR Code único por ativo
**Pré-condição:** dois ativos cadastrados
**Passos:** 1) Consultar QR Code do ativo A; 2) Consultar QR Code do ativo B
**Resultado esperado:** códigos distintos entre si
**Resultado obtido:** conforme esperado
**Status:** Passou

### CT005 — Movimentação de ativo entre colaboradores
**Pré-condição:** ativo com status "Em uso" vinculado ao colaborador A
**Passos:** 1) Selecionar ativo; 2) Registrar movimentação para colaborador B
**Resultado esperado:** responsável atualizado para colaborador B, histórico registrado
**Resultado obtido:** conforme esperado
**Status:** Passou

### CT006 — Movimentação de ativo já baixado
**Pré-condição:** ativo com status "Baixado"
**Passos:** 1) Tentar registrar movimentação para esse ativo
**Resultado esperado:** sistema deve impedir a movimentação
**Resultado obtido:** sistema permitiu a movimentação
**Status:** Falhou (ver BUG001)

### CT007 — Baixa de ativo com motivo obrigatório
**Pré-condição:** ativo com status "Disponível"
**Passos:** 1) Selecionar "Dar baixa"; 2) Tentar confirmar sem informar o motivo
**Resultado esperado:** sistema bloqueia sem motivo preenchido
**Resultado obtido:** conforme esperado
**Status:** Passou

### CT008 — Consulta de ativo via leitura de QR Code
**Pré-condição:** ativo cadastrado com QR Code
**Passos:** 1) Escanear o QR Code do ativo
**Resultado esperado:** exibição dos dados atuais e histórico do ativo
**Resultado obtido:** conforme esperado
**Status:** Passou

### CT009 — Alerta de fim de ciclo de vida
**Pré-condição:** ativo com data de fim de ciclo de vida próxima (configurado)
**Passos:** 1) Aguardar/rodar job de verificação de alertas
**Resultado esperado:** alerta gerado e visível para o time de TI
**Resultado obtido:** conforme esperado
**Status:** Passou

### CT010 — Relatório de inventário filtrado por área
**Pré-condição:** ativos cadastrados em múltiplas áreas
**Passos:** 1) Acessar relatório; 2) Filtrar por uma área específica
**Resultado esperado:** listagem exibe apenas ativos da área selecionada
**Resultado obtido:** conforme esperado
**Status:** Passou

### CT011 — Histórico de movimentações não editável
**Pré-condição:** ativo com histórico de ao menos 2 movimentações
**Passos:** 1) Tentar editar um registro do histórico
**Resultado esperado:** sistema não deve permitir edição, apenas complementação
**Resultado obtido:** conforme esperado
**Status:** Passou

### CT012 — Consulta de ativos por colaborador em desligamento (RH)
**Pré-condição:** colaborador com 2 ativos vinculados
**Passos:** 1) Acessar consulta de RH; 2) Buscar pelo nome do colaborador
**Resultado esperado:** listagem com os 2 ativos vinculados
**Resultado obtido:** conforme esperado
**Status:** Passou

---

### CT013 — Busca de negócios por categoria no Google Maps
**Pré-condição:** categoria de negócio configurada
**Passos:** 1) Executar busca para a categoria "farmácias" em uma região
**Resultado esperado:** lista de negócios retornada com dados públicos (nome, avaliação, contato)
**Resultado obtido:** conforme esperado
**Status:** Passou

### CT014 — Análise de reputação de negócio sem avaliações
**Pré-condição:** negócio encontrado sem nenhuma avaliação no Google
**Passos:** 1) Rodar análise de reputação para esse negócio
**Resultado esperado:** sistema deve tratar ausência de avaliações sem erro, sinalizando "sem dados"
**Resultado obtido:** sistema retornou erro ao tentar calcular a média
**Status:** Falhou (ver BUG012)

### CT015 — Análise de site de negócio com link quebrado
**Pré-condição:** negócio com site cadastrado no Google, mas fora do ar
**Passos:** 1) Rodar análise de site
**Resultado esperado:** sistema deve identificar site indisponível e seguir análise sem travar o fluxo
**Resultado obtido:** conforme esperado
**Status:** Passou

### CT016 — Geração de proposta apenas com WhatsApp disponível
**Pré-condição:** negócio sem e-mail cadastrado, com WhatsApp disponível
**Passos:** 1) Gerar proposta para esse negócio
**Resultado esperado:** envio apenas via WhatsApp, sem tentativa de envio por e-mail
**Resultado obtido:** conforme esperado
**Status:** Passou

### CT017 — Geração de proposta sem WhatsApp nem e-mail disponíveis
**Pré-condição:** negócio sem nenhum contato disponível
**Passos:** 1) Tentar gerar proposta
**Resultado esperado:** sistema não deve tentar enviar e deve marcar o lead como "sem contato disponível"
**Resultado obtido:** conforme esperado
**Status:** Passou

### CT018 — Primeiro atendimento do bot após resposta do cliente
**Pré-condição:** cliente respondeu à proposta recebida
**Passos:** 1) Cliente envia mensagem de interesse
**Resultado esperado:** bot inicia atendimento automaticamente
**Resultado obtido:** conforme esperado
**Status:** Passou

### CT019 — Transferência para atendimento humano após aprovação
**Pré-condição:** cliente em atendimento com o bot aprova o orçamento
**Passos:** 1) Cliente confirma aprovação
**Resultado esperado:** conversa transferida para o atendimento humano, com contexto preservado
**Resultado obtido:** contexto da conversa não foi repassado ao atendimento humano
**Status:** Falhou (ver BUG018)

### CT020 — Registro de status do lead ao longo do funil
**Pré-condição:** lead passou por análise, envio de proposta e resposta
**Passos:** 1) Consultar status do lead no painel
**Resultado esperado:** status refletindo a etapa correta do funil (analisado → contatado → respondido)
**Resultado obtido:** conforme esperado
**Status:** Passou
