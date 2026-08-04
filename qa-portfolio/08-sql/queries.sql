-- Queries de apoio à validação de dados e geração de massa de teste

-- 1. Ativos sem movimentação nos últimos 180 dias (candidatos a revisão de status)
SELECT a.id, a.tipo, a.modelo, a.status
FROM ativos a
LEFT JOIN movimentacoes m ON m.ativo_id = a.id
WHERE m.id IS NULL
   OR a.id NOT IN (
       SELECT ativo_id FROM movimentacoes WHERE data_movimentacao >= NOW() - INTERVAL '180 days'
   );

-- 2. Verificar QR Codes duplicados (validação do BUG002)
SELECT qr_code, COUNT(*) AS total
FROM ativos
GROUP BY qr_code
HAVING COUNT(*) > 1;

-- 3. Ativos com data de fim de ciclo de vida nos próximos 30 dias
SELECT id, tipo, modelo, data_fim_ciclo_vida
FROM ativos
WHERE data_fim_ciclo_vida BETWEEN NOW() AND NOW() + INTERVAL '30 days'
ORDER BY data_fim_ciclo_vida ASC;

-- 4. Licenças com data de validade retroativa (validação do BUG005)
SELECT id, nome_software, data_validade
FROM ativos
WHERE tipo = 'licenca'
  AND data_validade < CURRENT_DATE;

-- 5. Ativos vinculados a um colaborador específico (uso do RH no offboarding)
SELECT a.id, a.tipo, a.modelo, a.status
FROM ativos a
JOIN colaboradores c ON c.id = a.colaborador_id
WHERE c.nome ILIKE '%' || :nome_colaborador || '%';

-- 6. Leads sem nenhum contato disponível (WhatsApp e e-mail nulos)
SELECT id, nome_negocio, categoria
FROM leads
WHERE whatsapp IS NULL
  AND email IS NULL;

-- 7. Leads que receberam proposta em duplicidade (validação do BUG013)
SELECT lead_id, COUNT(*) AS total_propostas
FROM propostas_enviadas
GROUP BY lead_id
HAVING COUNT(*) > 1;

-- 8. Massa de teste: gerar N ativos fictícios para carga
INSERT INTO ativos (tipo, modelo, numero_serie, status)
SELECT 'notebook', 'Modelo Teste ' || g, 'SN-TESTE-' || g, 'Disponível'
FROM generate_series(1, 1000) AS g;
