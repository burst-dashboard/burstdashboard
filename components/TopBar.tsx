'use client';

import { Search, Bell, ChevronDown } from 'lucide-react';

export function TopBar({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: React.ReactNode }) {
  return (
    <header className="h-16 border-b border-border bg-bg/80 backdrop-blur sticky top-0 z-20 flex items-center justify-between px-6 gap-4">
      <div>
        <h1 className="text-lg font-semibold leading-tight">{title}</h1>
        {subtitle && <p className="text-xs text-text-muted">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-2 bg-bg-input border border-border rounded-lg px-3 py-1.5 text-sm text-text-muted w-72">
          <Search className="w-4 h-4" />
          <input placeholder="Buscar cliente, conta, template…" className="bg-transparent outline-none flex-1 text-text placeholder:text-text-dim" />
        </div>
        {actions}
        <button className="relative p-2 rounded-lg hover:bg-bg-hover">
          <Bell className="w-5 h-5 text-text-muted" />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-accent-red" />
        </button>
        <button className="flex items-center gap-2 pl-2 pr-3 py-1 rounded-lg hover:bg-bg-hover">
          <div className="w-7 h-7 rounded-full bg-brand text-white text-xs font-semibold flex items-center justify-center">R</div>
          <span className="text-sm">Renan</span>
          <ChevronDown className="w-3 h-3 text-text-muted" />
        </button>
      </div>
    </header>
  );
}
