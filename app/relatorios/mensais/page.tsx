import Link from 'next/link';
import { TopBar } from '@/components/TopBar';
import { PageContainer } from '@/components/PageContainer';
import { relatoriosMensais } from '@/lib/mock/relatorios';
import { clienteById } from '@/lib/mock/clientes';
import { gestorById } from '@/lib/mock/gestores';
import { formatDateTime } from '@/lib/format';
import { Plus, ChevronRight } from 'lucide-react';

export default function RelatoriosMensaisPage() {
  return (
    <>
      <TopBar
        title="Relatórios mensais"
        subtitle="Período padrão = mês cheio • também aceita período personalizado"
        actions={
          <Link href="/relatorios/mensais/novo" className="btn-primary">
            <Plus className="w-4 h-4" /> Criar relatório
          </Link>
        }
      />
      <PageContainer>
        <div className="card overflow-hidden">
          <div className="p-4 border-b border-border flex items-center gap-3 flex-wrap">
            <input className="input max-w-xs" placeholder="Buscar relatório..." />
            <select className="input max-w-xs">
              <option>Todos os status</option>
              <option>Rascunho</option>
              <option>Gerado</option>
              <option>Enviado</option>
            </select>
          </div>
          <table className="w-full text-sm">
            <thead className="bg-bg-hover/40 border-b border-border">
              <tr className="text-left text-text-muted text-xs uppercase tracking-wide">
                <th className="px-4 py-3 font-medium">Nome</th>
                <th className="px-4 py-3 font-medium">Cliente</th>
                <th className="px-4 py-3 font-medium">Gestor</th>
                <th className="px-4 py-3 font-medium">Período</th>
                <th className="px-4 py-3 font-medium">Métricas</th>
                <th className="px-4 py-3 font-medium">Criado</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {relatoriosMensais.map((r) => {
                const c = clienteById(r.cliente_id);
                const g = gestorById(r.gestor_id);
                return (
                  <tr key={r.id} className="border-t border-border hover:bg-bg-hover/30">
                    <td className="px-4 py-3">
                      <Link href={`/relatorios/mensais/${r.id}`} className="font-medium hover:text-brand">{r.nome}</Link>
                    </td>
                    <td className="px-4 py-3 text-text-muted">{c?.nome}</td>
                    <td className="px-4 py-3 text-xs">{g?.nome}</td>
                    <td className="px-4 py-3 text-xs text-text-muted">{r.periodo_inicio} → {r.periodo_fim}</td>
                    <td className="px-4 py-3 text-xs">{r.metricas_selecionadas.length}</td>
                    <td className="px-4 py-3 text-xs text-text-muted">{formatDateTime(r.data_criacao)}</td>
                    <td className="px-4 py-3">
                      <span className={
                        r.status === 'enviado' ? 'badge-green' :
                        r.status === 'gerado' ? 'badge-blue' : 'badge-neutral'
                      }>{r.status}</span>
                    </td>
                    <td className="px-4 py-3">
                      <Link href={`/relatorios/mensais/${r.id}`}>
                        <ChevronRight className="w-4 h-4 text-text-dim" />
                      </Link>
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
