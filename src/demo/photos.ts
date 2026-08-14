import type { Photo } from '../types/photo'

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`

// Public showcase fixture. It mirrors the published JSONL contract, then adds
// presentation-only context so the static demo can tell a complete story.
export const demoPhotos: Photo[] = [
  {
    id: '0', fileName: 'IMG00219.jpg', imgUrl: asset('photos/IMG00219.jpg'), thumbUrl: asset('photos/thumbs/IMG00219.jpg'),
    dateTaken: new Date('2026-01-21T17:51:11'),
    description: 'Pink clouds gather over Espaço Cultural as the plaza settles into blue hour.',
    location: 'João Pessoa, PB', camera: 'Kodak Charmera', note: 'The sky looked painted. I nearly missed it while crossing the avenue.',
    searchTerms: ['pink sky', 'praça', 'plaza', 'architecture', 'cultural center', 'blue hour', 'fim de tarde'],
    localized: { 'pt-BR': {
      description: 'Nuvens rosas se reúnem sobre o Espaço Cultural enquanto a praça entra na hora azul.',
      location: 'João Pessoa, PB',
      note: 'O céu parecia pintado. Quase perdi o momento enquanto atravessava a avenida.'
    } },
    filters: { tags: ['sunset', 'city', 'architecture'], colors: [
      { label: 'rose dusk', hex: '#B48C8D', family: 'rose' }, { label: 'cloud blue', hex: '#A8B8C3', family: 'blue' }
    ] }
  },
  {
    id: '1', fileName: 'IMG00243.jpg', imgUrl: asset('photos/IMG00243.jpg'), thumbUrl: asset('photos/thumbs/IMG00243.jpg'),
    dateTaken: new Date('2026-01-21T18:01:13'),
    description: 'The last light catches a roadside horizon while street lamps flicker on.',
    location: 'João Pessoa, PB', camera: 'Kodak Charmera', note: 'Ten minutes later the whole sky was dark.',
    searchTerms: ['road', 'cars', 'street lamps', 'evening commute', 'pôr do sol', 'horizon', 'silhouette'],
    localized: { 'pt-BR': {
      description: 'A última luz toca o horizonte da estrada enquanto os postes se acendem.',
      location: 'João Pessoa, PB',
      note: 'Dez minutos depois, todo o céu já estava escuro.'
    } },
    filters: { tags: ['sunset', 'road', 'city'], colors: [
      { label: 'evening blue', hex: '#7186A3', family: 'blue' }, { label: 'warm horizon', hex: '#B1937C', family: 'amber' }
    ] }
  },
  {
    id: '2', fileName: 'IMG00352.jpg', imgUrl: asset('photos/IMG00352.jpg'), thumbUrl: asset('photos/thumbs/IMG00352.jpg'),
    dateTaken: new Date('2026-01-22T17:18:16'),
    description: 'Low afternoon sun bursts through the covered walkway at Espaço Cultural.',
    location: 'Espaço Cultural, João Pessoa', camera: 'Kodak Charmera', note: 'A tiny camera, a huge flare—and exactly the feeling I wanted to keep.',
    searchTerms: ['sun flare', 'walkway', 'cultural center', 'golden hour', 'luz', 'sombra', 'architecture'],
    localized: { 'pt-BR': {
      description: 'O sol baixo da tarde atravessa a passarela coberta do Espaço Cultural.',
      location: 'Espaço Cultural, João Pessoa',
      note: 'Uma câmera minúscula, um clarão enorme — exatamente a sensação que eu queria guardar.'
    } },
    filters: { tags: ['sunlight', 'architecture', 'contrast'], colors: [
      { label: 'ink shadow', hex: '#0C0F1B', family: 'ink' }, { label: 'flare rose', hex: '#D28F85', family: 'rose' }
    ] }
  },
  {
    id: '3', fileName: 'IMG00363.jpg', imgUrl: asset('photos/IMG00363.jpg'), thumbUrl: asset('photos/thumbs/IMG00363.jpg'),
    dateTaken: new Date('2026-01-22T17:47:14'),
    description: 'A quiet city street points toward the skyline just before evening.',
    location: 'João Pessoa, PB', camera: 'Kodak Charmera', note: 'The line down the pavement made the ordinary street feel cinematic.',
    searchTerms: ['street', 'downtown', 'skyline', 'cars', 'cidade', 'urban', 'perspective', 'blue hour'],
    localized: { 'pt-BR': {
      description: 'Uma rua tranquila aponta para o horizonte da cidade pouco antes do anoitecer.',
      location: 'João Pessoa, PB',
      note: 'A linha no calçamento fez a rua comum parecer cinematográfica.'
    } },
    filters: { tags: ['street', 'city', 'blue hour'], colors: [
      { label: 'slate street', hex: '#5A718E', family: 'blue' }, { label: 'deep ink', hex: '#303747', family: 'ink' }
    ] }
  },
  {
    id: '4', fileName: 'IMG00453.jpg', imgUrl: asset('photos/IMG00453.jpg'), thumbUrl: asset('photos/thumbs/IMG00453.jpg'),
    dateTaken: new Date('2026-01-26T17:38:13'),
    description: 'A red-and-white facade, a single round tree, and soft late-afternoon light.',
    location: 'João Pessoa, PB', camera: 'Kodak Charmera', note: 'A small study in rectangles, circles, red, and sky.',
    searchTerms: ['building', 'facade', 'red', 'tree', 'geometric', 'bairro', 'architecture', 'minimal'],
    localized: { 'pt-BR': {
      description: 'Uma fachada vermelha e branca, uma única árvore redonda e a luz suave do fim da tarde.',
      location: 'João Pessoa, PB',
      note: 'Um pequeno estudo de retângulos, círculos, vermelho e céu.'
    } },
    filters: { tags: ['architecture', 'quiet', 'geometry'], colors: [
      { label: 'soft sky', hex: '#99B9BE', family: 'blue' }, { label: 'warm concrete', hex: '#BF9D8C', family: 'rose' }
    ] }
  },
  {
    id: '5', fileName: 'IMG00457.jpg', imgUrl: asset('photos/IMG00457.jpg'), thumbUrl: asset('photos/thumbs/IMG00457.jpg'),
    dateTaken: new Date('2026-01-26T17:38:30'),
    description: 'Tree shade stretches across a sun-washed sidewalk in a quiet neighborhood.',
    location: 'João Pessoa, PB', camera: 'Kodak Charmera', note: 'It felt like an old family photograph before I even pressed the shutter.',
    searchTerms: ['sidewalk', 'tree', 'shadow', 'sepia', 'nostalgia', 'calçada', 'neighborhood', 'quiet'],
    localized: { 'pt-BR': {
      description: 'A sombra da árvore se estende pela calçada iluminada de um bairro tranquilo.',
      location: 'João Pessoa, PB',
      note: 'Parecia uma fotografia antiga de família antes mesmo de eu apertar o botão.'
    } },
    filters: { tags: ['nostalgia', 'street', 'quiet'], colors: [
      { label: 'paper gold', hex: '#C7A97F', family: 'amber' }, { label: 'tree brown', hex: '#65523A', family: 'earth' }
    ] }
  },
  {
    id: '6', fileName: 'IMG00462.jpg', imgUrl: asset('photos/IMG00462.jpg'), thumbUrl: asset('photos/thumbs/IMG00462.jpg'),
    dateTaken: new Date('2026-01-26T17:47:55'),
    description: 'A vivid sunset threads through power lines above the neighborhood wall.',
    location: 'João Pessoa, PB', camera: 'Kodak Charmera', note: 'Messy wires, perfect sky. Some memories only make sense together.',
    searchTerms: ['sunset', 'power lines', 'clouds', 'wall', 'pôr do sol', 'céu colorido', 'neighborhood', 'dramatic sky'],
    localized: { 'pt-BR': {
      description: 'Um pôr do sol intenso atravessa os fios sobre o muro do bairro.',
      location: 'João Pessoa, PB',
      note: 'Fios bagunçados, céu perfeito. Algumas memórias só fazem sentido juntas.'
    } },
    filters: { tags: ['sunset', 'sky', 'neighborhood'], colors: [
      { label: 'sky blue', hex: '#6388A2', family: 'blue' }, { label: 'sunset coral', hex: '#D1A58D', family: 'amber' }
    ] }
  }
]

export const demoTags = ['sunset', 'city', 'architecture', 'street', 'quiet', 'nostalgia', 'blue hour']

export const demoColors = [
  { family: 'blue', label: 'Blue hour', hex: '#7189A5' },
  { family: 'rose', label: 'Dusk rose', hex: '#B98E91' },
  { family: 'amber', label: 'Warm light', hex: '#C5A074' },
  { family: 'earth', label: 'Earth', hex: '#65523A' },
  { family: 'ink', label: 'Deep shadow', hex: '#252A36' }
]
