import { BRANDS, CITIES, FUELS, STATION_SERVICES } from '@/constants'
import { REAL_ARACAJU_STATIONS } from '@/lib/realStationsAracaju'
import type {
  AppUser,
  Bandeira,
  FuelType,
  PriceHistoryPoint,
  PriceReport,
  Station,
  StationReview,
  StationService,
} from '@/types'
import { createRng, offsetCoordinate, pick, pickMany, randFloat, randInt } from '@/utils/random'

const SEED = 20260714
const rng = createRng(SEED)

const STREET_NAMES = [
  'Av. Paulista',
  'Rua das Flores',
  'Av. Brasil',
  'Rua XV de Novembro',
  'Av. Atlântica',
  'Rua Sete de Setembro',
  'Av. Independência',
  'Rua do Comércio',
  'Av. Getúlio Vargas',
  'Rua Marechal Deodoro',
  'Av. Beira Mar',
  'Rua Barão do Rio Branco',
  'Av. Presidente Vargas',
  'Rua São João',
  'Av. das Nações',
  'Rua Coronel Fabriciano',
  'Av. Rio Branco',
  'Rua Dom Pedro II',
  'Av. Contorno',
  'Rua Duque de Caxias',
]

const NEIGHBORHOODS = [
  'Centro',
  'Jardins',
  'Boa Viagem',
  'Savassi',
  'Batel',
  'Moinhos de Vento',
  'Barra',
  'Aldeota',
  'Boa Vista',
  'Asa Sul',
  'Jardim América',
  'Vila Mariana',
  'Copacabana',
  'Pituba',
  'Meireles',
  'Setor Bueno',
  'Trindade',
  'Ponta Verde',
  'Cabral',
  'Renascença',
]

const FIRST_NAMES = [
  'João',
  'Maria',
  'Pedro',
  'Ana',
  'Lucas',
  'Julia',
  'Carlos',
  'Fernanda',
  'Rafael',
  'Beatriz',
  'Bruno',
  'Camila',
  'Diego',
  'Larissa',
  'Gustavo',
  'Patrícia',
  'Marcelo',
  'Vanessa',
  'Thiago',
  'Renata',
]

const LAST_NAMES = [
  'Silva',
  'Santos',
  'Oliveira',
  'Souza',
  'Costa',
  'Pereira',
  'Almeida',
  'Ferreira',
  'Rodrigues',
  'Gomes',
]

const REVIEW_COMMENTS = [
  'Preço justo e atendimento rápido. Voltarei sempre.',
  'Loja de conveniência bem completa, ótimo para parar no caminho.',
  'Filas grandes no horário de pico, mas o combustível é de qualidade.',
  'Banheiro limpo e frentistas muito educados.',
  'Melhor preço da região nessa semana, confirmo o valor.',
  'Estrutura antiga, mas o preço compensa.',
  'Achei um pouco caro comparado a outros postos próximos.',
  'Atendimento nota 10, sempre calibram o pneu de graça.',
  'Posto bem iluminado e seguro à noite.',
  'App bateu certinho com o preço na bomba.',
]

function generateStreetAddress(): string {
  return `${pick(rng, STREET_NAMES)}, ${randInt(rng, 10, 4500)}`
}

function generatePersonName(): string {
  return `${pick(rng, FIRST_NAMES)} ${pick(rng, LAST_NAMES)}`
}

function generateBasePrice(fuel: FuelType): number {
  switch (fuel) {
    case 'gasolina_comum':
      return randFloat(rng, 5.79, 6.59)
    case 'gasolina_aditivada':
      return randFloat(rng, 5.99, 6.79)
    case 'etanol':
      return randFloat(rng, 3.79, 4.59)
    case 'diesel_s10':
      return randFloat(rng, 5.99, 6.69)
    case 'diesel_comum':
      return randFloat(rng, 5.89, 6.49)
    case 'gnv':
      return randFloat(rng, 4.29, 4.89)
  }
}

