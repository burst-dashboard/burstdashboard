import type { AlertaSaldo, Notificacao } from '../types';

// Alertas configurados — espelham a tela de "Alertas" da Metrifiquei
export const alertasSaldo: AlertaSaldo[] = [
  // Cartões com erro (gestor é notificado quando der erro)
  { id: 'al_miranzi', conta_anuncio_id: 'ca_miranzi', gestor_id: 'g_ricardo', cliente_id: 'c_fabiano', tipo: 'cartao_erro', valor_threshold: null, ativo: true, ultima_notificacao: '2026-05-06T09:12:00', status: 'disparado' },
  { id: 'al_gmo', conta_anuncio_id: 'ca_gmo', gestor_id: 'g_ricardo', cliente_id: 'c_guilherme_machado', tipo: 'cartao_erro', valor_threshold: null, ativo: true, ultima_notificacao: '2026-05-06T09:12:30', status: 'disparado' },
  { id: 'al_dpoletto', conta_anuncio_id: 'ca_dpoletto', gestor_id: 'g_ricardo', cliente_id: 'c_daniel_poletto', tipo: 'cartao_erro', valor_threshold: null, ativo: true, ultima_notificacao: '2026-05-06T09:13:00', status: 'disparado' },
  { id: 'al_gvasconcelos', conta_anuncio_id: 'ca_gvasconcelos', gestor_id: 'g_ricardo', cliente_id: 'c_gabriel_vasc', tipo: 'cartao_erro', valor_threshold: null, ativo: true, ultima_notificacao: '2026-05-06T09:13:30', status: 'disparado' },
  { id: 'al_sjudice', conta_anuncio_id: 'ca_sjudice', gestor_id: 'g_ricardo', cliente_id: 'c_samuel', tipo: 'cartao_erro', valor_threshold: null, ativo: true, ultima_notificacao: '2026-05-06T09:14:00', status: 'disparado' },
  { id: 'al_amoreno', conta_anuncio_id: 'ca_amoreno', gestor_id: 'g_ricardo', cliente_id: 'c_alexandre_moreno', tipo: 'cartao_erro', valor_threshold: null, ativo: true, ultima_notificacao: '2026-05-06T09:14:30', status: 'disparado' },
  { id: 'al_dentemar', conta_anuncio_id: 'ca_dentemar', gestor_id: 'g_ricardo', cliente_id: 'c_dentemar2', tipo: 'cartao_erro', valor_threshold: null, ativo: true, ultima_notificacao: '2026-05-06T09:15:00', status: 'disparado' },
  { id: 'al_aluiza', conta_anuncio_id: 'ca_aluiza', gestor_id: 'g_ricardo', cliente_id: 'c_ana_luiza', tipo: 'cartao_erro', valor_threshold: null, ativo: true, ultima_notificacao: '2026-05-06T09:15:30', status: 'disparado' },
  { id: 'al_horus', conta_anuncio_id: 'ca_horus', gestor_id: 'g_erick', cliente_id: 'c_horus', tipo: 'cartao_erro', valor_threshold: null, ativo: true, ultima_notificacao: null, status: 'ok' },
  { id: 'al_roberta', conta_anuncio_id: 'ca_roberta', gestor_id: 'g_erick', cliente_id: 'c_roberta', tipo: 'cartao_erro', valor_threshold: null, ativo: true, ultima_notificacao: '2026-05-06T08:00:00', status: 'disparado' },

  // Pix com threshold (gestor configura R$ X)
  { id: 'al_encantar', conta_anuncio_id: 'ca_encantar', gestor_id: 'g_ricardo', cliente_id: 'c_encantar', tipo: 'pix_threshold', valor_threshold: 200, ativo: true, ultima_notificacao: null, status: 'ok' },
  { id: 'al_ivi', conta_anuncio_id: 'ca_ivi', gestor_id: 'g_ricardo', cliente_id: 'c_ivi_implantes', tipo: 'pix_threshold', valor_threshold: 150, ativo: true, ultima_notificacao: '2026-05-06T11:00:00', status: 'disparado' },
  { id: 'al_vitta', conta_anuncio_id: 'ca_vitta', gestor_id: 'g_ricardo', cliente_id: 'c_vitta', tipo: 'pix_threshold', valor_threshold: 200, ativo: true, ultima_notificacao: '2026-05-05T18:30:00', status: 'disparado' },
  { id: 'al_andrezza', conta_anuncio_id: 'ca_andrezza', gestor_id: 'g_erick', cliente_id: 'c_andrezza', tipo: 'pix_threshold', valor_threshold: 300, ativo: true, ultima_notificacao: null, status: 'ok' },
  { id: 'al_mikaelly', conta_anuncio_id: 'ca_mikaelly', gestor_id: 'g_erick', cliente_id: 'c_mikaelly', tipo: 'pix_threshold', valor_threshold: 250, ativo: true, ultima_notificacao: null, status: 'ok' },
  { id: 'al_juan', conta_anuncio_id: 'ca_juan', gestor_id: 'g_thuisa', cliente_id: 'c_juan', tipo: 'pix_threshold', valor_threshold: 200, ativo: true, ultima_notificacao: null, status: 'ok' },
  { id: 'al_nigre', conta_anuncio_id: 'ca_nigre', gestor_id: 'g_maria', cliente_id: 'c_gustavo_nigre', tipo: 'pix_threshold', valor_threshold: 100, ativo: true, ultima_notificacao: null, status: 'ok' },
];

