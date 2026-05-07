import { TopBar } from '@/components/TopBar';
import { PageContainer } from '@/components/PageContainer';
import { uazapiInstances } from '@/lib/mock/uazapi';
import { gestores } from '@/lib/mock/gestores';
import { formatPhone, formatDateTime } from '@/lib/format';
import { Plus, Settings, MessageCircle } from 'lucide-react';

export default function ConexoesPage() {
  return (
    <>
      <TopBar
        title="Conexões WhatsApp (Uazapi)"
        subtitle="Instâncias usadas para envio de relatórios e alertas"
        actions={<button className="btn-primary"><Plus className="w-4 h-4" /> Adicionar instância</button>}
      />
      <PageContainer>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {uazapiInstances.map((u) => {
            const gs = gestores.filter((g) => u.gestor_ids.includes(g.id));
            return (
              <div key={u.id} className="card p-5">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-accent-green/15 text-accent-green flex items-center justify-center">
                      <MessageCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-base font-semibold">{u.nome}</div>
                      <div className="text-sm text-text-muted font-mono">{formatPhone(u.numero)}</div>
                    </div>
                  </div>
                  <span className={u.status === 'conectado' ? 'badge-green' : 'badge-red'}>
                    {u.status}
                  </span>
                </div>

                <dl className="grid grid-cols-3 gap-3 text-sm border-y border-border py-3 my-3">
                  <div>
                    <dt className="label">Clientes</dt>
                    <dd className="mt-1 font-semibold">{u.cliente_ids.length}</dd>
                  </div>
                  <div>
                    <dt className="label">Gestores</dt>
                    <dd className="mt-1 font-semibold">{u.gestor_ids.length}</dd>
                  </div>
                  <div>
                    <dt className="label">Última atividade</dt>
                    <dd className="mt-1 text-xs">{formatDateTime(u.ultima_atividade)}</dd>
                  </div>
                </dl>

                <div className="text-xs text-text-muted mb-1">Token:</div>
                <div className="font-mono text-xs bg-bg-input border border-border rounded px-2 py-1.5 mb-3 truncate">
                  {u.token}
                </div>

                {gs.length > 0 && (
                  <div>
                    <div className="text-xs text-text-muted mb-2">Gestores que usam:</div>
                    <div className="flex flex-wrap gap-1">
                      {gs.map((g) => <span key={g.id} className="badge-blue">{g.nome}</span>)}
                    </div>
                  </div>
                )}

                <div className="flex gap-2 mt-4">
                  <button className="btn-secondary flex-1"><Settings className="w-4 h-4" /> Gerenciar</button>
                </div>
              </div>
            );
          })}
        </div>
      </PageContainer>
    </>
  );
}
