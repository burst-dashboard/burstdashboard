'use client';

import { useMemo, useState } from 'react';
import { CATEGORIES, METRICS, METRICS_BY_CATEGORY } from '@/lib/meta-metrics';
import type { MetricCategory, MetricDefinition } from '@/lib/types';
import { Search, X, Check } from 'lucide-react';
import clsx from 'clsx';

export function MetricSelector({
  selected,
  onChange,
}: {
  selected: string[];
  onChange: (next: string[]) => void;
}) {
  const [query, setQuery] = useState('');
  const [activeCat, setActiveCat] = useState<string>('all');

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    let list: MetricDefinition[] = activeCat === 'all'
      ? METRICS
      : METRICS_BY_CATEGORY[activeCat as MetricCategory] || [];
    if (q) {
      list = list.filter(
        (m) => m.label.toLowerCase().includes(q) || m.key.toLowerCase().includes(q) || m.description.toLowerCase().includes(q),
      );
    }
    return list;
  }, [query, activeCat]);

  const set = new Set(selected);

  function toggle(key: string) {
    const n = new Set(set);
    if (n.has(key)) n.delete(key);
    else n.add(key);
    onChange(Array.from(n));
  }

  function selectAllVisible() {
    const n = new Set(set);
    filtered.forEach((m) => n.add(m.key));
    onChange(Array.from(n));
  }

  function clearAll() {
    onChange([]);
  }

  return (
    <div className="card overflow-hidden flex flex-col h-[600px]">
      {/* Header */}
      <div className="p-4 border-b border-border space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-semibold">Métricas do Meta Marketing API</div>
            <div className="text-xs text-text-muted">{METRICS.length} disponíveis no catálogo</div>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-text-muted">{selected.length} selecionadas</span>
            {selected.length > 0 && (
              <button onClick={clearAll} className="text-accent-red hover:underline">limpar</button>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2 bg-bg-input border border-border rounded-lg px-3 py-1.5">
          <Search className="w-4 h-4 text-text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por nome, chave ou descrição..."
            className="bg-transparent outline-none flex-1 text-sm"
          />
          {query && (
            <button onClick={() => setQuery('')} className="text-text-muted hover:text-text">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 flex overflow-hidden">
        {/* Categorias */}
        <div className="w-56 border-r border-border overflow-y-auto p-2 shrink-0">
          <button
            onClick={() => setActiveCat('all')}
            className={clsx(
              'w-full text-left px-3 py-2 rounded text-sm mb-0.5',
              activeCat === 'all' ? 'bg-brand/15 text-brand' : 'hover:bg-bg-hover text-text-muted',
            )}
          >
            Todas <span className="text-xs">({METRICS.length})</span>
          </button>
          {CATEGORIES.map((c) => {
            const count = METRICS_BY_CATEGORY[c.key]?.length || 0;
            const selectedInCat = METRICS_BY_CATEGORY[c.key]?.filter((m) => set.has(m.key)).length || 0;
            return (
              <button
                key={c.key}
                onClick={() => setActiveCat(c.key)}
                className={clsx(
                  'w-full text-left px-3 py-2 rounded text-sm mb-0.5 flex items-center justify-between',
                  activeCat === c.key ? 'bg-brand/15 text-brand' : 'hover:bg-bg-hover text-text-muted',
                )}
              >
                <span className="truncate">{c.label}</span>
                <span className="text-xs shrink-0 ml-2">
                  {selectedInCat > 0 && <span className="text-brand mr-1">{selectedInCat}/</span>}
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Lista de métricas */}
        <div className="flex-1 overflow-y-auto">
          <div className="sticky top-0 bg-bg-card/95 backdrop-blur border-b border-border px-4 py-2 flex items-center justify-between text-xs">
            <span className="text-text-muted">{filtered.length} métricas</span>
            <button onClick={selectAllVisible} className="text-brand hover:underline">
              Selecionar todas visíveis
            </button>
          </div>
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-sm text-text-muted">Nenhuma métrica encontrada para "{query}"</div>
          ) : (
            <ul>
              {filtered.map((m) => {
                const isSelected = set.has(m.key);
                return (
                  <li key={m.key}>
                    <button
                      onClick={() => toggle(m.key)}
                      className={clsx(
                        'w-full text-left px-4 py-2.5 border-b border-border hover:bg-bg-hover transition-colors flex items-start gap-3',
                        isSelected && 'bg-brand/5',
                      )}
                    >
                      <div
                        className={clsx(
                          'w-4 h-4 rounded border-2 mt-0.5 shrink-0 flex items-center justify-center',
                          isSelected ? 'bg-brand border-brand' : 'border-border',
                        )}
                      >
                        {isSelected && <Check className="w-3 h-3 text-white" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">{m.label}</span>
                          {m.legacy && <span className="badge-amber text-[9px]">legacy</span>}
                          <span className="text-[10px] uppercase text-text-dim tracking-wide ml-auto">{m.format}</span>
                        </div>
                        <div className="text-xs text-text-muted mt-0.5 truncate">
                          <span className="font-mono text-text-dim">{m.key}</span> — {m.description}
                        </div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
