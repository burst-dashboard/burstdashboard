import type { MetricDefinition, MetricCategory } from './types';

// Catálogo completo de métricas do Meta Marketing API (Insights endpoint v19.0+).
// Agrupado por categoria. Inclui: fields nativos, action_types comuns,
// breakdowns de placement/demografia. O usuário escolhe quais quer no relatório.

export const METRICS: MetricDefinition[] = [
  // ============ IDENTIFICAÇÃO ============
  { key: 'account_id', label: 'ID da Conta', description: 'ID da conta de anúncio (act_xxx)', category: 'identificacao', format: 'text' },
  { key: 'account_name', label: 'Nome da Conta', description: 'Nome da conta de anúncio', category: 'identificacao', format: 'text' },
  { key: 'account_currency', label: 'Moeda da Conta', description: 'Moeda usada (BRL, USD…)', category: 'identificacao', format: 'text' },
  { key: 'campaign_id', label: 'ID da Campanha', description: 'ID único da campanha', category: 'identificacao', format: 'text' },
  { key: 'campaign_name', label: 'Nome da Campanha', description: 'Nome da campanha', category: 'identificacao', format: 'text' },
  { key: 'adset_id', label: 'ID do Conjunto', description: 'ID do conjunto de anúncios', category: 'identificacao', format: 'text' },
  { key: 'adset_name', label: 'Nome do Conjunto', description: 'Nome do conjunto de anúncios', category: 'identificacao', format: 'text' },
  { key: 'ad_id', label: 'ID do Anúncio', description: 'ID único do anúncio', category: 'identificacao', format: 'text' },
  { key: 'ad_name', label: 'Nome do Anúncio', description: 'Nome do anúncio', category: 'identificacao', format: 'text' },
  { key: 'date_start', label: 'Data de Início', description: 'Início do período', category: 'identificacao', format: 'text' },
  { key: 'date_stop', label: 'Data de Fim', description: 'Fim do período', category: 'identificacao', format: 'text' },
  { key: 'created_time', label: 'Criado em', description: 'Data de criação', category: 'identificacao', format: 'text' },
  { key: 'updated_time', label: 'Atualizado em', description: 'Data da última atualização', category: 'identificacao', format: 'text' },
  { key: 'adset_start', label: 'Início do Conjunto', description: 'Data de início do conjunto', category: 'identificacao', format: 'text' },
  { key: 'adset_end', label: 'Fim do Conjunto', description: 'Data de fim do conjunto', category: 'identificacao', format: 'text' },
  { key: 'labels', label: 'Labels', description: 'Etiquetas aplicadas', category: 'identificacao', format: 'text' },
  { key: 'location', label: 'Localização', description: 'Local de entrega', category: 'identificacao', format: 'text' },
  { key: 'place_page_name', label: 'Nome da Página de Local', description: 'Nome da página de localização', category: 'identificacao', format: 'text' },

  // ============ OBJETIVO / CONFIGURAÇÃO ============
  { key: 'objective', label: 'Objetivo', description: 'Objetivo da campanha (REACH, MESSAGES…)', category: 'objetivo', format: 'text' },
  { key: 'optimization_goal', label: 'Meta de Otimização', description: 'O que o algoritmo está otimizando', category: 'objetivo', format: 'text' },
  { key: 'buying_type', label: 'Tipo de Compra', description: 'AUCTION ou RESERVED', category: 'objetivo', format: 'text' },
  { key: 'attribution_setting', label: 'Janela de Atribuição', description: 'Configuração da janela de atribuição', category: 'objetivo', format: 'text' },
  { key: 'auction_bid', label: 'Lance do Leilão', description: 'Valor do lance', category: 'objetivo', format: 'currency' },
  { key: 'auction_competitiveness', label: 'Competitividade do Leilão', description: 'Nível de competição', category: 'objetivo', format: 'text' },
  { key: 'auction_max_competitor_bid', label: 'Lance Máx do Concorrente', description: 'Maior lance concorrente', category: 'objetivo', format: 'currency' },
  { key: 'wish_bid', label: 'Lance Desejado', description: 'Lance ideal', category: 'objetivo', format: 'currency' },
  { key: 'age_targeting', label: 'Segmentação por Idade', description: 'Faixa etária alvo', category: 'objetivo', format: 'text' },
  { key: 'gender_targeting', label: 'Segmentação por Gênero', description: 'Gênero alvo', category: 'objetivo', format: 'text' },

  // ============ CUSTOS ============
  { key: 'spend', label: 'Valor Gasto', description: 'Valor total investido no período', category: 'custos', format: 'currency' },
  { key: 'cpm', label: 'CPM', description: 'Custo por mil impressões', category: 'custos', format: 'currency' },
  { key: 'cpc', label: 'CPC', description: 'Custo por clique (todos)', category: 'custos', format: 'currency' },
  { key: 'cpp', label: 'CPP', description: 'Custo por mil pessoas alcançadas', category: 'custos', format: 'currency' },
  { key: 'cost_per_inline_link_click', label: 'Custo por Clique no Link', description: 'CPC do clique no link (inline)', category: 'custos', format: 'currency' },
  { key: 'cost_per_inline_post_engagement', label: 'Custo por Engajamento', description: 'Custo por engajamento na publicação', category: 'custos', format: 'currency' },
  { key: 'cost_per_unique_click', label: 'Custo por Clique Único', description: 'Custo por clique de pessoa única', category: 'custos', format: 'currency' },
  { key: 'cost_per_unique_inline_link_click', label: 'Custo por Clique Único no Link', description: 'Custo por clique único no link', category: 'custos', format: 'currency' },
  { key: 'cost_per_outbound_click', label: 'Custo por Clique de Saída', description: 'Custo por clique que saiu do Facebook', category: 'custos', format: 'currency' },
  { key: 'cost_per_unique_outbound_click', label: 'Custo por Clique Único de Saída', description: 'Custo por clique único de saída', category: 'custos', format: 'currency' },
  { key: 'cost_per_action_type', label: 'Custo por Ação (por tipo)', description: 'Custo por cada tipo de ação', category: 'custos', format: 'currency' },
  { key: 'cost_per_unique_action_type', label: 'Custo por Ação Única (por tipo)', description: 'Custo por ação única por tipo', category: 'custos', format: 'currency' },
  { key: 'cost_per_conversion', label: 'Custo por Conversão', description: 'Custo médio por conversão', category: 'custos', format: 'currency' },
  { key: 'cost_per_unique_conversion', label: 'Custo por Conversão Única', description: 'Custo por conversão de pessoa única', category: 'custos', format: 'currency' },
  { key: 'cost_per_thruplay', label: 'Custo por ThruPlay', description: 'Custo por reprodução completa de vídeo', category: 'custos', format: 'currency' },
  { key: 'cost_per_15_sec_video_view', label: 'Custo por View de 15s', description: 'Custo por reprodução de 15s', category: 'custos', format: 'currency' },
  { key: 'cost_per_2_sec_continuous_video_view', label: 'Custo por View Contínuo 2s', description: 'Custo por reprodução contínua de 2s', category: 'custos', format: 'currency' },
  { key: 'cost_per_estimated_ad_recallers', label: 'Custo por Lembrança Estimada', description: 'Custo por pessoa que lembraria do anúncio', category: 'custos', format: 'currency' },
  { key: 'cost_per_dda_countby_convs', label: 'Custo por Conversão DDA', description: 'Custo por conversão atribuída por dados', category: 'custos', format: 'currency' },
  { key: 'cost_per_one_thousand_ad_impression', label: 'Custo por Mil Impressões de Anúncio', description: 'Custo por 1.000 impressões', category: 'custos', format: 'currency' },
  { key: 'cost_per_messaging_conversation_started_7d', label: 'Custo por Conversa Iniciada (7d)', description: 'Custo por nova conversa via mensagens', category: 'custos', format: 'currency' },
  { key: 'cost_per_lead', label: 'Custo por Lead', description: 'Custo médio por lead gerado', category: 'custos', format: 'currency' },
  { key: 'cost_per_ad_click', label: 'Custo por Clique no Anúncio', description: 'Custo por clique', category: 'custos', format: 'currency' },
  { key: 'cost_per_conversion_lead', label: 'Custo por Lead de Conversão', description: 'Custo por lead de conversão', category: 'custos', format: 'currency' },
  { key: 'social_spend', label: 'Gasto Social', description: 'Gasto exibido com prova social', category: 'custos', format: 'currency' },

  // ============ ALCANCE / IMPRESSÕES ============
  { key: 'reach', label: 'Alcance', description: 'Número de pessoas únicas que viram o anúncio', category: 'alcance', format: 'number' },
  { key: 'impressions', label: 'Impressões', description: 'Total de vezes que o anúncio foi exibido', category: 'alcance', format: 'number' },
  { key: 'frequency', label: 'Frequência', description: 'Média de vezes que cada pessoa viu o anúncio', category: 'alcance', format: 'ratio' },
  { key: 'full_view_impressions', label: 'Impressões com Visualização Completa', description: 'Impressões 100% visíveis', category: 'alcance', format: 'number' },
  { key: 'full_view_reach', label: 'Alcance com Visualização Completa', description: 'Pessoas que viram 100% do anúncio', category: 'alcance', format: 'number' },

  // ============ CLIQUES / CTR ============
  { key: 'clicks', label: 'Cliques (todos)', description: 'Total de cliques no anúncio', category: 'cliques', format: 'number' },
  { key: 'unique_clicks', label: 'Cliques Únicos', description: 'Pessoas únicas que clicaram', category: 'cliques', format: 'number' },
  { key: 'inline_link_clicks', label: 'Cliques no Link', description: 'Cliques no link do anúncio', category: 'cliques', format: 'number' },
  { key: 'unique_inline_link_clicks', label: 'Cliques Únicos no Link', description: 'Pessoas únicas que clicaram no link', category: 'cliques', format: 'number' },
  { key: 'outbound_clicks', label: 'Cliques de Saída', description: 'Cliques que saíram do Facebook', category: 'cliques', format: 'number' },
  { key: 'unique_outbound_clicks', label: 'Cliques Únicos de Saída', description: 'Pessoas únicas com clique de saída', category: 'cliques', format: 'number' },
  { key: 'ctr', label: 'CTR (todos)', description: 'Taxa de cliques sobre impressões', category: 'cliques', format: 'percent' },
  { key: 'unique_ctr', label: 'CTR Único', description: 'CTR de pessoas únicas', category: 'cliques', format: 'percent' },
  { key: 'inline_link_click_ctr', label: 'CTR do Link', description: 'CTR específico do link', category: 'cliques', format: 'percent' },
  { key: 'unique_inline_link_click_ctr', label: 'CTR Único do Link', description: 'CTR único de cliques no link', category: 'cliques', format: 'percent' },
  { key: 'unique_link_clicks_ctr', label: 'CTR de Cliques Únicos no Link', description: 'CTR de cliques únicos', category: 'cliques', format: 'percent' },
  { key: 'outbound_clicks_ctr', label: 'CTR de Cliques de Saída', description: 'CTR dos cliques de saída', category: 'cliques', format: 'percent' },
  { key: 'unique_outbound_clicks_ctr', label: 'CTR de Cliques Únicos de Saída', description: 'CTR único de cliques de saída', category: 'cliques', format: 'percent' },
  { key: 'website_ctr', label: 'CTR do Site', description: 'CTR específico para o site', category: 'cliques', format: 'percent' },

  // ============ ENGAJAMENTO ============
  { key: 'inline_post_engagement', label: 'Engajamento na Publicação', description: 'Total de engajamentos', category: 'engajamento', format: 'number' },
  { key: 'post_engagement', label: 'Post Engagement (action)', description: 'Engajamento via actions', category: 'engajamento', format: 'number' },
  { key: 'page_engagement', label: 'Engajamento na Página', description: 'Engajamentos na fan page', category: 'engajamento', format: 'number' },
  { key: 'post_reactions', label: 'Reações', description: 'Curtidas, amei, etc.', category: 'engajamento', format: 'number' },
  { key: 'post_shares', label: 'Compartilhamentos', description: 'Vezes que o post foi compartilhado', category: 'engajamento', format: 'number' },
  { key: 'post_comments', label: 'Comentários', description: 'Total de comentários', category: 'engajamento', format: 'number' },
  { key: 'post_saves', label: 'Salvamentos', description: 'Vezes que o post foi salvo', category: 'engajamento', format: 'number' },
  { key: 'page_likes', label: 'Curtidas na Página', description: 'Novas curtidas na página', category: 'engajamento', format: 'number' },
  { key: 'profile_visits', label: 'Visitas ao Perfil', description: 'Pessoas que visitaram o perfil', category: 'engajamento', format: 'number' },
  { key: 'onsite_conversion.profile_visit', label: 'Visita ao Perfil (action)', description: 'Visitas ao perfil via action', category: 'engajamento', format: 'number' },
  { key: 'interactive_component_tap', label: 'Toque em Componente Interativo', description: 'Toques em stickers, polls, etc.', category: 'engajamento', format: 'number' },

  // ============ VÍDEO ============
  { key: 'video_play_actions', label: 'Reproduções de Vídeo', description: 'Total de reproduções (≥3s)', category: 'video', format: 'number' },
  { key: 'video_continuous_2_sec_watched_actions', label: 'Reproduções Contínuas 2s', description: 'Reproduções contínuas de 2 segundos', category: 'video', format: 'number' },
  { key: 'unique_video_continuous_2_sec_watched_actions', label: 'Reproduções Contínuas 2s Únicas', description: 'Pessoas únicas com 2s contínuos', category: 'video', format: 'number' },
  { key: 'video_15_sec_watched_actions', label: 'Reproduções de 15s', description: 'Vídeos assistidos por 15s', category: 'video', format: 'number' },
  { key: 'unique_video_view_15_sec', label: 'Reproduções Únicas de 15s', description: 'Pessoas únicas com 15s', category: 'video', format: 'number' },
  { key: 'video_30_sec_watched_actions', label: 'Reproduções de 30s', description: 'Vídeos assistidos por 30s', category: 'video', format: 'number' },
  { key: 'video_thruplay_watched_actions', label: 'ThruPlay (15s ou completo)', description: 'Reprodução completa ou 15s', category: 'video', format: 'number' },
  { key: 'video_p25_watched_actions', label: 'Visualização 25%', description: 'Pessoas que assistiram 25%', category: 'video', format: 'number' },
  { key: 'video_p50_watched_actions', label: 'Visualização 50%', description: 'Pessoas que assistiram 50%', category: 'video', format: 'number' },
  { key: 'video_p75_watched_actions', label: 'Visualização 75%', description: 'Pessoas que assistiram 75%', category: 'video', format: 'number' },
  { key: 'video_p95_watched_actions', label: 'Visualização 95%', description: 'Pessoas que assistiram 95%', category: 'video', format: 'number' },
  { key: 'video_p100_watched_actions', label: 'Visualização 100%', description: 'Pessoas que assistiram completo', category: 'video', format: 'number' },
  { key: 'video_avg_time_watched_actions', label: 'Tempo Médio Assistido', description: 'Duração média de visualização', category: 'video', format: 'duration' },
  { key: 'video_time_watched_actions', label: 'Tempo Total Assistido', description: 'Soma do tempo assistido', category: 'video', format: 'duration' },
  { key: 'video_play_curve_actions', label: 'Curva de Reprodução', description: 'Curva de retenção do vídeo', category: 'video', format: 'text' },
  { key: 'video_play_retention_0_to_15s_actions', label: 'Retenção 0–15s', description: 'Retenção dos primeiros 15s', category: 'video', format: 'number' },
  { key: 'video_play_retention_20_to_60s_actions', label: 'Retenção 20–60s', description: 'Retenção entre 20s e 60s', category: 'video', format: 'number' },
  { key: 'video_play_retention_graph_actions', label: 'Gráfico de Retenção', description: 'Dados completos de retenção', category: 'video', format: 'text' },
  { key: 'canvas_avg_view_time', label: 'Tempo Médio no Canvas', description: 'Duração média no Instant Experience', category: 'video', format: 'duration' },
  { key: 'canvas_avg_view_percent', label: '% Médio do Canvas Visto', description: '% médio visualizado do Canvas', category: 'video', format: 'percent' },

  // ============ MENSAGENS (essencial para dentista/Burst) ============
  { key: 'onsite_conversion.messaging_conversation_started_7d', label: 'Conversas Iniciadas (7d)', description: 'Pessoas que começaram conversa nos últimos 7d', category: 'mensagens', format: 'number' },
  { key: 'messaging_conversations_started_7d', label: 'Conversas Iniciadas (legado)', description: 'Métrica antiga de conversas iniciadas', category: 'mensagens', format: 'number', legacy: true },
  { key: 'onsite_conversion.messaging_first_reply', label: 'Primeira Resposta', description: 'Primeiras respostas em conversas', category: 'mensagens', format: 'number' },
  { key: 'onsite_conversion.messaging_user_subscribed', label: 'Usuário Inscrito (msg)', description: 'Inscrições via mensagens', category: 'mensagens', format: 'number' },
  { key: 'onsite_conversion.messaging_user_unsubscribed', label: 'Usuário Cancelou Inscrição', description: 'Cancelamentos via mensagens', category: 'mensagens', format: 'number' },
  { key: 'onsite_conversion.total_messaging_connection', label: 'Conexões via Mensagens', description: 'Total de conexões em mensagens', category: 'mensagens', format: 'number' },
  { key: 'new_messaging_contacts', label: 'Novos Contatos via Mensagem', description: 'Contatos novos por mensagens', category: 'mensagens', format: 'number' },
  { key: 'messaging_conversation_started_per_user', label: 'Conversas Iniciadas por Usuário', description: 'Média de conversas iniciadas por pessoa', category: 'mensagens', format: 'ratio' },

  // ============ CONVERSÕES / AÇÕES ============
  { key: 'actions', label: 'Ações (todos os tipos)', description: 'Lista completa de ações por tipo', category: 'conversoes', format: 'number' },
  { key: 'action_values', label: 'Valor das Ações', description: 'Valor monetário das ações', category: 'conversoes', format: 'currency' },
  { key: 'unique_actions', label: 'Ações Únicas', description: 'Ações por pessoa única', category: 'conversoes', format: 'number' },
  { key: 'conversions', label: 'Conversões', description: 'Total de conversões', category: 'conversoes', format: 'number' },
  { key: 'conversion_values', label: 'Valor das Conversões', description: 'Valor monetário das conversões', category: 'conversoes', format: 'currency' },
  { key: 'unique_conversions', label: 'Conversões Únicas', description: 'Conversões por pessoa única', category: 'conversoes', format: 'number' },
  { key: 'catalog_segment_actions', label: 'Ações por Segmento (catálogo)', description: 'Ações por segmento do catálogo', category: 'conversoes', format: 'number' },
  { key: 'catalog_segment_value', label: 'Valor por Segmento (catálogo)', description: 'Valor por segmento', category: 'conversoes', format: 'currency' },
  { key: 'catalog_segment_value_mobile_purchase_roas', label: 'ROAS Mobile (segmento)', description: 'ROAS de compras mobile por segmento', category: 'conversoes', format: 'ratio' },
  { key: 'catalog_segment_value_omni_purchase_roas', label: 'ROAS Omni (segmento)', description: 'ROAS omni por segmento', category: 'conversoes', format: 'ratio' },
  { key: 'catalog_segment_value_website_purchase_roas', label: 'ROAS Site (segmento)', description: 'ROAS de site por segmento', category: 'conversoes', format: 'ratio' },
  { key: 'converted_product_quantity', label: 'Qtd. Produtos Convertidos', description: 'Quantidade de produtos vendidos', category: 'conversoes', format: 'number' },
  { key: 'converted_product_value', label: 'Valor de Produtos Convertidos', description: 'Valor dos produtos vendidos', category: 'conversoes', format: 'currency' },
  { key: 'qualifying_question_qualify_answer_rate', label: 'Taxa de Qualificação', description: 'Taxa de respostas que qualificam', category: 'conversoes', format: 'percent' },
  { key: 'dda_results', label: 'Resultados DDA', description: 'Resultados por atribuição de dados', category: 'conversoes', format: 'number' },
  { key: 'dda_countby_convs', label: 'Contagem por Conversões DDA', description: 'Contagem DDA', category: 'conversoes', format: 'number' },
  { key: 'conversion_lead_rate', label: 'Taxa de Lead de Conversão', description: 'Taxa de conversão para lead', category: 'conversoes', format: 'percent' },
  { key: 'total_postbacks', label: 'Postbacks Totais', description: 'Postbacks SKAdNetwork', category: 'conversoes', format: 'number' },
  { key: 'total_postbacks_detailed', label: 'Postbacks Detalhados', description: 'Postbacks com detalhe', category: 'conversoes', format: 'number' },
  { key: 'total_postbacks_detailed_v4', label: 'Postbacks Detalhados v4', description: 'Postbacks v4', category: 'conversoes', format: 'number' },

  // ============ LEADS ============
  { key: 'leads', label: 'Leads', description: 'Total de leads gerados', category: 'leads', format: 'number' },
  { key: 'onsite_conversion.lead_grouped', label: 'Leads no Site', description: 'Leads via Lead Ads agrupados', category: 'leads', format: 'number' },
  { key: 'offsite_conversion.fb_pixel_lead', label: 'Leads via Pixel', description: 'Leads via Pixel do Facebook', category: 'leads', format: 'number' },
  { key: 'lead_value', label: 'Valor de Leads', description: 'Valor monetário dos leads', category: 'leads', format: 'currency' },

  // ============ E-COMMERCE / COMPRAS ============
  { key: 'purchase_roas', label: 'ROAS', description: 'Retorno sobre o gasto com anúncios', category: 'compras_ecommerce', format: 'ratio' },
  { key: 'mobile_app_purchase_roas', label: 'ROAS Mobile App', description: 'ROAS de compras em app mobile', category: 'compras_ecommerce', format: 'ratio' },
  { key: 'website_purchase_roas', label: 'ROAS Site', description: 'ROAS de compras no site', category: 'compras_ecommerce', format: 'ratio' },
  { key: 'offsite_conversion.fb_pixel_purchase', label: 'Compras via Pixel', description: 'Compras rastreadas pelo Pixel', category: 'compras_ecommerce', format: 'number' },
  { key: 'offsite_conversion.fb_pixel_view_content', label: 'View Content (Pixel)', description: 'Visualizações de conteúdo via Pixel', category: 'compras_ecommerce', format: 'number' },
  { key: 'offsite_conversion.fb_pixel_initiate_checkout', label: 'Iniciou Checkout (Pixel)', description: 'Iniciou checkout via Pixel', category: 'compras_ecommerce', format: 'number' },
  { key: 'offsite_conversion.fb_pixel_add_to_cart', label: 'Adicionou ao Carrinho (Pixel)', description: 'Adicionou ao carrinho via Pixel', category: 'compras_ecommerce', format: 'number' },
  { key: 'offsite_conversion.fb_pixel_add_payment_info', label: 'Add. Info Pagamento (Pixel)', description: 'Adicionou info de pagamento', category: 'compras_ecommerce', format: 'number' },
  { key: 'offsite_conversion.fb_pixel_complete_registration', label: 'Cadastro Completo (Pixel)', description: 'Completou cadastro via Pixel', category: 'compras_ecommerce', format: 'number' },
  { key: 'offsite_conversion.fb_pixel_search', label: 'Busca (Pixel)', description: 'Buscas no site via Pixel', category: 'compras_ecommerce', format: 'number' },
  { key: 'offsite_conversion.fb_pixel_add_to_wishlist', label: 'Adicionou à Wishlist (Pixel)', description: 'Adições à lista de desejos', category: 'compras_ecommerce', format: 'number' },
  { key: 'omni_purchase', label: 'Compras Omni', description: 'Compras agregadas (omni)', category: 'compras_ecommerce', format: 'number' },
  { key: 'omni_complete_registration', label: 'Cadastro Omni', description: 'Cadastros (omni)', category: 'compras_ecommerce', format: 'number' },
  { key: 'omni_initiated_checkout', label: 'Checkout Iniciado Omni', description: 'Checkouts (omni)', category: 'compras_ecommerce', format: 'number' },
  { key: 'omni_add_to_cart', label: 'Add Carrinho Omni', description: 'Add ao carrinho (omni)', category: 'compras_ecommerce', format: 'number' },
  { key: 'omni_view_content', label: 'View Content Omni', description: 'Views de conteúdo (omni)', category: 'compras_ecommerce', format: 'number' },
  { key: 'omni_search', label: 'Busca Omni', description: 'Buscas (omni)', category: 'compras_ecommerce', format: 'number' },
  { key: 'omni_landing_page_view', label: 'Visualização da Landing Page', description: 'Visualizações de landing page', category: 'compras_ecommerce', format: 'number' },
  { key: 'omni_app_install', label: 'Instalação de App (Omni)', description: 'Instalações de app (omni)', category: 'compras_ecommerce', format: 'number' },

  // ============ APP ============
  { key: 'app_install', label: 'Instalação de App', description: 'Total de instalações', category: 'app', format: 'number' },
  { key: 'mobile_app_install', label: 'Instalação Mobile', description: 'Instalações em mobile', category: 'app', format: 'number' },
  { key: 'app_use', label: 'Uso de App', description: 'Total de usos do app', category: 'app', format: 'number' },
  { key: 'app_custom_event.fb_mobile_purchase', label: 'Compra no App', description: 'Compra via evento customizado', category: 'app', format: 'number' },
  { key: 'app_custom_event.fb_mobile_complete_registration', label: 'Cadastro no App', description: 'Cadastro completo no app', category: 'app', format: 'number' },
  { key: 'app_custom_event.fb_mobile_initiated_checkout', label: 'Checkout Iniciado no App', description: 'Checkout iniciado', category: 'app', format: 'number' },
  { key: 'app_custom_event.fb_mobile_add_payment_info', label: 'Add Pagamento no App', description: 'Adicionou pagamento', category: 'app', format: 'number' },
  { key: 'app_custom_event.fb_mobile_add_to_cart', label: 'Add Carrinho no App', description: 'Adicionou ao carrinho', category: 'app', format: 'number' },
  { key: 'app_custom_event.fb_mobile_add_to_wishlist', label: 'Add Wishlist no App', description: 'Adicionou à wishlist', category: 'app', format: 'number' },
  { key: 'app_custom_event.fb_mobile_search', label: 'Busca no App', description: 'Buscas no app', category: 'app', format: 'number' },
  { key: 'app_custom_event.fb_mobile_view_content', label: 'View Content no App', description: 'Visualizações de conteúdo', category: 'app', format: 'number' },
  { key: 'app_custom_event.fb_mobile_level_achieved', label: 'Nível Alcançado', description: 'Conquistou nível no app', category: 'app', format: 'number' },
  { key: 'app_custom_event.fb_mobile_achievement_unlocked', label: 'Conquista Desbloqueada', description: 'Conquista no app', category: 'app', format: 'number' },
  { key: 'app_custom_event.fb_mobile_tutorial_completion', label: 'Tutorial Completo', description: 'Completou tutorial', category: 'app', format: 'number' },
  { key: 'app_custom_event.fb_mobile_rate', label: 'Avaliação no App', description: 'Deu nota ao app', category: 'app', format: 'number' },
  { key: 'app_custom_event.fb_mobile_spent_credits', label: 'Créditos Gastos', description: 'Créditos consumidos', category: 'app', format: 'number' },
  { key: 'app_custom_event.fb_mobile_activate_app', label: 'App Ativado', description: 'Ativações de app', category: 'app', format: 'number' },
  { key: 'app_custom_event.other', label: 'Outros Eventos do App', description: 'Outros eventos custom', category: 'app', format: 'number' },

  // ============ AÇÕES ÚNICAS ============
  { key: 'onsite_conversion.purchase', label: 'Compra Onsite', description: 'Compra realizada no Facebook/IG', category: 'acoes_unicas', format: 'number' },
  { key: 'onsite_conversion.subscribe', label: 'Inscrição Onsite', description: 'Inscrição via Facebook/IG', category: 'acoes_unicas', format: 'number' },
  { key: 'onsite_conversion.flow_complete', label: 'Fluxo Concluído', description: 'Fluxo de conversão completo', category: 'acoes_unicas', format: 'number' },
  { key: 'like', label: 'Curtidas (action)', description: 'Curtidas via action_type', category: 'acoes_unicas', format: 'number' },
  { key: 'comment', label: 'Comentários (action)', description: 'Comentários via action_type', category: 'acoes_unicas', format: 'number' },
  { key: 'post_reaction', label: 'Reações no Post', description: 'Reações em posts', category: 'acoes_unicas', format: 'number' },
  { key: 'link_click', label: 'Cliques no Link (action)', description: 'Cliques no link como action', category: 'acoes_unicas', format: 'number' },
  { key: 'video_view', label: 'Views de Vídeo (action)', description: 'Visualizações de vídeo como action', category: 'acoes_unicas', format: 'number' },

  // ============ QUALIDADE / RANKINGS ============
  { key: 'quality_ranking', label: 'Classificação de Qualidade', description: 'Above average / Average / Below', category: 'qualidade', format: 'ranking' },
  { key: 'engagement_rate_ranking', label: 'Classificação de Engajamento', description: 'Ranking comparativo de engajamento', category: 'qualidade', format: 'ranking' },
  { key: 'conversion_rate_ranking', label: 'Classificação de Conversão', description: 'Ranking comparativo de conversão', category: 'qualidade', format: 'ranking' },

  // ============ RECALL DE MARCA ============
  { key: 'estimated_ad_recallers', label: 'Lembrança de Marca (estimativa)', description: 'Pessoas estimadas que lembrariam', category: 'recall', format: 'number' },
  { key: 'estimated_ad_recallers_lower_bound', label: 'Lembrança – Limite Inferior', description: 'Mín. estimado', category: 'recall', format: 'number' },
  { key: 'estimated_ad_recallers_upper_bound', label: 'Lembrança – Limite Superior', description: 'Máx. estimado', category: 'recall', format: 'number' },
  { key: 'estimated_ad_recall_rate', label: 'Taxa de Lembrança', description: 'Taxa estimada de lembrança', category: 'recall', format: 'percent' },
  { key: 'estimated_ad_recall_rate_lower_bound', label: 'Taxa Lembrança – Inferior', description: 'Mín. da taxa', category: 'recall', format: 'percent' },
  { key: 'estimated_ad_recall_rate_upper_bound', label: 'Taxa Lembrança – Superior', description: 'Máx. da taxa', category: 'recall', format: 'percent' },

  // ============ INSTANT EXPERIENCE ============
  { key: 'instant_experience_clicks_to_open', label: 'IE – Cliques para Abrir', description: 'Cliques que abriram o IE', category: 'instant_experience', format: 'number' },
  { key: 'instant_experience_clicks_to_start', label: 'IE – Cliques para Iniciar', description: 'Cliques que iniciaram o IE', category: 'instant_experience', format: 'number' },
  { key: 'instant_experience_outbound_clicks', label: 'IE – Cliques de Saída', description: 'Cliques de saída do IE', category: 'instant_experience', format: 'number' },

  // ============ BREAKDOWNS – PLACEMENT / DEMOGRÁFICO ============
  { key: 'age', label: 'Faixa Etária (breakdown)', description: 'Quebra por faixa etária', category: 'placement', format: 'text' },
  { key: 'gender', label: 'Gênero (breakdown)', description: 'Quebra por gênero', category: 'placement', format: 'text' },
  { key: 'country', label: 'País (breakdown)', description: 'Quebra por país', category: 'placement', format: 'text' },
  { key: 'region', label: 'Região (breakdown)', description: 'Quebra por região/estado', category: 'placement', format: 'text' },
  { key: 'dma', label: 'DMA (breakdown)', description: 'Quebra por DMA', category: 'placement', format: 'text' },
  { key: 'impression_device', label: 'Dispositivo (breakdown)', description: 'Quebra por dispositivo', category: 'placement', format: 'text' },
  { key: 'device_platform', label: 'Plataforma do Dispositivo', description: 'iOS, Android, Web', category: 'placement', format: 'text' },
  { key: 'platform_position', label: 'Posicionamento', description: 'Feed, Stories, Reels…', category: 'placement', format: 'text' },
  { key: 'publisher_platform', label: 'Plataforma', description: 'Facebook, Instagram, Audience Network…', category: 'placement', format: 'text' },
  { key: 'product_id', label: 'ID do Produto', description: 'Quebra por produto do catálogo', category: 'placement', format: 'text' },
  { key: 'hourly_stats_aggregated_by_advertiser_time_zone', label: 'Hora (TZ Anunciante)', description: 'Quebra horária no fuso do anunciante', category: 'placement', format: 'text' },
  { key: 'hourly_stats_aggregated_by_audience_time_zone', label: 'Hora (TZ Audiência)', description: 'Quebra horária no fuso da audiência', category: 'placement', format: 'text' },
];