export const alertasByGestor = (gestorId: string) => alertasSaldo.filter((a) => a.gestor_id === gestorId);
export const alertasDisparados = () => alertasSaldo.filter((a) => a.status === 'disparado');

// Histórico de notificações enviadas
export const notificacoes: Notificacao[] = [
  { id: 'n_001', tipo: 'alerta_saldo', cliente_id: 'c_fabiano', gestor_id: 'g_ricardo', uazapi_id: 'u_burstmidia', conteudo: '⚠️ Cartão recusado em CA-01 – Miranzi Odontologia. Sem orçamento ativo desde 09:12.', status: 'enviada', agendado_para: null, enviado_em: '2026-05-06T09:12:34', numero_destino: '554999562859' },
  { id: 'n_002', tipo: 'alerta_saldo', cliente_id: 'c_vitta', gestor_id: 'g_ricardo', uazapi_id: 'u_burstmidia', conteudo: '⚠️ Saldo abaixo do threshold (R$ 200) em Vitta Odontologia – atual: R$ 158,88. Considerar recarga.', status: 'enviada', agendado_para: null, enviado_em: '2026-05-05T18:30:21', numero_destino: '554999562859' },
  { id: 'n_003', tipo: 'relatorio_semanal', cliente_id: 'c_juan', gestor_id: 'g_thuisa', uazapi_id: 'u_burstmidia', conteudo: 'Feedback semanal – Dr. Juan Apolinário\n\nÚltimos 7 dias: 24/04 → 30/04\nAlcance: 18.420\nMensagens iniciadas: 87\nCusto por mensagem: R$ 4,82', status: 'enviada', agendado_para: '2026-04-30T15:00:00', enviado_em: '2026-04-30T15:01:12', numero_destino: '554991178059' },
  { id: 'n_004', tipo: 'relatorio_semanal', cliente_id: 'c_alessandra', gestor_id: 'g_ricardo', uazapi_id: 'u_burstmidia', conteudo: 'Feedback semanal – Dra. Alessandra Gondim\n\nAlcance: 12.540\nMensagens: 64\nCusto/msg: R$ 5,20', status: 'enviada', agendado_para: '2026-04-30T05:00:00', enviado_em: '2026-04-30T05:00:34', numero_destino: '554999562859' },
  { id: 'n_005', tipo: 'relatorio_semanal', cliente_id: 'c_giovanna', gestor_id: 'g_ricardo', uazapi_id: 'u_burstmidia', conteudo: 'Feedback semanal – Dra. Giovanna Benini\n\nAlcance: 9.302\nMensagens: 41\nCusto/msg: R$ 7,15', status: 'enviada', agendado_para: '2026-04-30T05:01:00', enviado_em: '2026-04-30T05:02:11', numero_destino: '554999562859' },
  { id: 'n_006', tipo: 'alerta_saldo', cliente_id: 'c_ivi_implantes', gestor_id: 'g_ricardo', uazapi_id: 'u_burstmidia', conteudo: '⚠️ IVI Implantes – conta zerada (R$ 0,00). Threshold: R$ 150. Recarga via Pix necessária.', status: 'enviada', agendado_para: null, enviado_em: '2026-05-06T11:00:08', numero_destino: '554999562859' },
];

export const notificacoesRecentes = (limit = 50) =>
  [...notificacoes].sort((a, b) => (b.enviado_em || '').localeCompare(a.enviado_em || '')).slice(0, limit);