function generatePriceHistory(basePrice: number): PriceHistoryPoint[] {
  const points: PriceHistoryPoint[] = []
  let current = basePrice - randFloat(rng, -0.3, 0.4)
  for (let i = 365; i >= 0; i -= 3) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    current = Math.max(3, current + randFloat(rng, -0.06, 0.06))
    points.push({ date: date.toISOString(), price: Number(current.toFixed(2)) })
  }
  // garante que o último ponto bate com o preço atual
  const last = points[points.length - 1]
  if (last) last.price = basePrice
  return points
}

function generatePriceReport(fuel: FuelType): PriceReport {
  const price = generateBasePrice(fuel)
  const confirmations = randInt(rng, 0, 340)
  const hoursAgo = randInt(rng, 1, 96)
  const reportedAt = new Date(Date.now() - hoursAgo * 3600_000).toISOString()
  return {
    id: `price-${Math.floor(rng() * 1e9)}`,
    fuel,
    price,
    reportedAt,
    submittedByUserId: `user-${randInt(rng, 1, 500)}`,
    submittedByUserName: generatePersonName(),
    confirmations,
    confidence: Math.min(99, 40 + Math.floor(confirmations / 4)),
    verified: confirmations >= 15,
  }
}

function generateReview(): StationReview {
  const seedId = Math.floor(rng() * 1e9)
  return {
    id: `review-${seedId}`,
    userId: `user-${randInt(rng, 1, 500)}`,
    userName: generatePersonName(),
    userAvatar: `https://i.pravatar.cc/150?u=review-${seedId}`,
    ratingPrice: randInt(rng, 3, 5),
    ratingService: randInt(rng, 3, 5),
    ratingCleanliness: randInt(rng, 2, 5),
    ratingSpeed: randInt(rng, 3, 5),
    ratingStore: randInt(rng, 2, 5),
    comment: pick(rng, REVIEW_COMMENTS),
    photos: rng() > 0.7 ? [`https://picsum.photos/seed/review-${seedId}/400/300`] : [],
    createdAt: new Date(Date.now() - randInt(rng, 1, 120) * 86_400_000).toISOString(),
  }
}

function generateServices(): StationService[] {
  const count = randInt(rng, 2, STATION_SERVICES.length)
  return pickMany(rng, STATION_SERVICES, count)
}

function generateStationName(brand: Bandeira, neighborhood: string): string {
  const suffix = pick(rng, ['Posto', 'Auto Posto', 'Posto de Combustíveis'])
  return `${suffix} ${brand} ${neighborhood}`
}

const NON_ARACAJU_CITIES = CITIES.filter((c) => c.city !== 'Aracaju')

function buildStation(index: number, forcedCity?: (typeof CITIES)[number]): Station {
  const cityInfo = forcedCity ?? pick(rng, NON_ARACAJU_CITIES)
  const brand = pick(rng, BRANDS)
  const neighborhood = pick(rng, NEIGHBORHOODS)
  const lat = offsetCoordinate(rng, cityInfo.lat, 5)
  const lng = offsetCoordinate(rng, cityInfo.lng, 5)

  const prices: Partial<Record<FuelType, PriceReport>> = {}
  const priceHistory: Partial<Record<FuelType, PriceHistoryPoint[]>> = {}
  const fuelsOffered = pickMany(rng, FUELS, randInt(rng, 4, FUELS.length))
  for (const fuelMeta of fuelsOffered) {
    const report = generatePriceReport(fuelMeta.id)
    prices[fuelMeta.id] = report
    priceHistory[fuelMeta.id] = generatePriceHistory(report.price)
  }

  const reviews = Array.from({ length: randInt(rng, 3, 14) }, () => generateReview())
  const avgRating =
    reviews.reduce(
      (sum, r) =>
        sum + (r.ratingPrice + r.ratingService + r.ratingCleanliness + r.ratingSpeed + r.ratingStore) / 5,
      0,
    ) / Math.max(reviews.length, 1)

  const stationId = `station-${index}`

  return {
    id: stationId,
    name: generateStationName(brand, neighborhood),
    brand,
    address: generateStreetAddress(),
    neighborhood,
    city: cityInfo.city,
    state: cityInfo.state,
    cep: `${randInt(rng, 10000, 99999)}-${randInt(rng, 100, 999)}`,
    lat,
    lng,
    phone: `(${randInt(rng, 11, 99)}) 9${randInt(rng, 1000, 9999)}-${randInt(rng, 1000, 9999)}`,
    openingHours: rng() > 0.4 ? '24 horas' : '06:00 - 22:00',
    isOpenNow: rng() > 0.15,
    photos: Array.from(
      { length: randInt(rng, 2, 4) },
      (_, i) => `https://picsum.photos/seed/${stationId}-${i}/640/420`,
    ),
    rating: Number(avgRating.toFixed(1)),
    reviewsCount: reviews.length,
    services: generateServices(),
    prices: prices as Record<FuelType, PriceReport | undefined>,
    priceHistory: priceHistory as Record<FuelType, PriceHistoryPoint[]>,
    reviews,
    lastUpdated: new Date(Date.now() - randInt(rng, 5, 240) * 60_000).toISOString(),
  }
}

