import { TopBar } from '@/components/TopBar';
import { PageContainer } from '@/components/PageContainer';
import { contasAnuncio } from '@/lib/mock/contas-anuncio';
import { clientes } from '@/lib/mock/clientes';
import { gestores } from '@/lib/mock/gestores';
import { formatBRL } from '@/lib/format';
import { Plus, Link as LinkIcon, AlertCircle } from 'lucide-react';

export default function IntegracoesPage() {
  // Agrupar por BM (deduzido pelo prefixo do meta_account_id)
  const bms = [
    { id: 'bm1', label: 'BM 1 — Conta principal Ricardo', prefixo: 'act_11', cor: 'bg-blue-500/15 text-blue-400' },
    { id: 'bm2', label: 'BM 2 — Conta Erick', prefixo: 'act_22', cor: 'bg-purple-500/15 text-purple-400' },
    { id: 'bm3', label: 'BM 3 — Conta Thuisa/Maria', prefixo: 'act_33', cor: 'bg-pink-500/15 text-pink-400' },
  ];

  return (
    <>
      <TopBar
        title="Integrações Meta Ads"
        subtitle="3 BMs conectadas via API • Tokens armazenados no .env do servidor"
        actions={<button className="btn-primary"><Plus className="w-4 h-4" /> Conectar nova BM</button>}
      />
      <PageContainer>
        <div className="mb-5 p-4 rounded-lg border border-brand/30 bg-brand/5 text-sm">
          <div className="flex gap-3">
            <AlertCircle className="w-5 h-5 text-brand shrink-0 mt-0.5" />
            <div>
              <div className="font-medium mb-1">Como funciona</div>
              <p className="text-text-muted leading-relaxed">
                As chaves do Meta Marketing API ficam guardadas no <code className="text-xs bg-bg-input px-1.5 py-0.5 rounded">.env</code> do servidor.
                Os gestores nunca veem os tokens — apenas conectam manualmente <strong>clientes ↔ contas de anúncio</strong>{' '}
                pelo <code className="text-xs bg-bg-input px-1.5 py-0.5 rounded">act_id</code>.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {bms.map((bm) => {
            const contas = contasAnuncio.filter((c) => c.meta_account_id.startsWith(bm.prefixo));
            return (
              <div key={bm.id} className="card overflow-hidden">
                <div className="p-4 border-b border-border flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg ${bm.cor} flex items-center justify-center font-bold text-sm`}>
                      M
                    </div>
                    <div>
                      <div className="font-semibold">{bm.label}</div>
                      <div className="text-xs text-text-muted">{contas.length} contas de anúncio</div>
                    </div>
                  </div>
                  <span className="badge-green">Conectada</span>
                </div>

                <table className="w-full text-sm">
                  <thead className="bg-bg-hover/40 border-b border-border text-text-muted text-xs uppercase tracking-wide">
                    <tr className="text-left">
                      <th className="px-4 py-2.5 font-medium">Meta Account ID</th>
                      <th className="px-4 py-2.5 font-medium">Nome</th>
                      <th className="px-4 py-2.5 font-medium">Cliente vinculado</th>
                      <th className="px-4 py-2.5 font-medium">Gestor</th>
                      <th className="px-4 py-2.5 font-medium">Pagamento</th>
                      <th className="px-4 py-2.5 font-medium">Saldo</th>
                      <th className="px-4 py-2.5 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {contas.map((ca) => {
                      const cliente = clientes.find((c) => c.id === ca.cliente_id);
                      const gestor = gestores.find((g) => ca.gestor_ids.includes(g.id));
                      return (
                        <tr key={ca.id} className="border-t border-border">
                          <td className="px-4 py-2.5 font-mono text-xs">{ca.meta_account_id}</td>
                          <td className="px-4 py-2.5">{ca.nome}</td>
                          <td className="px-4 py-2.5">
                            {cliente ? cliente.nome : <span className="badge-amber"><LinkIcon className="w-3 h-3" /> Sem vínculo</span>}
                          </td>
                          <td className="px-4 py-2.5 text-xs">{gestor?.nome || '—'}</td>
                          <td className="px-4 py-2.5 capitalize text-xs">{ca.tipo_pagamento}</td>
                          <td className="px-4 py-2.5">{formatBRL(ca.saldo)}</td>
                          <td className="px-4 py-2.5">
                            <span className={
                              ca.status === 'ativa' ? 'badge-green' :
                              ca.status === 'erro' ? 'badge-red' : 'badge-amber'
                            }>{ca.status}</span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            );
          })}
        </div>
      </PageContainer>
    </>
  );
}
