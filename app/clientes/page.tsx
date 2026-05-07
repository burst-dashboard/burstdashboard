import Link from 'next/link';
import { TopBar } from '@/components/TopBar';
import { PageContainer } from '@/components/PageContainer';
import { Toggle } from '@/components/Toggle';
import { clientes } from '@/lib/mock/clientes';
import { gestores } from '@/lib/mock/gestores';
import { contasAnuncio } from '@/lib/mock/contas-anuncio';
import { Plus, Link as LinkIcon, MoreHorizontal } from 'lucide-react';

export default function ClientesPage() {
  return (
    <>
      <TopBar
        title="Clientes"
        subtitle={`${clientes.length} cadastrados • ${clientes.filter(c => c.ativo).length} ativos`}
        actions={
          <button className="btn-primary"><Plus className="w-4 h-4" /> Novo cliente</button>
        }
      />
      <PageContainer>
        <div className="card overflow-hidden">
          <div className="p-4 border-b border-border flex items-center gap-3 flex-wrap">
            <input className="input max-w-xs" placeholder="Buscar cliente..." />
            <select className="input max-w-xs">
              <option>Todos os gestores</option>
              {gestores.map((g) => <option key={g.id}>{g.nome}</option>)}
            </select>
            <select className="input max-w-xs">
              <option>Todos os status</option>
              <option>Ativos</option>
              <option>Inativos</option>
              <option>Sem conta vinculada</option>
            </select>
            <span className="ml-auto text-xs text-text-muted">{clientes.length} registros</span>
          </div>

          <table className="w-full text-sm">
            <thead className="bg-bg-hover/40 border-b border-border">
              <tr className="text-left text-text-muted text-xs uppercase tracking-wide">
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Cliente</th>
                <th className="px-4 py-3 font-medium">Procedimento</th>
                <th className="px-4 py-3 font-medium">Gestor</th>
                <th className="px-4 py-3 font-medium">Conta Meta vinculada</th>
                <th className="px-4 py-3 font-medium">Monday ID</th>
                <th className="px-4 py-3 font-medium"></th>
              </tr>
            </thead>
            <tbody>
              {clientes.map((c) => {
                const g = gestores.find((g) => g.id === c.id_gestor);
                const conta = contasAnuncio.find((ca) => ca.id === c.conta_anuncio_id);
                return (
                  <tr key={c.id} className="border-t border-border hover:bg-bg-hover/30">
                    <td className="px-4 py-3"><Toggle defaultChecked={c.ativo} /></td>
                    <td className="px-4 py-3">
                      <Link href={`/clientes/${c.id}`} className="font-medium hover:text-brand">{c.nome}</Link>
                    </td>
                    <td className="px-4 py-3 text-text-muted">{c.procedimento || '—'}</td>
                    <td className="px-4 py-3">
                      {g && <span className="badge-blue">{g.nome}</span>}
                    </td>
                    <td className="px-4 py-3">
                      {conta ? (
                        <span className="text-xs text-text-muted">
                          <span className="text-text">{conta.meta_account_id}</span>
                          <span className="block text-text-dim">{conta.nome.replace(/^CA-\d+ – /, '')}</span>
                        </span>
                      ) : (
                        <span className="badge-amber"><LinkIcon className="w-3 h-3" /> Não vinculada</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-xs text-text-muted">{c.monday_id}</td>
                    <td className="px-4 py-3">
                      <button className="p-1 rounded hover:bg-bg-hover"><MoreHorizontal className="w-4 h-4 text-text-dim" /></button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </PageContainer>
    </>
  );
}
