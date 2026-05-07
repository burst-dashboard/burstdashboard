import Link from 'next/link';
import { TopBar } from '@/components/TopBar';
import { PageContainer } from '@/components/PageContainer';
import { StatCard } from '@/components/StatCard';
import { Users, UserCog, Plug, MessageSquare, AlertTriangle, FileBarChart, Wifi, ChevronRight, TrendingUp } from 'lucide-react';
import { gestores } from '@/lib/mock/gestores';
import { clientes } from '@/lib/mock/clientes';
import { contasAnuncio } from '@/lib/mock/contas-anuncio';
import { uazapiInstances } from '@/lib/mock/uazapi';
import { alertasSaldo, alertasDisparados, notificacoesRecentes } from '@/lib/mock/alertas';
import { relatoriosMensais } from '@/lib/mock/relatorios';
import { metricasSemanais } from '@/lib/mock/metricas-semanais';
import { TOTAL_METRICS } from '@/lib/meta-metrics';
import { formatBRL, formatDateTime, timeAgo } from '@/lib/format';

export default function DashboardPage() {
  const ativos = clientes.filter((c) => c.ativo).length;
  const erros = contasAnuncio.filter((c) => c.status === 'erro').length;
  const saldoTotal = contasAnuncio.reduce((s, c) => s + c.saldo, 0);
  const disparados = alertasDisparados().length;
  const semConta = clientes.filter((c) => !c.conta_anuncio_id && c.ativo).length;

  return (
    <>
      <TopBar
        title="Dashboard"
        subtitle="Visão geral da operação"
        actions={
          <Link href="/relatorios/semanais" className="btn-primary">
            <MessageSquare className="w-4 h-4" /> Disparar relatórios semanais
          </Link>
        }
      />
      <PageContainer>
        {/* Banner de avisos */}
        {erros > 0 && (
          <div className="mb-5 p-3 rounded-lg bg-accent-red/10 border border-accent-red/30 flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-accent-red shrink-0" />
            <div className="flex-1 text-sm">
              <span className="font-medium text-accent-red">{erros} contas Meta Ads</span>{' '}
              <span className="text-text-muted">com erro de pagamento. Os gestores responsáveis foram notificados via WhatsApp.</span>
            </div>
            <Link href="/alertas" className="text-xs text-accent-red font-medium hover:underline shrink-0">
              Ver alertas →
            </Link>
          </div>
        )}

        {/* Cards de KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
          <StatCard label="Clientes ativos" value={ativos} hint={`de ${clientes.length} cadastrados`} icon={<Users className="w-4 h-4" />} />
          <StatCard label="Gestores" value={gestores.length} hint={`${gestores.filter((g) => g.cliente_ids.length > 0).length} com clientes`} icon={<UserCog className="w-4 h-4" />} />
          <StatCard label="Contas Meta" value={contasAnuncio.length} hint={`${contasAnuncio.filter((c) => c.status === 'ativa').length} ativas`} icon={<Plug className="w-4 h-4" />} />
          <StatCard label="WhatsApp conectados" value={uazapiInstances.filter((u) => u.status === 'conectado').length} hint={`${uazapiInstances.length} instâncias`} icon={<Wifi className="w-4 h-4" />} />
          <StatCard label="Saldo total Pix" value={formatBRL(saldoTotal)} hint="soma das contas ativas" icon={<TrendingUp className="w-4 h-4" />} tone="green" />
          <StatCard label="Alertas disparados" value={disparados} hint={`${alertasSaldo.length} configurados`} icon={<AlertTriangle className="w-4 h-4" />} tone={disparados > 0 ? 'red' : 'green'} />
        </div>

        {/* Grid principal */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Gestores e seus envios */}
          <div className="lg:col-span-2 card p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-base font-semibold">Gestores & disparo semanal</h2>
                <p className="text-xs text-text-muted">Cada gestor dispara N mensagens (uma por cliente) com 1 minuto de intervalo</p>
              </div>
              <Link href="/relatorios/semanais" className="text-xs text-brand hover:underline">Ver tudo →</Link>
            </div>
            <div className="space-y-2">
              {gestores.map((g) => {
                const cs = g.cliente_ids.length;
                const t = (cs - 1) * 60;
                const min = Math.floor(t / 60);
                return (
                  <Link
                    key={g.id}
                    href={`/gestores/${g.id}`}
                    className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-bg-hover transition-colors"
                  >
                    <div className="w-9 h-9 rounded-full bg-brand/15 text-brand text-xs font-semibold flex items-center justify-center">
                      {g.nome.slice(0, 2).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium">{g.nome}</div>
                      <div className="text-xs text-text-muted truncate">
                        {cs} cliente{cs !== 1 && 's'} • duração estimada do disparo: ~{cs > 0 ? min + ' min' : '—'}
                      </div>
                    </div>
                    <div className="text-xs text-text-muted hidden sm:block">{g.numero_gestor}</div>
                    <ChevronRight className="w-4 h-4 text-text-dim" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Resumo Meta API + relatórios */}
          <div className="space-y-5">
            <div className="card p-5">
              <h2 className="text-base font-semibold mb-1">Catálogo Meta API</h2>
              <p className="text-xs text-text-muted mb-4">Todas as métricas disponíveis no /insights endpoint</p>
              <div className="flex items-baseline gap-2 mb-3">
                <span className="text-3xl font-semibold">{TOTAL_METRICS}</span>
                <span className="text-xs text-text-muted">métricas no catálogo</span>
              </div>
              <div className="text-xs text-text-muted leading-relaxed">
                Custos, alcance, cliques, engajamento, vídeo, mensagens, conversões, leads, e-commerce,
                rankings de qualidade, recall de marca, instant experience e breakdowns demográficos.
              </div>
              <Link href="/relatorios/mensais/novo" className="btn-secondary w-full mt-4">
                <FileBarChart className="w-4 h-4" /> Criar relatório mensal
              </Link>
            </div>

            <div className="card p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-base font-semibold">Atividade recente</h2>
                <Link href="/notificacoes" className="text-xs text-brand hover:underline">ver tudo</Link>
              </div>
              <ul className="space-y-3 text-sm">
                {notificacoesRecentes(5).map((n) => (
                  <li key={n.id} className="flex items-start gap-3 text-xs">
                    <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                      n.tipo === 'alerta_saldo' ? 'bg-accent-red' :
                      n.tipo === 'relatorio_semanal' ? 'bg-accent-green' : 'bg-brand'
                    }`} />
                    <div className="flex-1 min-w-0">
                      <div className="text-text truncate">{n.conteudo.split('\n')[0]}</div>
                      <div className="text-text-dim mt-0.5">{timeAgo(n.enviado_em)}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Relatórios mensais e clientes sem conta */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-5">
          <div className="card p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-semibold">Relatórios mensais recentes</h2>
              <Link href="/relatorios/mensais" className="text-xs text-brand hover:underline">ver tudo</Link>
            </div>
            <table className="w-full text-sm">
              <thead className="text-text-dim">
                <tr className="text-left">
                  <th className="font-normal text-xs pb-2">Cliente</th>
                  <th className="font-normal text-xs pb-2">Período</th>
                  <th className="font-normal text-xs pb-2">Métricas</th>
                  <th className="font-normal text-xs pb-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {relatoriosMensais.map((r) => (
                  <tr key={r.id} className="border-t border-border">
                    <td className="py-2 truncate max-w-[200px]">{r.nome.replace(/^Relatório \w+\/\d+ – /, '')}</td>
                    <td className="py-2 text-xs text-text-muted">{r.periodo_inicio} → {r.periodo_fim}</td>
                    <td className="py-2 text-xs">{r.metricas_selecionadas.length}</td>
                    <td className="py-2">
                      <span className={
                        r.status === 'enviado' ? 'badge-green' :
                        r.status === 'gerado' ? 'badge-blue' : 'badge-neutral'
                      }>
                        {r.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="card p-5">
            <h2 className="text-base font-semibold mb-1">Clientes sem conta de anúncio vinculada</h2>
            <p className="text-xs text-text-muted mb-3">Vinculação manual feita pelo gestor — necessária pro Meta API puxar dados</p>
            {semConta === 0 ? (
              <p className="text-sm text-accent-green">Todos os clientes ativos estão com conta vinculada ✓</p>
            ) : (
              <ul className="space-y-2">
                {clientes
                  .filter((c) => !c.conta_anuncio_id && c.ativo)
                  .slice(0, 8)
                  .map((c) => {
                    const g = gestores.find((g) => g.id === c.id_gestor);
                    return (
                      <li key={c.id} className="flex items-center justify-between text-sm py-1">
                        <span className="truncate">{c.nome}</span>
                        <span className="text-xs text-text-muted">{g?.nome}</span>
                      </li>
                    );
                  })}
              </ul>
            )}
          </div>
        </div>
      </PageContainer>
    </>
  );
}
