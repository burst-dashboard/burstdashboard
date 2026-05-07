'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Users, UserCog, Wifi, Plug, FileBarChart, MessageSquare,
  FileText, Bell, History, Zap,
} from 'lucide-react';
import clsx from 'clsx';

const NAV: { section: string; items: { href: string; label: string; icon: any; badge?: string }[] }[] = [
  {
    section: 'Visão geral',
    items: [
      { href: '/', label: 'Dashboard', icon: LayoutDashboard },
    ],
  },
  {
    section: 'Cadastros',
    items: [
      { href: '/clientes', label: 'Clientes', icon: Users },
      { href: '/gestores', label: 'Gestores', icon: UserCog },
      { href: '/templates', label: 'Templates', icon: FileText },
    ],
  },
  {
    section: 'Conexões',
    items: [
      { href: '/conexoes', label: 'WhatsApp (Uazapi)', icon: Wifi },
      { href: '/integracoes', label: 'Meta Ads', icon: Plug },
    ],
  },
  {
    section: 'Relatórios',
    items: [
      { href: '/relatorios/mensais', label: 'Mensais', icon: FileBarChart },
      { href: '/relatorios/semanais', label: 'Semanais (WhatsApp)', icon: MessageSquare },
    ],
  },
  {
    section: 'Operação',
    items: [
      { href: '/alertas', label: 'Alertas de saldo', icon: Bell, badge: 'Novo' },
      { href: '/notificacoes', label: 'Histórico', icon: History },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="w-64 shrink-0 bg-bg-card border-r border-border flex flex-col h-screen sticky top-0">
      <div className="px-5 py-5 border-b border-border flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand to-purple-500 flex items-center justify-center">
          <Zap className="w-4 h-4 text-white" />
        </div>
        <div>
          <div className="text-base font-semibold leading-tight">BurstDash</div>
          <div className="text-[10px] text-text-dim uppercase tracking-wider">Burst Mídia</div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-2">
        {NAV.map((s) => (
          <div key={s.section} className="mb-5">
            <div className="px-3 pb-1.5 text-[10px] font-semibold uppercase tracking-widest text-text-dim">
              {s.section}
            </div>
            <ul className="space-y-0.5">
              {s.items.map((it) => {
                const isActive = pathname === it.href || (it.href !== '/' && pathname.startsWith(it.href));
                const Icon = it.icon;
                return (
                  <li key={it.href}>
                    <Link
                      href={it.href}
                      className={clsx(
                        'flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors',
                        isActive
                          ? 'bg-brand/15 text-brand border-l-2 border-brand pl-[10px]'
                          : 'text-text-muted hover:text-text hover:bg-bg-hover',
                      )}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="flex-1">{it.label}</span>
                      {it.badge && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-brand/20 text-brand font-medium">
                          {it.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="p-3 border-t border-border">
        <div className="card p-3">
          <div className="text-xs text-text-muted mb-1">Plano atual</div>
          <div className="text-sm font-medium mb-2">Burst Mídia • Pro</div>
          <div className="space-y-2 text-xs">
            <div>
              <div className="flex justify-between text-text-dim">
                <span>Envios WhatsApp</span>
                <span>6.577 / 10.000</span>
              </div>
              <div className="mt-1 h-1.5 bg-bg-hover rounded-full overflow-hidden">
                <div className="h-full bg-brand rounded-full" style={{ width: '66%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
