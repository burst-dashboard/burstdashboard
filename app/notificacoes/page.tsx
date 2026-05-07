import { TopBar } from '@/components/TopBar';
import { PageContainer } from '@/components/PageContainer';
import { WhatsAppMessage } from '@/components/WhatsAppMessage';
import { notificacoes } from '@/lib/mock/alertas';
import { gestorById } from '@/lib/mock/gestores';
import { clienteById } from '@/lib/mock/clientes';
import { formatDateTime, formatPhone } from '@/lib/format';
import { Filter, MessageSquare, AlertTriangle, FileBarChart } from 'lucide-react';

export default function NotificacoesPage() {
  const ordenadas = [...notificacoes].sort((a, b) => (b.enviado_em || '').localeCompare(a.enviado_em || ''));

  return (
    <>
      <TopBar title="Histórico de notificações" subtitle={`${notificacoes.length} envios registrados`} />
      <PageContainer>
        <div className="card p-4 mb-4 flex items-center gap-3 flex-wrap">
          <Filter className="w-4 h-4 text-text-muted" />
          <select className="input max-w-xs">
            <option>Todos os tipos</option>
            <option>Relatório semanal</option>
            <option>Relatório mensal</option>
            <option>Alerta de saldo</option>
          </select>
          <select className="input max-w-xs">
            <option>Todos os gestores</option>
          </select>
          <select className="input max-w-xs">
            <option>Todos os status</option>
            <option>Enviada</option>
            <option>Falhou</option>
            <option>Agendada</option>
          </select>
          <span className="ml-auto text-xs text-text-muted">{ordenadas.length} resultados</span>
        </div>

        <div className="space-y-3">
          {ordenadas.map((n) => {
            const g = gestorById(n.gestor_id);
            const c = n.cliente_id ? clienteById(n.cliente_id) : null;
            const Icon = n.tipo === 'alerta_saldo' ? AlertTriangle :
                         n.tipo === 'relatorio_semanal' ? MessageSquare :
                         FileBarChart;
            return (
              <div key={n.id} className="card p-4">
                <div className="flex items-start gap-4">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                    n.tipo === 'alerta_saldo' ? 'bg-accent-red/15 text-accent-red' :
                    n.tipo === 'relatorio_semanal' ? 'bg-accent-green/15 text-accent-green' :
                    'bg-brand/15 text-brand'
                  }`}>
                    <Icon className="w-4 h-4" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="text-sm font-medium">
                        {n.tipo === 'alerta_saldo' ? 'Alerta de saldo' :
                         n.tipo === 'relatorio_semanal' ? 'Relatório semanal' : 'Relatório mensal'}
                      </span>
                      {c && <span className="text-xs text-text-muted">• {c.nome}</span>}
                      <span className="text-xs text-text-muted">→ {g?.nome} ({formatPhone(n.numero_destino)})</span>
                      <span className="ml-auto text-xs text-text-dim">{formatDateTime(n.enviado_em)}</span>
                    </div>

                    <WhatsAppMessage conteudo={n.conteudo} status={n.status === 'enviada' ? 'lida' : (n.status as any)} size="sm" />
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
