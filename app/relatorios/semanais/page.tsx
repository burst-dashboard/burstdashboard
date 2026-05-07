import Link from 'next/link';
import { TopBar } from '@/components/TopBar';
import { PageContainer } from '@/components/PageContainer';
import { gestores } from '@/lib/mock/gestores';
import { clientesByGestor } from '@/lib/mock/clientes';
import { metricasSemanaisByGestor } from '@/lib/mock/metricas-semanais';
import { templatesByGestor } from '@/lib/mock/templates';
import { uazapiById } from '@/lib/mock/uazapi';
import { formatPhone, formatDateTime } from '@/lib/format';
import { MessageSquare, Clock, ChevronRight, Play } from 'lucide-react';

export default function RelatoriosSemanaisPage() {
  return (
    <>
      <TopBar
        title="Relatórios semanais (WhatsApp)"
        subtitle="Cada gestor dispara N mensagens — uma por cliente — com 1 minuto de intervalo entre elas"
      />
      <PageContainer>
        <div className="mb-5 p-4 rounded-lg border border-brand/30 bg-brand/5 text-sm flex items-start gap-3">
          <MessageSquare className="w-5 h-5 text-brand shrink-0 mt-0.5" />
          <div>
            <div className="font-medium mb-1">Como funciona o fluxo</div>
            <ol className="text-text-muted list-decimal list-inside space-y-1">
              <li>O gestor seleciona o template e o horário de disparo (ex: quarta-feira 15:00)</li>
              <li>O sistema gera uma <strong>prévia</strong> das N mensagens (uma por cliente da carteira)</li>
              <li>Gestor revisa cada mensagem, edita o que quiser, desabilita as que não interessam</li>
              <li>Ao confirmar, as mensagens vão pra <strong>fila</strong> e disparam de 1 em 1 minuto pro WhatsApp do gestor</li>
            </ol>
          </div>
        </div>

        <div className="space-y-4">
          {gestores.filter((g) => g.cliente_ids.length > 0).map((g) => {
            const cs = clientesByGestor(g.id);
            const ms = metricasSemanaisByGestor(g.id);
            const ts = templatesByGestor(g.id);
            const uaz = uazapiById(g.uazapi_id);
            const ativos = cs.filter((c) => c.ativo).length;
            const duracaoMin = Math.max(0, ativos - 1);
            const ultimoEnvio = ms
              .map((m) => m.ultimo_envio)
              .filter(Boolean)
              .sort()
              .reverse()[0] as string | undefined;

            return (
              <div key={g.id} className="card overflow-hidden">
                <div className="p-5 flex items-center gap-4 border-b border-border">
                  <div className="w-12 h-12 rounded-full bg-brand/15 text-brand text-base font-semibold flex items-center justify-center shrink-0">
                    {g.nome.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3">
                      <span className="text-base font-semibold">{g.nome}</span>
                      <span className="text-xs text-text-muted font-mono">{formatPhone(g.numero_gestor)}</span>
                    </div>
                    <div className="text-xs text-text-muted mt-0.5">
                      {ativos} cliente{ativos !== 1 && 's'} ativos • {ts.length} template{ts.length !== 1 && 's'} • Último envio: {formatDateTime(ultimoEnvio || null)}
                    </div>
                  </div>

                  <Link
                    href={`/relatorios/semanais/${g.id}`}
                    className="btn-primary"
                  >
                    <Play className="w-4 h-4" /> Preparar fila
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border">
                  <div className="p-4">
                    <div className="text-xs text-text-muted uppercase tracking-wide mb-2">Carteira</div>
                    <div className="text-2xl font-semibold">{ativos}</div>
                    <div className="text-xs text-text-muted">mensagens serão geradas</div>
                  </div>
                  <div className="p-4">
                    <div className="text-xs text-text-muted uppercase tracking-wide mb-2 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> Duração estimada
                    </div>
                    <div className="text-2xl font-semibold">{duracaoMin} min</div>
                    <div className="text-xs text-text-muted">intervalo de 1 min entre envios</div>
                  </div>
                  <div className="p-4">
                    <div className="text-xs text-text-muted uppercase tracking-wide mb-2">WhatsApp</div>
                    <div className="text-sm font-medium truncate">{uaz?.nome}</div>
                    <span className={uaz?.status === 'conectado' ? 'badge-green mt-1' : 'badge-red mt-1'}>{uaz?.status}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </PageContainer>
    </>
  );
}
