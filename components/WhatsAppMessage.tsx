'use client';

import { Check, CheckCheck, Clock } from 'lucide-react';
import clsx from 'clsx';

export function WhatsAppMessage({
  conteudo,
  horario,
  status = 'enviada',
  size = 'md',
}: {
  conteudo: string;
  horario?: string;
  status?: 'pendente' | 'enviada' | 'lida' | 'agendada' | 'falhou';
  size?: 'sm' | 'md';
}) {
  return (
    <div
      className={clsx(
        'relative bg-[#005c4b] text-white rounded-lg shadow-md',
        size === 'sm' ? 'px-3 py-2 text-xs max-w-md' : 'px-4 py-3 text-sm max-w-xl',
      )}
    >
      <div className="whitespace-pre-wrap leading-relaxed">{conteudo}</div>
      <div className="flex items-center justify-end gap-1 mt-1.5 text-[10px] text-white/70">
        {horario && <span>{horario}</span>}
        {status === 'pendente' && <Clock className="w-3 h-3" />}
        {status === 'agendada' && <Clock className="w-3 h-3" />}
        {status === 'enviada' && <Check className="w-3 h-3" />}
        {status === 'lida' && <CheckCheck className="w-3 h-3 text-sky-300" />}
      </div>
    </div>
  );
}

export function WhatsAppFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl overflow-hidden border border-border max-w-md mx-auto">
      <div className="bg-[#202c33] px-4 py-3 flex items-center gap-3 border-b border-black/30">
        <div className="w-9 h-9 rounded-full bg-emerald-700 flex items-center justify-center text-white text-xs font-semibold">BM</div>
        <div className="flex-1">
          <div className="text-sm font-medium text-white">Burst Mídia</div>
          <div className="text-[11px] text-white/60">online</div>
        </div>
      </div>
      <div
        className="p-4 space-y-2 min-h-[400px]"
        style={{
          backgroundColor: '#0b141a',
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '12px 12px',
        }}
      >
        {children}
      </div>
    </div>
  );
}
