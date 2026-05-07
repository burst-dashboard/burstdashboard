import Link from 'next/link';
import { TopBar } from '@/components/TopBar';
import { PageContainer } from '@/components/PageContainer';
import { templates } from '@/lib/mock/templates';
import { gestorById } from '@/lib/mock/gestores';
import { formatDate } from '@/lib/format';
import { Plus, Pencil, Copy, Trash2 } from 'lucide-react';

export default function TemplatesPage() {
  return (
    <>
      <TopBar
        title="Templates"
        subtitle="Mensagens reutilizáveis com variáveis dinâmicas"
        actions={<button className="btn-primary"><Plus className="w-4 h-4" /> Novo template</button>}
      />
      <PageContainer>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {templates.map((t) => {
            const g = gestorById(t.id_gestor);
            return (
              <div key={t.id} className="card p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="text-base font-semibold">{t.nome}</div>
                    <div className="text-xs text-text-muted">por {g?.nome} • {t.cliente_ids.length} clientes vinculados</div>
                  </div>
                  <div className="flex gap-1">
                    <button className="btn-ghost p-1.5"><Pencil className="w-4 h-4" /></button>
                    <button className="btn-ghost p-1.5"><Copy className="w-4 h-4" /></button>
                    <button className="btn-ghost p-1.5 hover:text-accent-red"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </div>

                <div className="bg-bg-input border border-border rounded-lg p-3 text-sm font-mono whitespace-pre-wrap mb-3 max-h-64 overflow-y-auto">
                  {t.conteudo}
                </div>

                <div>
                  <div className="text-xs text-text-muted mb-2">Variáveis usadas ({t.variaveis_usadas.length}):</div>
                  <div className="flex flex-wrap gap-1">
                    {t.variaveis_usadas.map((v) => (
                      <span key={v} className="badge-blue font-mono text-[10px]">{v}</span>
                    ))}
                  </div>
                </div>

                <div className="text-xs text-text-dim mt-3 pt-3 border-t border-border flex items-center justify-between">
                  <span>Criado em {formatDate(t.data_criacao)}</span>
                  <span>{t.ultimo_uso ? `Último uso: ${formatDate(t.ultimo_uso)}` : 'Nunca usado'}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Catálogo de variáveis */}
        <div className="card p-5 mt-5">
          <h3 className="text-sm font-semibold mb-3">Variáveis disponíveis</h3>
          <p className="text-xs text-text-muted mb-3">Use no template — serão substituídas no momento do envio com dados reais do Meta API.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 text-xs">
            {[
              ['<NOME_CLIENTE>', 'Nome do cliente (Dr. Juan…)'],
              ['<DATA>', 'Período do relatório (24/04 → 30/04)'],
              ['<SPEND>', 'Valor investido (R$)'],
              ['<ALCAN>', 'Alcance (reach)'],
              ['<IMPR>', 'Impressões'],
              ['<CPM>', 'Custo por mensagem iniciada'],
              ['<CPM_META>', 'CPM do Meta (custo por 1k impressões)'],
              ['<CTR>', 'CTR'],
              ['<MSG>', 'Mensagens iniciadas'],
              ['<VISITAS>', 'Visitas ao perfil'],
              ['<VIEW_50>', 'Visualizações 50% do vídeo'],
              ['<VIEW_75>', 'Visualizações 75% do vídeo'],
              ['<THRUPLAY>', 'ThruPlay (15s ou completo)'],
              ['<CLICKS>', 'Cliques no link'],
              ['<LEADS>', 'Leads gerados'],
              ['<CPL>', 'Custo por lead'],
              ['<CONTA>', 'Nome da conta de anúncio'],
              ['<SALDO>', 'Saldo da conta (Pix)'],
              ['<THRESHOLD>', 'Threshold do alerta'],
            ].map(([k, d]) => (
              <div key={k} className="flex items-start gap-2 p-2 border border-border rounded">
                <code className="font-mono text-brand bg-brand/10 px-1.5 py-0.5 rounded text-[11px] shrink-0">{k}</code>
                <span className="text-text-muted">{d}</span>
              </div>
            ))}
          </div>
        </div>
      </PageContainer>
    </>
  );
}
