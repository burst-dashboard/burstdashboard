import type { Template } from '../types';

// Templates baseados no exemplo da Metrifiquei (variáveis tipo <DATA>, <ALCAN>, <MSG>...)
export const templates: Template[] = [
  {
    id: 't_semanal_padrao',
    nome: 'Semanal padrão (Burst)',
    id_gestor: 'g_ricardo',
    cliente_ids: ['c_alessandra', 'c_giovanna', 'c_dentemar', 'c_juan', 'c_mikaelly'],
    conteudo: `Feedback semanal – <NOME_CLIENTE>

Últimos 7 dias: <DATA>

Alcance: <ALCAN>

Mensagens iniciadas: <MSG>

Custo por mensagem: <CPM>

Visitas ao perfil: <VISITAS>

Visualização 50%: <VIEW_50>`,
    variaveis_usadas: ['<NOME_CLIENTE>', '<DATA>', '<ALCAN>', '<MSG>', '<CPM>', '<VISITAS>', '<VIEW_50>'],
    data_criacao: '2026-01-12',
    ultimo_uso: '2026-05-01',
  },
  {
    id: 't_msg_iniciada',
    nome: 'Foco em mensagens iniciadas',
    id_gestor: 'g_ricardo',
    cliente_ids: ['c_fabiano', 'c_dentemar2'],
    conteudo: `Olá! Resumo da semana – <NOME_CLIENTE>

Conversas iniciadas: <MSG>
Custo por conversa: <CPM>
Total investido: <SPEND>

Mais detalhes no relatório completo.`,
    variaveis_usadas: ['<NOME_CLIENTE>', '<MSG>', '<CPM>', '<SPEND>'],
    data_criacao: '2026-02-18',
    ultimo_uso: '2026-04-28',
  },
  {
    id: 't_alerta_saldo',
    nome: 'Alerta de saldo (Pix)',
    id_gestor: 'g_ricardo',
    cliente_ids: [],
    conteudo: `⚠️ Atenção – Saldo baixo

Conta: <CONTA>
Cliente: <NOME_CLIENTE>
Saldo atual: <SALDO>
Threshold configurado: <THRESHOLD>

Recomendado: fazer recarga via Pix.`,
    variaveis_usadas: ['<CONTA>', '<NOME_CLIENTE>', '<SALDO>', '<THRESHOLD>'],
    data_criacao: '2026-03-05',
    ultimo_uso: '2026-05-04',
  },
  {
    id: 't_completo',
    nome: 'Relatório completo (mensagens + vídeo)',
    id_gestor: 'g_thuisa',
    cliente_ids: ['c_juan'],
    conteudo: `Feedback semanal – <NOME_CLIENTE>

📅 <DATA>

📊 Performance
• Investimento: <SPEND>
• Alcance: <ALCAN>
• Impressões: <IMPR>
• CPM: <CPM_META>

💬 Mensagens
• Conversas iniciadas: <MSG>
• Custo por conversa: <CPM>

🎬 Vídeo
• Reproduções 50%: <VIEW_50>
• Reproduções 75%: <VIEW_75>
• ThruPlay: <THRUPLAY>

👁️ Engajamento
• Visitas ao perfil: <VISITAS>
• Cliques no link: <CLICKS>`,
    variaveis_usadas: ['<NOME_CLIENTE>', '<DATA>', '<SPEND>', '<ALCAN>', '<IMPR>', '<CPM_META>', '<MSG>', '<CPM>', '<VIEW_50>', '<VIEW_75>', '<THRUPLAY>', '<VISITAS>', '<CLICKS>'],
    data_criacao: '2026-04-10',
    ultimo_uso: null,
  },
];

export const templateById = (id: string) => templates.find((t) => t.id === id);
export const templatesByGestor = (gestorId: string) => templates.filter((t) => t.id_gestor === gestorId);
