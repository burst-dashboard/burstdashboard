import Link from 'next/link';
import { notFound } from 'next/navigation';
import { TopBar } from '@/components/TopBar';
import { PageContainer } from '@/components/PageContainer';
import { gestores, gestorById } from '@/lib/mock/gestores';
import { clientesByGestor } from '@/lib/mock/clientes';
import { contasByGestor } from '@/lib/mock/contas-anuncio';
import { templatesByGestor } from '@/lib/mock/templates';
import { alertasByGestor } from '@/lib/mock/alertas';
import { uazapiById } from '@/lib/mock/uazapi';
import { formatPhone, formatBRL } from '@/lib/format';
import { ArrowLeft, MessageSquare } from 'lucide-react';

export function generateStaticParams() {
  return gestores.map((g) => ({ id: g.id }));
}

export default function GestorDetailPage({ params }: { params: { id: string } }) {
  const g = gestorById(params.id);
  if (!g) notFound();
  const cs = clientesByGestor(g.id);
  const contas = contasByGestor(g.id);
  const tmpls = templatesByGestor(g.id);
  const alertas = alertasByGestor(g.id);
  const uaz = uazapiById(g.uazapi_id);

  return (
    <>
      <TopBar
        title={g.nome}
        subtitle={`Gestor de tráfego • ${g.email} • ${formatPhone(g.numero_gestor)}`}
        actions={
          <Link href={`/relatorios/semanais?gestor=${g.id}`} className="btn-primary">
            <MessageSquare className="w-4 h-4" /> Disparar fila semanal
          </Link>
        }
      />
      <PageContainer>
        <Link href="/gestores" className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-text mb-4">
          <ArrowLeft className="w-4 h-4" /> Voltar
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 space-y-5">
            {/* Carteira de clientes */}
            <div className="card p-5">
              <h2 className="text-base font-semibold mb-3">Carteira ({cs.length} clientes)</h2>
              <table className="w-full text-sm">
                <thead className="text-text-muted text-xs">
                  <tr className="text-left">
                    <th className="font-normal pb-2">Cliente</th>
                    <th className="font-normal pb-2">Procedimento</th>
                    <th className="font-normal pb-2">Conta Meta</th>
                    <th className="font-normal pb-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {cs.map((c) => {
                    const conta = contas.find((ca) => ca.cliente_id === c.id);
                    return (
                      <tr key={c.id} className="border-t border-border">
                        <td className="py-2">
                          <Link href={`/clientes/${c.id}`} className="hover:text-brand">{c.nome}</Link>
                        </td>
                        <td className="py-2 text-text-muted">{c.procedimento || '—'}</td>
                        <td className="py-2 text-xs">
                          {conta ? <span className="font-mono text-text-muted">{conta.meta_account_id}</span> : <span className="badge-amber">Não vinculada</span>}
                        </td>
                        <td className="py-2">
                          {c.ativo ? <span className="badge-green">Ativo</span> : <span className="badge-neutral">Inativo</span>}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Contas Meta */}
            <div className="card p-5">
              <h2 className="text-base font-semibold mb-3">Contas de anúncio ({contas.length})</h2>
              <ul className="space-y-2 text-sm">
                {contas.map((ca) => (
                  <li key={ca.id} className="flex items-center justify-between p-3 border border-border rounded-lg">
                    <div className="min-w-0">
                      <div className="font-medium truncate">{ca.nome}</div>
                      <div className="text-xs text-text-muted font-mono">{ca.meta_account_id} • {ca.tipo_pagamento}</div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-sm">{formatBRL(ca.saldo)}</div>
                      <span className={
                        ca.status === 'ativa' ? 'badge-green' :
                        ca.status === 'erro' ? 'badge-red' : 'badge-amber'
                      }>{ca.status}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-5">
            <div className="card p-5">
              <h3 className="text-sm font-semibold mb-3">WhatsApp do gestor</h3>
              {uaz && (
                <div className="text-sm">
                  <div className="font-medium">{uaz.nome}</div>
                  <div className="text-xs text-text-muted font-mono">{formatPhone(g.numero_gestor)}</div>
                  <div className="mt-2"><span className="badge-green">Conectado</span></div>
                </div>
              )}
            </div>

            <div className="card p-5">
              <h3 className="text-sm font-semibold mb-3">Templates ({tmpls.length})</h3>
              <ul className="space-y-2 text-sm">
                {tmpls.map((t) => (
                  <li key={t.id} className="border border-border rounded p-2">
                    <div className="font-medium text-sm">{t.nome}</div>
                    <div className="text-xs text-text-muted">{t.variaveis_usadas.length} variáveis • {t.cliente_ids.length} cliente(s)</div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card p-5">
              <h3 className="text-sm font-semibold mb-3">Alertas configurados ({alertas.length})</h3>
              <ul className="space-y-1 text-xs text-text-muted">
                <li>{alertas.filter((a) => a.tipo === 'cartao_erro').length} de erro de cartão</li>
                <li>{alertas.filter((a) => a.tipo === 'pix_threshold').length} de saldo Pix</li>
                <li className="text-accent-red">{alertas.filter((a) => a.status === 'disparado').length} disparados agora</li>
              </ul>
            </div>
          </div>
        </div>
      </PageContainer>
    </>
  );
}
