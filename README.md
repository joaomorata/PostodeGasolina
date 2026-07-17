# ⛽ Radar Combustível

> Compare preços de combustíveis em tempo real, próximos de você.

Um produto SaaS completo para encontrar rapidamente o posto mais barato da sua região, colaborar enviando novos preços e acompanhar a evolução histórica dos valores.

---

## 📸 Funcionalidades

| Feature | Status |
|---|---|
| Mapa interativo com marcadores de preço | ✅ |
| Busca por nome, endereço, bairro, CEP | ✅ |
| Filtros: combustível, distância, bandeira, avaliação, serviços | ✅ |
| Dark mode / Light mode (salvo em localStorage) | ✅ |
| Página de detalhes do posto com fotos e serviços | ✅ |
| Gráfico de histórico de preços (7d, 30d, 90d, 1a) | ✅ |
| Envio de preços com validação Zod + React Hook Form | ✅ |
| Confirmação de preços com índice de confiança | ✅ |
| Regra dos 70% (etanol vs gasolina) | ✅ |
| Comparador de até 3 postos lado a lado | ✅ |
| Sistema de favoritos (persistido) | ✅ |
| Perfil com XP, níveis e conquistas (gamificação) | ✅ |
| Dashboard de estatísticas com gráficos Recharts | ✅ |
| Skeleton loading, empty states, error states | ✅ |
| Responsivo: desktop, tablet, mobile (bottom sheet) | ✅ |
| 128 postos fictícios distribuídos por 15 cidades brasileiras | ✅ |
| Acessibilidade: ARIA labels, navegação por teclado, foco visível | ✅ |
| Code splitting com lazy routes | ✅ |

---

## 🛠️ Tech Stack

React 19 · Vite 8 · TypeScript 6 · Tailwind CSS 4 · React Router 7 · TanStack Query 5 · React Hook Form 7 · Zod 4 · Axios · Zustand 5 · Leaflet + React Leaflet · Framer Motion · Recharts · Lucide React · oxlint · Prettier

---

## 🚀 Como rodar

```bash
npm install
cp .env.example .env
npm run dev
```

Build de produção:

```bash
npm run build
npm run preview
```

---

## 🗂️ Arquitetura

```
src/
├── app/           App.tsx — providers e raiz
├── components/    ui/, common/, layout/, map/, station/, price/
├── constants/     FUELS, BRANDS, CITIES, XP_LEVELS
├── hooks/         useStations, useFilteredStations, usePriceMutations, useStats
├── layouts/       RootLayout, PageShell
├── lib/           apiClient, mockData (128 postos)
├── pages/         Home, StationDetail, SubmitPrice, Comparator, Favorites, Profile, Stats, Settings
├── routes/        router.tsx (lazy routes + code splitting)
├── services/      stationService, priceService, statsService
├── store/         themeStore, favoritesStore, filtersStore, mapStore (Zustand)
├── styles/        globals.css (Tailwind v4 + CSS custom properties)
├── types/         index.ts (todos os tipos de domínio)
└── utils/         format, geo, random
```

---

## 🗺️ Roadmap para produção

- Backend NestJS + PostgreSQL + PostGIS
- Autenticação (Google OAuth / magic link)
- Mapa de calor de preços por região
- Push notifications para alertas de preço
- Integração com dados ANP
- PWA com suporte offline
- Painel admin para moderação

---

MIT
