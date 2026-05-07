import Link from 'next/link';
import { TopBar } from '@/components/TopBar';
import { PageContainer } from '@/components/PageContainer';
import { gestores } from '@/lib/mock/gestores';
import { contasByGestor } from '@/lib/mock/contas-anuncio';
import { alertasByGestor } from '@/lib/mock/alertas';
import { formatPhone } from '@/lib/format';
import { ChevronRight, MessageSquare, Plug, AlertTriangle } from 'lucide-react';

export default function GestoresPage() {
  return (
    <>
      <TopBar title="Gestores de tráfego" subtitle={`${gestores.length} cadastrados`} />
      <PageContainer>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {gestores.map((g) => {
            const contas = contasByGestor(g.id);
            const alertasAtivos = alertasByGestor(g.id).filter((a) => a.status === 'disparado');
            return (
              <Link
                key={g.id}
                href={`/gestores/${g.id}`}
                className="card p-5 hover:bg-bg-hover transition-colors block"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand/15 text-brand text-base font-semibold flex items-center justify-center shrink-0">
                    {g.nome.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-base font-semibold">{g.nome}</div>
                        <div className="text-xs text-text-muted">{g.email}</div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-text-dim shrink-0" />
                    </div>
                    <div className="text-xs text-text-dim mt-1 font-mono">{formatPhone(g.numero_gestor)}</div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-border">
                  <div className="text-center">
                    <div className="text-lg font-semibold">{g.cliente_ids.length}</div>
                    <div className="text-[10px] text-text-muted uppercase tracking-wide flex items-center justify-center gap-1">
                      <MessageSquare className="w-3 h-3" /> Clientes
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold">{contas.length}</div>
                    <div className="text-[10px] text-text-muted uppercase tracking-wide flex items-center justify-center gap-1">
                      <Plug className="w-3 h-3" /> Contas
                    </div>
                  </div>
                  <div className="text-center">
                    <div className={`text-lg font-semibold ${alertasAtivos.length > 0 ? 'text-accent-red' : ''}`}>
                      {alertasAtivos.length}
                    </div>
                    <div className="text-[10px] text-text-muted uppercase tracking-wide flex items-center justify-center gap-1">
                      <AlertTriangle className="w-3 h-3" /> Alertas
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </PageContainer>
    </>
  );
}
