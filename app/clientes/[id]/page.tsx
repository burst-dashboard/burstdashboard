import Link from 'next/link';
import { notFound } from 'next/navigation';
import { TopBar } from '@/components/TopBar';
import { PageContainer } from '@/components/PageContainer';
import { Toggle } from '@/components/Toggle';
import { clientes, clienteById } from '@/lib/mock/clientes';
import { gestorById } from '@/lib/mock/gestores';
import { contaByCliente, contasAnuncio } from '@/lib/mock/contas-anuncio';
import { uazapiById } from '@/lib/mock/uazapi';
import { templates } from '@/lib/mock/templates';
import { metricasSemanais } from '@/lib/mock/metricas-semanais';
import { relatoriosMensais } from '@/lib/mock/relatorios';
import { formatBRL, formatDate, formatDateTime, diaSemanaName } from '@/lib/format';
import { ArrowLeft, Link as LinkIcon, ExternalLink, MessageSquare, FileBarChart } from 'lucide-react';

export function generateStaticParams() {
  return clientes.map((c) => ({ id: c.id }));
}

export default function ClienteDetailPage({ params }: { params: { id: string } }) {
  const c = clienteById(params.id);
  if (!c) notFound();
  const g = gestorById(c.id_gestor);
  const conta = contaByCliente(c.id);
  const uaz = c.uazapi_id ? uazapiById(c.uazapi_id) : null;
  const ms = metricasSemanais.find((m) => m.id_cliente === c.id);
  const template = ms ? templates.find((t) => t.id === ms.id_template) : null;
  const relatorios = relatoriosMensais.filter((r) => r.cliente_id === c.id);

  return (
    <>
      <TopBar title={c.nome} subtitle={`Cliente • ${c.procedimento || 'Sem procedimento'} • Monday: ${c.monday_id}`} />
      <PageContainer>
        <Link href="/clientes" className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-text mb-4">
          <ArrowLeft className="w-4 h-4" /> Voltar para lista
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Coluna principal */}
          <div className="lg:col-span-2 space-y-5">
            {/* Info principal */}
            <div className="card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-semibold">Informações</h2>
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-text-muted">Ativo</span>
                  <Toggle defaultChecked={c.ativo} />
                </div>
              </div>
              <dl className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="label">Procedimento</dt>
                  <dd className="mt-1">{c.procedimento || '—'}</dd>
                </div>
                <div>
                  <dt className="label">ID Doutor</dt>
                  <dd className="mt-1 font-mono text-xs">{c.id_doutor}</dd>
                </div>
                <div>
                  <dt className="label">Monday ID</dt>
                  <dd className="mt-1 font-mono text-xs">{c.monday_id}</dd>
                </div>
                <div>
                  <dt className="label">Cadastro</dt>
                  <dd className="mt-1">{formatDate(c.data_cadastro)}</dd>
                </div>
                <div>
                  <dt className="label">Gestor</dt>
                  <dd className="mt-1">
                    {g ? (
                      <Link href={`/gestores/${g.id}`} className="text-brand hover:underline">{g.nome}</Link>
                    ) : '—'}
                  </dd>
                </div>
                <div>
                  <dt className="label">CS</dt>
                  <dd className="mt-1">{g?.cs_nome || '—'}</dd>
                </div>
              </dl>
            </div>

            {/* Vinculação com Meta */}
            <div className="card p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-base font-semibold">Conta de anúncio Meta</h2>
                  <p className="text-xs text-text-muted">Vinculação manual feita pelo gestor</p>
                </div>
                {!conta && <button className="btn-primary text-xs"><LinkIcon className="w-3 h-3" /> Vincular conta</button>}
              </div>
              {conta ? (
                <div className="border border-border rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="text-sm font-medium">{conta.nome}</div>
                      <div className="text-xs text-text-muted font-mono mt-0.5">{conta.meta_account_id}</div>
                    </div>
                    <span className={
                      conta.status === 'ativa' ? 'badge-green' :
                      conta.status === 'erro' ? 'badge-red' : 'badge-amber'
                    }>{conta.status}</span>
                  </div>
                  <dl className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <dt className="label">Pagamento</dt>
                      <dd className="mt-1 capitalize">{conta.tipo_pagamento}</dd>
                    </div>
                    <div>
                      <dt className="label">Saldo atual</dt>
                      <dd className="mt-1">{formatBRL(conta.saldo)}</dd>
                    </div>
                    <div>
                      <dt className="label">Threshold de alerta</dt>
                      <dd className="mt-1">{conta.saldo_minimo_alerta ? formatBRL(conta.saldo_minimo_alerta) : '—'}</dd>
                    </div>
                  </dl>
                  {conta.ultimo_erro && (
                    <div className="mt-3 p-2 rounded bg-accent-red/10 border border-accent-red/30 text-xs text-accent-red">
                      ⚠️ {conta.ultimo_erro}
                    </div>
                  )}
                </div>
              ) : (
                <div className="border border-dashed border-border rounded-lg p-6 text-center">
                  <LinkIcon className="w-8 h-8 text-text-dim mx-auto mb-2" />
                  <div className="text-sm text-text-muted">Nenhuma conta Meta vinculada</div>
                  <p className="text-xs text-text-dim mt-1 mb-3">O gestor precisa selecionar manualmente a conta correspondente</p>
                  <select className="input max-w-xs mx-auto">
                    <option>Selecione uma conta...</option>
                    {contasAnuncio.filter((c) => !c.cliente_id).map((ca) => (
                      <option key={ca.id}>{ca.meta_account_id} – {ca.nome}</option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {/* Configuração do envio semanal */}
            <div className="card p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-base font-semibold">Envio semanal (WhatsApp)</h2>
                  <p className="text-xs text-text-muted">Mensagem automática enviada todo {ms ? diaSemanaName(ms.dia_semana).toLowerCase() : '—'}</p>
                </div>
                {ms ? (
                  <span className="badge-green">Ativo</span>
                ) : (
                  <button className="btn-secondary text-xs">Configurar</button>
                )}
              </div>
              {ms && template ? (
                <div className="space-y-3 text-sm">
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <dt className="label">Template</dt>
                      <dd className="mt-1">{template.nome}</dd>
                    </div>
                    <div>
                      <dt className="label">Horário</dt>
                      <dd className="mt-1">{ms.horario_envio}</dd>
                    </div>
                    <div>
                      <dt className="label">Métricas</dt>
                      <dd className="mt-1">{ms.metricas_selecionadas.length} selecionadas</dd>
                    </div>
                  </div>
                  <div>
                    <dt className="label">Último envio</dt>
                    <dd className="mt-1">{formatDateTime(ms.ultimo_envio)}</dd>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-text-muted">Nenhuma configuração de envio semanal para este cliente.</p>
              )}
            </div>
          </div>

          {/* Lateral */}
          <div className="space-y-5">
            <div className="card p-5">
              <h3 className="text-sm font-semibold mb-3">Ações</h3>
              <div className="space-y-2">
                <Link href={`/relatorios/mensais/novo?cliente=${c.id}`} className="btn-secondary w-full justify-start">
                  <FileBarChart className="w-4 h-4" /> Gerar relatório mensal
                </Link>
                <Link href="/relatorios/semanais" className="btn-secondary w-full justify-start">
                  <MessageSquare className="w-4 h-4" /> Configurar envio semanal
                </Link>
              </div>
            </div>

            {uaz && (
              <div className="card p-5">
                <h3 className="text-sm font-semibold mb-3">WhatsApp</h3>
                <div className="text-sm">
                  <div className="font-medium">{uaz.nome}</div>
                  <div className="text-xs text-text-muted">{uaz.numero}</div>
                  <span className={`mt-2 ${uaz.status === 'conectado' ? 'badge-green' : 'badge-red'}`}>{uaz.status}</span>
                </div>
              </div>
            )}

            <div className="card p-5">
              <h3 className="text-sm font-semibold mb-3">Relatórios mensais</h3>
              {relatorios.length === 0 ? (
                <p className="text-sm text-text-muted">Nenhum relatório gerado ainda.</p>
              ) : (
                <ul className="space-y-2">
                  {relatorios.map((r) => (
                    <li key={r.id} className="text-sm border border-border rounded p-3">
                      <div className="text-xs">{r.periodo_inicio} → {r.periodo_fim}</div>
                      <div className="text-xs text-text-muted mt-1">{r.metricas_selecionadas.length} métricas • {r.status}</div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </PageContainer>
    </>
  );
}
