# Sedep Coworking

Site institucional do Espaço Sedep Coworking, em Campo Grande/MS: coworking, escritório virtual, endereço fiscal, sala de reunião e sala de videoconferência.

## Tecnologias

- React 19 + TanStack Start (SSR e rotas por arquivo)
- Tailwind CSS 4 + componentes Radix
- Vite 8, Vitest

## Rodando localmente

Requer Node.js 22 ou superior.

```sh
npm install
npm run dev
```

O site abre em http://localhost:8080.

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção (saída em `.output/`) |
| `npm run preview` | Testa o build localmente |
| `npm test` | Roda os testes |
| `npm run lint` | Verifica o código |

## Deploy

O build usa o Nitro, que detecta a plataforma automaticamente (Vercel, Netlify, Cloudflare). Em um servidor Node, rode `npm run build` e depois `node .output/server/index.mjs`.

## Organização

- `src/lib/site-data.ts`: textos, preços, contatos e dados da empresa. Para editar conteúdo, mexa só aqui.
- `src/lib/whatsapp.ts`: links e mensagens de WhatsApp e eventos de análise.
- `src/components/site/`: seções e componentes visuais do site.
- `src/routes/`: páginas (cada arquivo é uma rota).
