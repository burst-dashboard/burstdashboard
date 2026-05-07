'use client';

import { useState } from 'react';
import Link from 'next/link';
import { TopBar } from '@/components/TopBar';
import { PageContainer } from '@/components/PageContainer';
import { MetricSelector } from '@/components/MetricSelector';
import { clientes } from '@/lib/mock/clientes';
import { contasAnuncio } from '@/lib/mock/contas-anuncio';
import { getMetricsByKeys } from '@/lib/meta-metrics';
import { getInsightsMock, formatMetricValue } from '@/lib/mock/insights';
import { ArrowLeft, Save, Send, FileBarChart } from 'lucide-react';

const PRESETS = [
  { label: 'Mês passado', start: '2026-04-01', end: '2026-04-30' },
  { label: 'Este mês', start: '2026-05-01', end: '2026-05-06' },
  { label: 'Últimos 30 dias', start: '2026-04-07', end: '2026-05-06' },
  { label: 'Últimos 7 dias', start: '2026-04-30', end: '2026-05-06' },
];

export default function NovoRelatorioPage() {
  const [step, setStep] = useState<'config' | 'metricas' | 'preview'>('config');
  const [clienteId, setClienteId] = useState(clientes[0].id);
  const [periodoInicio, setPeriodoInicio] = useState('2026-04-01');
  const [periodoFim, setPeriodoFim] = useState('2026-04-30');
  const [metricas, setMetricas] = useState<string[]>([
    'spend', 'reach', 'impressions', 'cpm', 'ctr',
    'onsite_conversion.messaging_conversation_started_7d',
    'cost_per_messaging_conversation_started_7d', 'profile_visits',
  ]);

  const cliente = clientes.find((c) => c.id === clienteId)!;
  const conta = contasAnuncio.find((c) => c.id === cliente.conta_anuncio_id);
  const insights = conta ? getInsightsMock(conta.meta_account_id) : null;
  const selectedDefs = getMetricsByKeys(metricas);

  return (
    <>
      <TopBar
        title="Novo relatório mensal"
        subtitle={`Etapa ${step === 'config' ? '1' : step === 'metricas' ? '2' : '3'} de 3`}
      />
      <PageContainer>
        <Link href="/relatorios/mensais" className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-text mb-4">
          <ArrowLeft className="w-4 h-4" /> Voltar
        </Link>

        {/* Stepper */}
        <div className="flex items-center gap-3 mb-6">
          {(['config', 'metricas', 'preview'] as const).map((s, i) => (
            <div key={s} className="flex items-center gap-3">
              <button
                onClick={() => setStep(s)}
                className={`w-8 h-8 rounded-full text-xs font-semibold flex items-center justify-center ${
                  step === s ? 'bg-brand text-white' : 'bg-bg-hover text-text-muted'
                }`}
              >
                {i + 1}
              </button>
              <span className={`text-sm ${step === s ? 'font-medium' : 'text-text-muted'}`}>
                {s === 'config' ? 'Configuração' : s === 'metricas' ? 'Métricas' : 'Preview & envio'}
              </span>
              {i < 2 && <div className="w-12 h-px bg-border" />}
            </div>
          ))}
        </div>

        {/* STEP 1: Configuração */}
        {step === 'config' && (
          <div className="card p-6 max-w-3xl">
            <h2 className="text-base font-semibold mb-4">Configuração do relatório</h2>

            <div className="space-y-4">
              <div>
                <label className="label block mb-1">Cliente</label>
                <select className="input" value={clienteId} onChange={(e) => setClienteId(e.target.value)}>
                  {clientes.filter((c) => c.ativo).map((c) => (
                    <option key={c.id} value={c.id}>{c.nome}</option>
                  ))}
                </select>
                {!conta && (
                  <p className="text-xs text-accent-amber mt-1">⚠️ Este cliente não tem conta Meta vinculada — vincule antes de gerar.</p>
                )}
              </div>

              <div>
                <label className="label block mb-2">Período</label>
                <div className="flex gap-2 flex-wrap mb-3">
                  {PRESETS.map((p) => (
                    <button
                      key={p.label}
                      onClick={() => { setPeriodoInicio(p.start); setPeriodoFim(p.end); }}
                      className="badge-neutral hover:bg-bg-hover"
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-text-muted">Início</label>
                    <input type="date" className="input" value={periodoInicio} onChange={(e) => setPeriodoInicio(e.target.value)} />
                  </div>
                  <div>
                    <label className="text-xs text-text-muted">Fim</label>
                    <input type="date" className="input" value={periodoFim} onChange={(e) => setPeriodoFim(e.target.value)} />
                  </div>
                </div>
              </div>

              {conta && (
                <div className="p-3 bg-bg-input rounded-lg border border-border">
                  <div className="text-xs text-text-muted mb-1">Conta Meta vinculada</div>
                  <div className="text-sm">{conta.nome}</div>
                  <div className="text-xs text-text-dim font-mono">{conta.meta_account_id}</div>
                </div>
              )}
            </div>

            <div className="flex justify-end mt-6">
              <button onClick={() => setStep('metricas')} className="btn-primary">
                Próximo: escolher métricas →
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Métricas */}
        {step === 'metricas' && (
          <>
            <MetricSelector selected={metricas} onChange={setMetricas} />
            <div className="flex items-center justify-between mt-4">
              <button onClick={() => setStep('config')} className="btn-ghost">← Voltar</button>
              <button
                onClick={() => setStep('preview')}
                disabled={metricas.length === 0}
                className="btn-primary"
              >
                Próximo: ver preview ({metricas.length} métricas) →
              </button>
            </div>
          </>
        )}

        {/* STEP 3: Preview */}
        {step === 'preview' && (
          <div className="space-y-4">
            <div className="card p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 text-text-muted text-xs mb-1">
                    <FileBarChart className="w-4 h-4" /> Pré-visualização do relatório
                  </div>
                  <h2 className="text-xl font-semibold">{cliente.nome}</h2>
                  <p className="text-sm text-text-muted">{periodoInicio} → {periodoFim} • {metricas.length} métricas</p>
                </div>
                <div className="text-right text-xs text-text-muted">
                  <div>Conta Meta:</div>
                  <div className="font-mono">{conta?.meta_account_id}</div>
                </div>
              </div>

              {/* Grid de métricas */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {selectedDefs.map((m) => {
                  const value = insights?.[m.key];
                  return (
                    <div key={m.key} className="border border-border rounded-lg p-3">
                      <div className="text-xs text-text-muted mb-1 truncate">{m.label}</div>
                      <div className="text-lg font-semibold">
                        {value !== undefined ? formatMetricValue(m.key, value, m.format) : '—'}
                      </div>
                      <div className="text-[10px] text-text-dim font-mono truncate mt-0.5">{m.key}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="card p-5">
              <h3 className="text-sm font-semibold mb-3">Como entregar</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <button className="btn-secondary"><Save className="w-4 h-4" /> Salvar como rascunho</button>
                <button className="btn-secondary">📄 Exportar PDF</button>
                <button className="btn-primary"><Send className="w-4 h-4" /> Enviar via WhatsApp</button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <button onClick={() => setStep('metricas')} className="btn-ghost">← Voltar para métricas</button>
            </div>
          </div>
        )}
      </PageContainer>
    </>
  );
}
