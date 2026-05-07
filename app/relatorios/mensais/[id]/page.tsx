import Link from 'next/link';
import { notFound } from 'next/navigation';
import { TopBar } from '@/components/TopBar';
import { PageContainer } from '@/components/PageContainer';
import { relatoriosMensais, relatorioById } from '@/lib/mock/relatorios';
import { clienteById } from '@/lib/mock/clientes';
import { gestorById } from '@/lib/mock/gestores';
import { contaById } from '@/lib/mock/contas-anuncio';
import { getMetricsByKeys, METRICS_BY_CATEGORY, CATEGORIES } from '@/lib/meta-metrics';
import { getInsightsMock, formatMetricValue } from '@/lib/mock/insights';
import { formatDateTime } from '@/lib/format';
import { ArrowLeft, Send, Download, FileBarChart } from 'lucide-react';

export function generateStaticParams() {
  return relatoriosMensais.map((r) => ({ id: r.id }));
}

export default function RelatorioMensalDetailPage({ params }: { params: { id: string } }) {
  const r = relatorioById(params.id);
  if (!r) notFound();
  const c = clienteById(r.cliente_id);
  const g = gestorById(r.gestor_id);
  const conta = contaById(r.conta_anuncio_id);
  const insights = conta ? getInsightsMock(conta.meta_account_id) : null;
  const selectedDefs = getMetricsByKeys(r.metricas_selecionadas);

  // Agrupar métricas por categoria
  const byCategory = CATEGORIES
    .map((cat) => ({
      cat,
      metrics: selectedDefs.filter((m) => m.category === cat.key),
    }))
    .filter((g) => g.metrics.length > 0);

  return (
    <>
      <TopBar
        title={r.nome}
        subtitle={`${r.periodo_inicio} → ${r.periodo_fim} • ${r.metricas_selecionadas.length} métricas`}
        actions={
          <div className="flex gap-2">
            <button className="btn-secondary"><Download className="w-4 h-4" /> PDF</button>
            <button className="btn-primary"><Send className="w-4 h-4" /> Enviar</button>
          </div>
        }
      />
      <PageContainer>
        <Link href="/relatorios/mensais" className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-text mb-4">
          <ArrowLeft className="w-4 h-4" /> Voltar
        </Link>

        {/* Cabeçalho */}
        <div className="card p-6 mb-5">
          <div className="flex items-start justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs text-text-muted mb-2">
                <FileBarChart className="w-4 h-4" />
                <span>Relatório mensal</span>
                <span>•</span>
                <span className={
                  r.status === 'enviado' ? 'badge-green' :
                  r.status === 'gerado' ? 'badge-blue' : 'badge-neutral'
                }>{r.status}</span>
              </div>
              <h2 className="text-2xl font-semibold mb-1">{c?.nome}</h2>
              <p className="text-sm text-text-muted">
                Período: {r.periodo_inicio} → {r.periodo_fim} • Gestor: {g?.nome}
                {r.data_envio && ` • Enviado ${formatDateTime(r.data_envio)} para ${r.destinatario}`}
              </p>
            </div>
            {conta && (
              <div className="text-right text-xs">
                <div className="text-text-muted">Conta Meta:</div>
                <div className="font-medium">{conta.nome}</div>
                <div className="font-mono text-text-dim">{conta.meta_account_id}</div>
              </div>
            )}
          </div>
        </div>

        {/* Métricas agrupadas por categoria */}
        <div className="space-y-5">
          {byCategory.map(({ cat, metrics }) => (
            <div key={cat.key} className="card p-5">
              <div className="mb-3">
                <h3 className="text-base font-semibold">{cat.label}</h3>
                <p className="text-xs text-text-muted">{cat.description}</p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {metrics.map((m) => {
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
          ))}
        </div>
      </PageContainer>
    </>
  );
}