// Para selects agrupados
export const CATEGORIES: { key: MetricCategory; label: string; description: string }[] = [
  { key: 'identificacao', label: 'Identificação', description: 'IDs e nomes (campanha, conjunto, anúncio)' },
  { key: 'objetivo', label: 'Objetivo & Configuração', description: 'Objetivo, otimização, segmentação' },
  { key: 'custos', label: 'Custos', description: 'Spend, CPM, CPC, CPP, custos por ação' },
  { key: 'alcance', label: 'Alcance & Impressões', description: 'Reach, impressions, frequency' },
  { key: 'cliques', label: 'Cliques & CTR', description: 'Todos os tipos de clique e CTR' },
  { key: 'engajamento', label: 'Engajamento', description: 'Reações, comentários, shares, perfil' },
  { key: 'video', label: 'Vídeo', description: 'Reproduções, retenção, %, ThruPlay' },
  { key: 'mensagens', label: 'Mensagens', description: 'Conversas iniciadas, primeiras respostas' },
  { key: 'conversoes', label: 'Conversões & Ações', description: 'Actions, conversions, valores, DDA' },
  { key: 'leads', label: 'Leads', description: 'Lead Ads, Pixel leads, valor de leads' },
  { key: 'compras_ecommerce', label: 'E-commerce & Compras', description: 'ROAS, Pixel, omni' },
  { key: 'app', label: 'App', description: 'Eventos custom de app' },
  { key: 'acoes_unicas', label: 'Ações Onsite/Unicas', description: 'Compras onsite, inscrições, like, comment' },
  { key: 'qualidade', label: 'Qualidade & Rankings', description: 'Quality, engagement, conversion ranking' },
  { key: 'recall', label: 'Recall de Marca', description: 'Estimativas de lembrança da marca' },
  { key: 'instant_experience', label: 'Instant Experience', description: 'Cliques e interações no Canvas' },
  { key: 'placement', label: 'Breakdowns (Placement / Demografia)', description: 'Idade, gênero, região, posicionamento' },
];

export const METRICS_BY_CATEGORY: Record<MetricCategory, MetricDefinition[]> = METRICS.reduce(
  (acc, m) => {
    (acc[m.category] ||= []).push(m);
    return acc;
  },
  {} as Record<MetricCategory, MetricDefinition[]>,
);

export function getMetricsByKeys(keys: string[]): MetricDefinition[] {
  return keys.map((k) => METRICS.find((m) => m.key === k)).filter(Boolean) as MetricDefinition[];
}

export const TOTAL_METRICS = METRICS.length;
