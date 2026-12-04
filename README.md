# Epoch · landing

Next.js (App Router) + TypeScript, exportado como site estático (`output: "export"`).
Fonte da verdade visual: `reference/epoch-landing-prototipo.html`.

## Rodar
```
npm install
npm run dev        # http://localhost:3000
npm run build      # gera out/
```

## Deploy na Vercel
Importe o repositório na Vercel. O framework Next.js é detectado sozinho, sem `vercel.json`.
Variáveis de ambiente (Project Settings → Environment Variables):

| Variável | Para quê |
|---|---|
| `NEXT_PUBLIC_CONTACT_ENDPOINT` | URL que recebe o POST JSON `{nome, empresa, email, contexto}` do formulário (multipart, como o guia AJAX do Formspree). Opcional: o padrão é o Formspree `https://formspree.io/f/xgakggew` (em `lib/site.ts`). |
| `NEXT_PUBLIC_SITE_URL` | URL pública, para o Open Graph. Opcional na Vercel (usa o domínio de produção). |
| `NEXT_PUBLIC_CF_BEACON_TOKEN` | Token do Cloudflare Web Analytics (só o valor de `token` do snippet JS). Vazio = sem analytics. Mede visitas, origem e Web Vitals; não tem eventos personalizados. |

## Pendências de marca
- Símbolo EP oficial: `components/EpSymbol.tsx` (e `app/icon.svg`, `app/opengraph-image.tsx`).
- Azul oficial: só `--azul`, `--azul2`, `--sinal` em `app/globals.css`.
- E-mail, LinkedIn, Privacidade, Termos: `lib/site.ts`.

## Verificação
```
npm run build
npx playwright install chromium
npm run test:visual          # protótipo × build, por seção, 4 resoluções (diffs em compare-shots/)
npm run test:e2e             # teclado, drawer, menu, abas, carrossel, movimento reduzido
```
