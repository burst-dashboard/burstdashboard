'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { TopBar } from '@/components/TopBar';
import { PageContainer } from '@/components/PageContainer';
import { Toggle } from '@/components/Toggle';
import { WhatsAppMessage, WhatsAppFrame } from '@/components/WhatsAppMessage';
import { gestorById } from '@/lib/mock/gestores';
import { clientesByGestor } from '@/lib/mock/clientes';
import { contaByCliente } from '@/lib/mock/contas-anuncio';
import { templates, templatesByGestor } from '@/lib/mock/templates';
import { uazapiById } from '@/lib/mock/uazapi';
import { getInsightsMock } from '@/lib/mock/insights';
import { formatPhone } from '@/lib/format';
import { ArrowLeft, Pencil, Check, X, Send, Pause, AlertTriangle, Clock } from 'lucide-react';
import clsx from 'clsx';

function fillTemplate(tpl: string, vars: Record<string, string>): string {
  return tpl.replace(/<([A-Z_0-9]+)>/g, (_m, k) => vars[k] ?? `<${k}>`);
}

export default function PrepararFilaPage() {
  const params = useParams();
  const gestorId = params.gestorId as string;
  const g = gestorById(gestorId);
  if (!g) return <div className="p-8">Gestor não encontrado.</div>;

  const cs = clientesByGestor(g.id).filter((c) => c.ativo);
  const ts = templatesByGestor(g.id);
  const uaz = uazapiById(g.uazapi_id);

  const [templateId, setTemplateId] = useState<string>(ts[0]?.id || templates[0].id);
  const [horario, setHorario] = useState('15:00');
  const [data, setData] = useState('2026-05-07'); // amanhã
  const [editando, setEditando] = useState<string | null>(null);
  const [editado, setEditado] = useState<Record<string, string>>({});
  const [habilitado, setHabilitado] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(cs.map((c) => [c.id, true]))
  );
  const [enviando, setEnviando] = useState(false);

  const tpl = templates.find((t) => t.id === templateId)!;

  // Gerar mensagens de cada cliente (ou usar editada)
  const mensagens = useMemo(() => cs.map((c) => {
    const conta = contaByCliente(c.id);
    const insights = conta ? getInsightsMock(conta.meta_account_id) : null;
    const vars: Record<string, string> = {
      NOME_CLIENTE: c.nome,
      DATA: '30/04 → 06/05',
      ALCAN: insights ? Number(insights['reach']).toLocaleString('pt-BR') : '—',
      MSG: insights ? String(insights['onsite_conversion.messaging_conversation_started_7d']) : '—',
      CPM: insights ? `R$ ${Number(insights['cost_per_messaging_conversation_started_7d']).toFixed(2).replace('.', ',')}` : '—',
      CPM_META: insights ? `R$ ${Number(insights['cpm']).toFixed(2).replace('.', ',')}` : '—',
      VISITAS: insights ? String(insights['profile_visits']) : '—',
      VIEW_50: insights ? String(insights['video_p50_watched_actions']) : '—',
      VIEW_75: insights ? String(insights['video_p75_watched_actions']) : '—',
      THRUPLAY: insights ? String(insights['video_thruplay_watched_actions']) : '—',
      SPEND: insights ? `R$ ${Number(insights['spend']).toFixed(2).replace('.', ',')}` : '—',
      IMPR: insights ? Number(insights['impressions']).toLocaleString('pt-BR') : '—',
      CLICKS: insights ? String(insights['inline_link_clicks']) : '—',
      CONTA: conta?.nome || '—',
      SALDO: conta ? `R$ ${conta.saldo.toFixed(2).replace('.', ',')}` : '—',
      THRESHOLD: '—',
    };
    const texto = editado[c.id] ?? fillTemplate(tpl.conteudo, vars);
    return { cliente: c, conta, texto, semConta: !conta };
  }), [cs, templateId, tpl, editado]);

  const habilitadosCount = mensagens.filter((m) => habilitado[m.cliente.id]).length;
  const duracao = Math.max(0, habilitadosCount - 1);

  function salvarEdicao(id: string, texto: string) {
    setEditado((prev) => ({ ...prev, [id]: texto }));
    setEditando(null);
  }

  function disparar() {
    setEnviando(true);
    // Em prod: aqui chamaria a API que enfileira no Uazapi com 60s entre mensagens
    setTimeout(() => alert(`Fila criada! ${habilitadosCount} mensagens serão disparadas a partir de ${horario} (intervalo de 1 min).`), 100);
  }

  return (
    <>
      <TopBar
        title={`Preparar fila — ${g.nome}`}
        subtitle={`${habilitadosCount} mensagens habilitadas • duração ~${duracao} min • destino: ${formatPhone(g.numero_gestor)}`}
      />
      <PageContainer>
        <Link href="/relatorios/semanais" className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-text mb-4">
          <ArrowLeft className="w-4 h-4" /> Voltar
        </Link>

        {/* Configuração superior */}
        <div className="card p-5 mb-5">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="label block mb-1">Template</label>
              <select className="input" value={templateId} onChange={(e) => { setTemplateId(e.target.value); setEditado({}); }}>
                {templates.map((t) => <option key={t.id} value={t.id}>{t.nome}</option>)}
              </select>
            </div>
            <div>
              <label className="label block mb-1">Data do disparo</label>
              <input type="date" className="input" value={data} onChange={(e) => setData(e.target.value)} />
            </div>
            <div>
              <label className="label block mb-1">Horário inicial</label>
              <input type="time" className="input" value={horario} onChange={(e) => setHorario(e.target.value)} />
            </div>
            <div>
              <label className="label block mb-1">Intervalo</label>
              <select className="input" defaultValue="60">
                <option value="60">1 minuto</option>
                <option value="90">1 min e 30s</option>
                <option value="120">2 minutos</option>
                <option value="180">3 minutos</option>
              </select>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-text-muted">
              <strong>{habilitadosCount}</strong> de {cs.length} mensagens habilitadas •
              Primeira mensagem em <strong>{horario}</strong> de {data} •
              Última em <strong>{addMinutes(horario, duracao)}</strong>
            </div>
            <div className="flex gap-2">
              <button className="btn-secondary"><Pause className="w-4 h-4" /> Salvar como rascunho</button>
              <button onClick={disparar} className="btn-primary" disabled={enviando || habilitadosCount === 0}>
                <Send className="w-4 h-4" /> Disparar fila ({habilitadosCount})
              </button>
            </div>
          </div>
        </div>

        {/* Avisos */}
        {mensagens.some((m) => m.semConta) && (
          <div className="mb-4 p-3 rounded-lg bg-accent-amber/10 border border-accent-amber/30 flex items-start gap-2 text-sm">
            <AlertTriangle className="w-4 h-4 text-accent-amber shrink-0 mt-0.5" />
            <div className="text-text-muted">
              <strong className="text-accent-amber">{mensagens.filter((m) => m.semConta).length} clientes</strong> sem conta Meta vinculada — métricas vão sair como traço (—).
              Considere desabilitar esses ou vincular as contas antes do envio.
            </div>
          </div>
        )}

        {/* Lista das mensagens */}
        <div className="space-y-3">
          {mensagens.map((m, idx) => {
            const enabled = habilitado[m.cliente.id];
            const horaPrevista = addMinutes(horario, idx);
            const isEditing = editando === m.cliente.id;
            return (
              <div
                key={m.cliente.id}
                className={clsx('card p-4 transition-opacity', !enabled && 'opacity-50')}
              >
                <div className="flex items-start gap-4">
                  {/* Esquerda: info do cliente */}
                  <div className="w-64 shrink-0">
                    <div className="flex items-center gap-2 mb-2">
                      <Toggle
                        defaultChecked={enabled}
                        onChange={(v) => setHabilitado((prev) => ({ ...prev, [m.cliente.id]: v }))}
                      />
                      <span className="text-xs text-text-muted">#{idx + 1}</span>
                    </div>
                    <Link href={`/clientes/${m.cliente.id}`} className="font-medium text-sm hover:text-brand block truncate">
                      {m.cliente.nome}
                    </Link>
                    {m.cliente.procedimento && (
                      <div className="text-xs text-text-muted mt-0.5">{m.cliente.procedimento}</div>
                    )}
                    <div className="mt-3 space-y-1.5 text-xs">
                      <div className="flex items-center gap-1.5 text-text-muted">
                        <Clock className="w-3 h-3" />
                        <span>Disparo: <strong className="text-text">{horaPrevista}</strong></span>
                      </div>
                      {m.conta ? (
                        <div className="text-text-dim font-mono truncate">{m.conta.meta_account_id}</div>
                      ) : (
                        <span className="badge-amber">Sem conta vinculada</span>
                      )}
                    </div>
                  </div>

                  {/* Direita: prévia da mensagem */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-text-muted">Prévia da mensagem (template: {tpl.nome})</span>
                      {!isEditing ? (
                        <button onClick={() => setEditando(m.cliente.id)} className="btn-ghost text-xs px-2 py-1">
                          <Pencil className="w-3 h-3" /> Editar
                        </button>
                      ) : (
                        <div className="flex gap-1">
                          <button onClick={() => setEditando(null)} className="btn-ghost text-xs px-2 py-1">
                            <X className="w-3 h-3" /> Cancelar
                          </button>
                        </div>
                      )}
                    </div>

                    {isEditing ? (
                      <EditMessage
                        initial={m.texto}
                        onSave={(v) => salvarEdicao(m.cliente.id, v)}
                        onCancel={() => setEditando(null)}
                      />
                    ) : (
                      <WhatsAppMessage conteudo={m.texto} horario={horaPrevista} status="agendada" />
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Painel lateral com WhatsApp simulado */}
        <div className="fixed bottom-4 right-4 hidden xl:block w-[320px] z-30">
          <div className="card p-3 mb-2">
            <div className="text-xs text-text-muted">Como aparece no WhatsApp do gestor:</div>
          </div>
          <WhatsAppFrame>
            {mensagens.slice(0, 3).filter((m) => habilitado[m.cliente.id]).map((m, idx) => (
              <WhatsAppMessage
                key={m.cliente.id}
                conteudo={m.texto.length > 220 ? m.texto.slice(0, 220) + '…' : m.texto}
                horario={addMinutes(horario, idx)}
                status="enviada"
                size="sm"
              />
            ))}
          </WhatsAppFrame>
        </div>
      </PageContainer>
    </>
  );
}

function EditMessage({ initial, onSave, onCancel }: { initial: string; onSave: (v: string) => void; onCancel: () => void }) {
  const [v, setV] = useState(initial);
  return (
    <div>
      <textarea
        value={v}
        onChange={(e) => setV(e.target.value)}
        rows={Math.min(20, v.split('\n').length + 1)}
        className="w-full input font-mono text-xs"
      />
      <div className="flex gap-2 mt-2">
        <button onClick={() => onSave(v)} className="btn-primary text-xs"><Check className="w-3 h-3" /> Salvar</button>
        <button onClick={onCancel} className="btn-ghost text-xs">Cancelar</button>
      </div>
    </div>
  );
}

function addMinutes(time: string, mins: number): string {
  const [h, m] = time.split(':').map(Number);
  const d = new Date();
  d.setHours(h, m + mins, 0, 0);
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}