const RANDOM_STATIONS_COUNT = 128

const randomStations = Array.from({ length: RANDOM_STATIONS_COUNT }, (_, i) => buildStation(i))

/**
 * Os postos reais de Aracaju (nome/endereço/coordenadas/telefone/nota) vêm do Google e não têm
 * preço nenhum embutido — o Google não expõe preço por bomba. Para o app funcionar (o filtro só
 * lista postos com preço reportado para o combustível selecionado), geramos aqui preços-semente
 * no mesmo estilo "comunidade" dos demais postos, deixando claro que são valores de demonstração,
 * não dados da Google. Assim que usuários reais começarem a reportar preços, esses valores somem.
 */
const realAracajuStationsWithSeedPrices: Station[] = REAL_ARACAJU_STATIONS.map((station) => {
  const prices: Partial<Record<FuelType, PriceReport>> = {}
  const priceHistory: Partial<Record<FuelType, PriceHistoryPoint[]>> = {}
  const fuelsOffered = pickMany(rng, FUELS, randInt(rng, 4, FUELS.length))
  for (const fuelMeta of fuelsOffered) {
    const report = generatePriceReport(fuelMeta.id)
    prices[fuelMeta.id] = report
    priceHistory[fuelMeta.id] = generatePriceHistory(report.price)
  }
  return {
    ...station,
    prices: prices as Record<FuelType, PriceReport | undefined>,
    priceHistory: priceHistory as Record<FuelType, PriceHistoryPoint[]>,
  }
})

// Aracaju usa localização/identidade REAIS (extraídas do Google Maps), não mais postos
// fictícios gerados aleatoriamente — isso também elimina o problema de postos "flutuando" no
// rio/mar. Só os preços continuam sendo semente/demo, como em qualquer posto novo no app.
export const MOCK_STATIONS: Station[] = [...randomStations, ...realAracajuStationsWithSeedPrices]

export const MOCK_CURRENT_USER: AppUser = {
  id: 'user-current',
  name: 'Você',
  avatar: 'https://i.pravatar.cc/150?u=current-user',
  city: 'Aracaju',
  xp: 640,
  level: 'Explorador',
  submissionsCount: 23,
  confirmationsCount: 118,
  achievements: [
    {
      id: 'primeiro_preco',
      title: 'Primeiro preço enviado',
      description: 'Você enviou seu primeiro preço.',
      icon: 'Sparkles',
      unlockedAt: new Date(Date.now() - 60 * 86_400_000).toISOString(),
    },
    {
      id: 'cem_confirmacoes',
      title: '100 confirmações',
      description: 'Seus envios foram confirmados 100 vezes.',
      icon: 'BadgeCheck',
      unlockedAt: new Date(Date.now() - 12 * 86_400_000).toISOString(),
    },
  ],
  favoriteStationIds: [MOCK_STATIONS[3]?.id, MOCK_STATIONS[17]?.id, MOCK_STATIONS[42]?.id].filter(
    Boolean,
  ) as string[],
}
