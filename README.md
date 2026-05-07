# BurstDash

Plataforma interna da Burst Mídia para automatizar relatórios e alertas das campanhas Meta Ads dos clientes (dentistas).
Substitui a operação atual com **Metrifiquei** (semanais) + **DashGoo** (mensais) em um sistema único.

> **Esta é a versão estática (mock data) para validar a estrutura antes de implementar o backend.**

## Como rodar

```bash
npm install
npm run dev
```

Abre em http://localhost:3000.

## O que tem

### 1. Dashboard (`/`)
Visão geral: clientes ativos, gestores, alertas disparados, saldo total Pix, últimos envios.

### 2. Cadastros
- **Clientes** (`/clientes`) — lista de dentistas, com gestor responsável, conta Meta vinculada e status ativo/inativo.
- **Gestores** (`/gestores`) — gestores de tráfego, sua carteira de clientes e contas.
- **Templates** (`/templates`) — templates de mensagem com variáveis dinâmicas (`<NOME_CLIENTE>`, `<ALCAN>`, `<MSG>` etc.).

### 3. Conexões
- **WhatsApp Uazapi** (`/conexoes`) — instâncias usadas para envio. Tokens guardados no servidor.
- **Meta Ads** (`/integracoes`) — 3 BMs conectadas. Gestor faz a vinculação manual `cliente ↔ act_id` aqui.

### 4. Relatórios mensais
- Lista (`/relatorios/mensais`)
- Criar (`/relatorios/mensais/novo`) — wizard de 3 passos:
  1. Cliente + período (presets ou custom)
  2. **Seletor com TODAS as métricas do Meta Marketing API** (~150 métricas agrupadas em 17 categorias, com busca)
  3. Preview com valores e opções de envio
- Detalhe (`/relatorios/mensais/[id]`)

### 5. Relatórios semanais (WhatsApp)
- Lista de gestores (`/relatorios/semanais`) — cada um pode preparar sua fila
- **Preparar fila** (`/relatorios/semanais/[gestorId]`) — fluxo principal:
  - Escolhe template + horário + intervalo (1 min default)
  - Vê N prévias (uma por cliente da carteira) com valores reais
  - Pode editar mensagem por mensagem
  - Pode desabilitar mensagens individualmente
  - Botão "Disparar fila" envia tudo via Uazapi com 1 min entre cada
  - Mock do WhatsApp do gestor no canto direito

### 6. Operação
- **Alertas de saldo** (`/alertas`):
  - Cartão: notifica gestor quando der erro de pagamento
  - Pix: gestor configura threshold em R$, sistema avisa quando saldo cair abaixo
- **Histórico** (`/notificacoes`) — todos os envios feitos pelo sistema (relatórios + alertas)

## Stack

- **Next.js 14** (App Router) + TypeScript
- **Tailwind CSS** (dark theme inspirado no Metrifiquei)
- **Lucide icons**
- Tudo client-side com mock data, sem backend ainda

## Estrutura

```
app/
  page.tsx                            # Dashboard
  clientes/
    page.tsx                          # Lista
    [id]/page.tsx                     # Detalhe
  gestores/...
  conexoes/page.tsx
  integracoes/page.tsx
  relatorios/
    mensais/{page,novo,[id]}.tsx
    semanais/{page,[gestorId]}.tsx
  templates/page.tsx
  alertas/page.tsx
  notificacoes/page.tsx
components/
  Sidebar.tsx
  TopBar.tsx
  StatCard.tsx
  WhatsAppMessage.tsx                 # Bubble + Frame estilo WhatsApp
  MetricSelector.tsx                  # Multi-select agrupado por categoria
  Toggle.tsx
  PageContainer.tsx
lib/
  types.ts                            # Schema TypeScript baseado no Excalidraw
  meta-metrics.ts                     # Catálogo COMPLETO Meta Marketing API
  format.ts                           # Helpers de formatação BR
  mock/
    gestores.ts
    clientes.ts                       # ~25 dentistas reais
    contas-anuncio.ts                 # 17 contas (cartão e Pix, várias com erro)
    uazapi.ts                         # 2 instâncias WhatsApp
    templates.ts                      # 4 templates reais
    metricas-semanais.ts
    relatorios.ts
    alertas.ts                        # + histórico de notificações
    insights.ts                       # Mock dos valores Meta API
```

## Schema (do Excalidraw)

Tipos em [lib/types.ts](lib/types.ts) seguem 1:1 o que está no quadro:

- `Gestor` — id, nome, número, cliente_ids[], uazapi_id, template_ids[], conta_anuncio_ids[]
- `Cliente` — id, nome, monday_id, id_doutor, id_gestor, conta_anuncio_id, uazapi_id
- `UazapiInstance` — id, nome, numero, token, cliente_ids[], gestor_ids[]
- `ContaAnuncio` — id, meta_account_id, cliente_id, gestor_ids[], tipo_pagamento, saldo, saldo_minimo_alerta
- `Template` — id, nome, id_gestor, conteudo, variaveis_usadas[]
- `MetricaSemanal` — id, id_cliente, id_gestor, id_template, id_uazapi, id_meta, metricas_selecionadas[], horario_envio, dia_semana
- `RelatorioMensal` — id, nome, cliente_id, gestor_id, conta_anuncio_id, periodo, metricas_selecionadas[], status
- `AlertaSaldo` — id, conta_anuncio_id, gestor_id, tipo (cartao_erro | pix_threshold), valor_threshold
- `Notificacao` — id, tipo, gestor_id, uazapi_id, conteudo, status, agendado_para
- `FilaEnvio` — gestor_id, notificacao_ids[], inicio_agendado, intervalo_segundos

## Catálogo de métricas Meta

[lib/meta-metrics.ts](lib/meta-metrics.ts) tem **150+ métricas** agrupadas em 17 categorias:

Identificação · Objetivo & Configuração · Custos · Alcance & Impressões · Cliques & CTR ·
Engajamento · Vídeo · Mensagens · Conversões & Ações · Leads · E-commerce · App ·
Ações onsite/únicas · Qualidade & Rankings · Recall de Marca · Instant Experience ·
Breakdowns demográficos/placement.

Cada métrica tem: `key` (campo da Meta API), `label` (PT-BR), `description`, `category`, `format`.

## Próximos passos para sair do mock

1. Backend (Supabase / Postgres + API routes do Next.js)
2. Worker pra enfileirar envios no Uazapi com cron (1 min entre mensagens)
3. Job que checa saldo das contas Meta a cada X min e dispara alertas
4. Auth (login dos gestores)
5. Webhook do Meta pra erros de pagamento em tempo real
