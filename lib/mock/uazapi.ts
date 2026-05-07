import type { UazapiInstance } from '../types';

export const uazapiInstances: UazapiInstance[] = [
  {
    id: 'u_burstmidia',
    nome: 'Gabriel Anacleto – Burst Mídia',
    numero: '554992027739',
    token: 'uaz_e8f7a2b1c4d5e6f7-burstmidia',
    status: 'conectado',
    cliente_ids: [
      'c_juan', 'c_gustavo_nigre', 'c_alessandra', 'c_giovanna', 'c_dentemar', 'c_alex_rocha',
      'c_layana', 'c_ana_flavia', 'c_mikaelly', 'c_andrezza', 'c_horus', 'c_roberta',
      'c_fabiano', 'c_guilherme_machado', 'c_daniel_poletto', 'c_gabriel_vasc', 'c_samuel',
      'c_alexandre_moreno', 'c_ivi_implantes', 'c_vitta', 'c_dentemar2', 'c_ana_luiza',
      'c_encantar', 'c_renovida', 'c_liliam',
    ],
    gestor_ids: ['g_ricardo', 'g_thuisa', 'g_maria', 'g_erick'],
    ultima_atividade: '2026-05-06T18:24:00',
  },
  {
    id: 'u_grupos',
    nome: 'Criador de Grupos',
    numero: '554999155620',
    token: 'uaz_a1b2c3d4e5f6g7h8-grupos',
    status: 'conectado',
    cliente_ids: [],
    gestor_ids: ['g_renan'],
    ultima_atividade: '2026-05-06T15:10:00',
  },
];

export const uazapiById = (id: string) => uazapiInstances.find((u) => u.id === id);
