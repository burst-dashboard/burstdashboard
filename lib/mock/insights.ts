// Mock dos valores que viriam da Meta API /insights por cliente.
// Simula o que voltaria depois de chamar a API com os fields selecionados.

export type InsightValues = Record<string, number | string>;

const baseValues = (multiplier: number): InsightValues => ({
  // Custos
  spend: 1320 * multiplier,
  cpm: 14.8,
  cpc: 0.86,
  cpp: 18.2,
  cost_per_inline_link_click: 1.12,
  cost_per_unique_click: 1.45,
  cost_per_conversion: 28.4,
  cost_per_thruplay: 0.42,
  cost_per_messaging_conversation_started_7d: 4.82,
  cost_per_lead: 21.5,
  cost_per_one_thousand_ad_impression: 12.4,
  social_spend: 0,

  // Alcance
  reach: Math.round(18420 * multiplier),
  impressions: Math.round(89200 * multiplier),
  frequency: 4.84,
  full_view_impressions: Math.round(72100 * multiplier),
  full_view_reach: Math.round(15300 * multiplier),

  // Cliques
  clicks: Math.round(1540 * multiplier),
  unique_clicks: Math.round(1280 * multiplier),
  inline_link_clicks: Math.round(680 * multiplier),
  unique_inline_link_clicks: Math.round(595 * multiplier),
  outbound_clicks: Math.round(640 * multiplier),
  unique_outbound_clicks: Math.round(560 * multiplier),
  ctr: 1.73,
  unique_ctr: 1.84,
  inline_link_click_ctr: 0.76,

  // Engajamento
  inline_post_engagement: Math.round(2840 * multiplier),
  post_engagement: Math.round(2840 * multiplier),
  page_engagement: Math.round(3120 * multiplier),
  post_reactions: Math.round(420 * multiplier),
  post_shares: Math.round(38 * multiplier),
  post_comments: Math.round(54 * multiplier),
  post_saves: Math.round(72 * multiplier),
  page_likes: Math.round(18 * multiplier),
  profile_visits: Math.round(384 * multiplier),
  'onsite_conversion.profile_visit': Math.round(384 * multiplier),

  // Vídeo
  video_play_actions: Math.round(4920 * multiplier),
  video_continuous_2_sec_watched_actions: Math.round(4520 * multiplier),
  video_15_sec_watched_actions: Math.round(2840 * multiplier),
  video_30_sec_watched_actions: Math.round(1450 * multiplier),
  video_thruplay_watched_actions: Math.round(2140 * multiplier),
  video_p25_watched_actions: Math.round(3920 * multiplier),
  video_p50_watched_actions: Math.round(2480 * multiplier),
  video_p75_watched_actions: Math.round(1620 * multiplier),
  video_p95_watched_actions: Math.round(890 * multiplier),
  video_p100_watched_actions: Math.round(720 * multiplier),
  video_avg_time_watched_actions: 18.4,

  // Mensagens
  'onsite_conversion.messaging_conversation_started_7d': Math.round(87 * multiplier),
  'onsite_conversion.messaging_first_reply': Math.round(72 * multiplier),
  new_messaging_contacts: Math.round(64 * multiplier),
  messaging_conversation_started_per_user: 1.12,

  // Conversões
  conversions: Math.round(38 * multiplier),
  unique_conversions: Math.round(34 * multiplier),
  actions: Math.round(540 * multiplier),

  // Leads
  leads: Math.round(28 * multiplier),
  'offsite_conversion.fb_pixel_lead': Math.round(18 * multiplier),
  'onsite_conversion.lead_grouped': Math.round(10 * multiplier),

  // E-commerce (sempre 0 pra dentista, mas existem)
  purchase_roas: 0,
  website_purchase_roas: 0,

  // Qualidade
  quality_ranking: 'AVERAGE',
  engagement_rate_ranking: 'ABOVE_AVERAGE',
  conversion_rate_ranking: 'AVERAGE',

  // Recall
  estimated_ad_recallers: Math.round(2840 * multiplier),
  estimated_ad_recall_rate: 15.4,

  // Identificação (varia por cliente)
  account_currency: 'BRL',
  objective: 'MESSAGES',
  optimization_goal: 'CONVERSATIONS',
  buying_type: 'AUCTION',
});

export function getInsightsMock(metaAccountId: string, _periodDays = 7): InsightValues {
  // Multiplier estável por meta_account_id pra simular variação por cliente
  const seed = metaAccountId.split('').reduce((s, c) => s + c.charCodeAt(0), 0);
  const mult = 0.4 + ((seed % 100) / 100) * 1.6; // entre 0.4x e 2x
  const values = baseValues(mult);
  return {
    ...values,
    account_id: metaAccountId,
    account_name: `Conta ${metaAccountId.slice(-4)}`,
  };
}

export function formatMetricValue(key: string, value: number | string, format: string): string {
  if (value === undefined || value === null) return '—';
  if (typeof value === 'string') return value;
  switch (format) {
    case 'currency':
      return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    case 'percent':
      return `${value.toFixed(2)}%`;
    case 'ratio':
      return value.toFixed(2);
    case 'duration':
      return `${value.toFixed(1)}s`;
    case 'ranking':
      return String(value);
    case 'number':
    default:
      return value.toLocaleString('pt-BR');
  }
}
