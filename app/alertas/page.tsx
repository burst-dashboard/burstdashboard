import { TopBar } from '@/components/TopBar';
import { PageContainer } from '@/components/PageContainer';
import { Toggle } from '@/components/Toggle';
import { alertasSaldo } from '@/lib/mock/alertas';
import { contaById } from '@/lib/mock/contas-anuncio';
import { gestorById } from '@/lib/mock/gestores';
import { clienteById } from '@/lib/mock/clientes';
import { formatBRL, formatDateTime } from '@/lib/format';
import { Plus, AlertTriangle, CreditCard, Wallet } from 'lucide-react';

export default function AlertasPage() {
  const cartao = alertasSaldo.filter((a) => a.tipo === 'cartao_erro');
  const pix = alertasSaldo.filter((a) => a.tipo === 'pix_threshold');
  const disparados = alertasSaldo.filter((a) => a.status === 'disparado').length;

  return (
    <>
      <TopBar
        title="Alertas de saldo"
        subtitle={`${alertasSaldo.length} configurados • ${disparados} disparados agora`}
        actions={<button className="btn-primary"><Plus className="w-4 h-4" /> Novo alerta</button>}
      />
      <PageContainer>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-5">
          <div className="card p-5">
            <div className="flex items-center gap-3 mb-2">
              <CreditCard className="w-5 h-5 text-accent-red" />
              <h3 className="text-sm font-semibold">Cartão de crédito</h3>
            </div>
            <p className="text-xs text-text-muted leading-relaxed">
              Notifica o gestor automaticamente quando der erro de pagamento (cartão recusado, expirado, bloqueado).
              Sem configuração de valor — só ativar/desativar por conta.
            </p>
          </div>
          <div className="card p-5">
            <div className="flex items-center gap-3 mb-2">
              <Wallet className="w-5 h-5 text-accent-green" />
              <h3 className="text-sm font-semibold">Pix (com saldo)</h3>
            </div>
            <p className="text-xs text-text-muted leading-relaxed">
              O gestor configura o <strong>threshold</strong> (ex: R$ 100). Quando o saldo da conta cair abaixo, o sistema
              dispara um WhatsApp pedindo recarga.
            </p>
          </div>
        </div>

        {/* Cartão */}
        <div className="card overflow-hidden mb-5">
          <div className="px-5 py-3 border-b border-border flex items-center justify-between">
            <h2 className="text-sm font-semibold">Erros de cartão ({cartao.length})</h2>
            <span className="text-xs text-text-muted">{cartao.filter((a) => a.status === 'disparado').length} disparados agora</span>
          </div>
          <table className="w-full text-sm">
            <thead className="bg-bg-hover/40 border-b border-border text-text-muted text-xs uppercase tracking-wide">
              <tr className="text-left">
                <th className="px-4 py-2.5 font-medium">Ativo</th>
                <th className="px-4 py-2.5 font-medium">Conta</th>
                <th className="px-4 py-2.5 font-medium">Cliente</th>
                <th className="px-4 py-2.5 font-medium">Gestor</th>
                <th className="px-4 py-2.5 font-medium">Status</th>
                <th className="px-4 py-2.5 font-medium">Última notificação</th>
              </tr>
            </thead>
            <tbody>
              {cartao.map((a) => {
                const ca = contaById(a.conta_anuncio_id);
                const cl = clienteById(a.cliente_id);
                const g = gestorById(a.gestor_id);
                return (
                  <tr key={a.id} className="border-t border-border">
                    <td className="px-4 py-2.5"><Toggle defaultChecked={a.ativo} /></td>
                    <td className="px-4 py-2.5">
                      <div className="text-sm">{ca?.nome}</div>
                      <div className="text-xs text-text-dim font-mono">{ca?.meta_account_id}</div>
                    </td>
                    <td className="px-4 py-2.5 text-text-muted">{cl?.nome}</td>
                    <td className="px-4 py-2.5"><span className="badge-blue">{g?.nome}</span></td>
                    <td className="px-4 py-2.5">
                      {a.status === 'disparado' ? (
                        <span className="badge-red"><AlertTriangle className="w-3 h-3" /> Disparado</span>
                      ) : (
                        <span className="badge-green">OK</span>
                      )}
                    </td>
                    <td className="px-4 py-2.5 text-xs text-text-muted">{formatDateTime(a.ultima_notificacao)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pix */}
        <div className="card overflow-hidden">
          <div className="px-5 py-3 border-b border-border flex items-center justify-between">
            <h2 className="text-sm font-semibold">Threshold Pix ({pix.length})</h2>
            <span className="text-xs text-text-muted">{pix.filter((a) => a.status === 'disparado').length} disparados agora</span>
          </div>
          <table className="w-full text-sm">
            <thead className="bg-bg-hover/40 border-b border-border text-text-muted text-xs uppercase tracking-wide">
              <tr className="text-left">
                <th className="px-4 py-2.5 font-medium">Ativo</th>
                <th className="px-4 py-2.5 font-medium">Conta</th>
                <th className="px-4 py-2.5 font-medium">Cliente</th>
                <th className="px-4 py-2.5 font-medium">Saldo atual</th>
                <th className="px-4 py-2.5 font-medium">Threshold</th>
                <th className="px-4 py-2.5 font-medium">Status</th>
                <th className="px-4 py-2.5 font-medium">Gestor</th>
              </tr>
            </thead>
            <tbody>
              {pix.map((a) => {
                const ca = contaById(a.conta_anuncio_id);
                const cl = clienteById(a.cliente_id);
                const g = gestorById(a.gestor_id);
                const abaixo = ca && a.valor_threshold && ca.saldo < a.valor_threshold;
                return (
                  <tr key={a.id} className="border-t border-border">
                    <td className="px-4 py-2.5"><Toggle defaultChecked={a.ativo} /></td>
                    <td className="px-4 py-2.5">
                      <div className="text-sm">{ca?.nome}</div>
                      <div className="text-xs text-text-dim font-mono">{ca?.meta_account_id}</div>
                    </td>
                    <td className="px-4 py-2.5 text-text-muted">{cl?.nome}</td>
                    <td className={`px-4 py-2.5 font-medium ${abaixo ? 'text-accent-red' : ''}`}>
                      {ca ? formatBRL(ca.saldo) : '—'}
                    </td>
                    <td className="px-4 py-2.5">
                      <input type="number" defaultValue={a.valor_threshold ?? 0} className="input w-24 py-1 text-sm" />
                    </td>
                    <td className="px-4 py-2.5">
                      {abaixo ? (
                        <span className="badge-red"><AlertTriangle className="w-3 h-3" /> Abaixo</span>
                      ) : (
                        <span className="badge-green">OK</span>
                      )}
                    </td>
                    <td className="px-4 py-2.5"><span className="badge-blue">{g?.nome}</span></td>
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
