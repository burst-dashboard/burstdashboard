// Types matching the DB schema from the Excalidraw diagram.
// id pk = primary key, fk = foreign key.

export type ID = string;

export interface Gestor {
  id: ID;
  foto: string | null;
  nome: string;
  email: string | null;
  numero_gestor: string;
  cliente_ids: ID[];
  uazapi_id: ID;
  template_ids: ID[];
  conta_anuncio_ids: ID[];
  metrica_semanal_ids: ID[];
  meta_account_ids: string[]; // act_xxxxx do Meta
  cs_nome: string | null;
}

export interface Cliente {
  id: ID;
  nome: string;
  monday_id: string;
  id_doutor: string;
  id_gestor: ID;
  template_ids: ID[];
  metrica_semanal_id: ID | null;
  conta_anuncio_id: ID | null; // id da conta de anúncio Meta vinculada
  uazapi_id: ID | null;
  procedimento: string | null;
  ativo: boolean;
  data_cadastro: string;
}

export interface UazapiInstance {
  id: ID;
  nome: string;
  numero: string;
  token: string;
  status: 'conectado' | 'desconectado' | 'pareando';
  cliente_ids: ID[];
  gestor_ids: ID[];
  ultima_atividade: string;
}

export interface ContaAnuncio {
  id: ID;
  meta_account_id: string; // act_123456
  nome: string;
  cliente_id: ID | null;
  gestor_ids: ID[];
  tipo_pagamento: 'cartao' | 'pix';
  saldo: number; // R$
  saldo_minimo_alerta: number | null; // configurável por gestor; só usado em pix
  status: 'ativa' | 'erro' | 'pausada';
  ultimo_erro: string | null;
  moeda: string;
}

export interface Template {
  id: ID;
  nome: string;
  id_gestor: ID;
  cliente_ids: ID[];
  conteudo: string; // texto com variáveis tipo <DATA>, <ALCAN>, <MSG>
  variaveis_usadas: string[];
  data_criacao: string;
  ultimo_uso: string | null;
}

export interface MetricaSemanal {
  id: ID;
  id_cliente: ID;
  id_gestor: ID;
  id_template: ID;
  id_uazapi: ID;
  id_meta: string; // meta_account_id
  metricas_selecionadas: string[]; // chaves do MetricsCatalog
  horario_envio: string; // "15:00"
  dia_semana: number; // 0-6 (0 = domingo)
  ativo: boolean;
  ultimo_envio: string | null;
}

export interface RelatorioMensal {
  id: ID;
  nome: string;
  cliente_id: ID;
  gestor_id: ID;
  conta_anuncio_id: ID;
  periodo_inicio: string;
  periodo_fim: string;
  metricas_selecionadas: string[];
  status: 'rascunho' | 'gerado' | 'enviado';
  data_criacao: string;
  data_envio: string | null;
  destinatario: string | null;
}

export interface AlertaSaldo {
  id: ID;
  conta_anuncio_id: ID;
  gestor_id: ID;
  cliente_id: ID;
  tipo: 'cartao_erro' | 'pix_threshold';
  valor_threshold: number | null; // só pix
  ativo: boolean;
  ultima_notificacao: string | null;
  status: 'ok' | 'disparado';
}

export interface Notificacao {
  id: ID;
  tipo: 'relatorio_semanal' | 'relatorio_mensal' | 'alerta_saldo';
  cliente_id: ID | null;
  gestor_id: ID;
  uazapi_id: ID;
  conteudo: string;
  status: 'pendente' | 'enviada' | 'falhou' | 'agendada';
  agendado_para: string | null;
  enviado_em: string | null;
  numero_destino: string;
}

export interface FilaEnvio {
  id: ID;
  gestor_id: ID;
  notificacao_ids: ID[];
  inicio_agendado: string;
  intervalo_segundos: number; // 60 (1 min)
  status: 'agendada' | 'enviando' | 'concluida' | 'pausada' | 'cancelada';
  total: number;
  enviadas: number;
}

// Catálogo de métricas Meta
export interface MetricDefinition {
  key: string; // field name na Meta API
  label: string; // nome em PT-BR
  description: string;
  category: MetricCategory;
  format: 'number' | 'currency' | 'percent' | 'duration' | 'ratio' | 'ranking' | 'text';
  legacy?: boolean;
}

export type MetricCategory =
  | 'identificacao'
  | 'custos'
  | 'alcance'
  | 'cliques'
  | 'engajamento'
  | 'video'
  | 'mensagens'
  | 'conversoes'
  | 'leads'
  | 'compras_ecommerce'
  | 'app'
  | 'qualidade'
  | 'recall'
  | 'placement'
  | 'acoes_unicas'
  | 'instant_experience'
  | 'objetivo';
