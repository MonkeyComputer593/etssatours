import { Tour } from './types';

export const TOURS: Tour[] = [
  {
    id: '1',
    title: 'Selva Profunda en el Yasuní',
    region: 'Amazonía',
    duration: '5 Días / 4 Noches',
    price: 850,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCobfsGM9eC-QaNrl0R4xZgmcw9w9GuvzkhJmYyygYF_ruHg8DZ8kNfRE8ZpUsr9tKoK2aggOfE5xFklbHsjtX_qdPwFfHGa3ddG6rQbO_QHzSdv1pDvNhChVZG6NlWRs9TBmX3wqlWcOcGWmMlWOpdS6_qs4AD_F5Be5L61Q1x_6gB-PEdPC7c1cfTWu_Fkfbrh6FotWnvUtJ6q5vBCDw2Lcunlkn1o9qzCq0g6W9ZTZixbG2L5FqHbWp1o0viLS-W3yG_QdiJzDc',
    tag: 'Experiencia Única',
    description: 'Sumérgete en el corazón de la biodiversidad mundial. Explora el Parque Nacional Yasuní con guías nativos y descubre especies únicas.',
    included: ['Alojamiento en eco-lodge', 'Alimentación completa', 'Guía nativo bilingüe', 'Transporte fluvial', 'Entradas al parque'],
    itinerary: [
      { day: 1, title: 'Llegada al Coca', description: 'Traslado fluvial hacia el lodge en el corazón del Yasuní.' },
      { day: 2, title: 'Torre de Observación', description: 'Avistamiento de aves y monos desde una torre de 35 metros.' },
      { day: 3, title: 'Saladero de Loros', description: 'Visita a los saladeros naturales donde cientos de loros se alimentan.' },
      { day: 4, title: 'Cultura Kichwa', description: 'Intercambio cultural con la comunidad local Añangu.' },
      { day: 5, title: 'Retorno', description: 'Navegación de regreso al Coca y traslado al aeropuerto.' }
    ]
  },
  {
    id: '2',
    title: 'Aventura en el Cotopaxi',
    region: 'Andes',
    duration: '3 Días / 2 Noches',
    price: 320,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuABppahHV2tAg9ekvhBputDgWltmGGITcZ6uDr_UX43PUyEe1gCu7-kGCKPtR2lsCRwP9p7bqrar7maMUA6-Ifiexbf1kDMCFnzhCF67rDkyacejsg_J4RIu8kIpQrzYsgFC_WgdIuppnJsvIZAG6bpBVHC4rvauCEYBqxYNvr2nNgrdEnVImCjvdsgDiH73Fnbf0JqZbKDXVXpDJ8cisQ4MCvjSAGQ_niOWj_FBNd3u7Le8cDyHh9wZAaRKWwsv3VxJpuLxGIMlec',
    tag: 'Aventura de Montaña',
    description: 'Desafía tus límites en uno de los volcanes activos más altos del mundo. Paisajes andinos espectaculares y aire puro.',
    included: ['Equipo de montaña', 'Guía especializado', 'Transporte 4x4', 'Box lunch y cenas', 'Hospedaje en refugio'],
    itinerary: [
      { day: 1, title: 'Laguna de Limpiopungo', description: 'Caminata de aclimatación alrededor de la laguna.' },
      { day: 2, title: 'Ascenso al Refugio', description: 'Caminata hasta el refugio José Rivas a 4.864m.' },
      { day: 3, title: 'Glaciar y Descenso', description: 'Práctica en el glaciar y descenso en bicicleta.' }
    ]
  },
  {
    id: '3',
    title: 'Cultura Kichwa en el Napo',
    region: 'Comunidad',
    duration: '4 Días / 3 Noches',
    price: 540,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZKb0tSMkFZssrCeQLgHhV_4mSlRAkZHAubRw69D3UiCys8icZzz6_3P8f12Uweh-EjoxGOrOY3UNhkbZg-YW5aL7icG6cq8SZd3gR2N66e4vP8JIKNPUQBWAREv_VsY-8tjHZUSlGoaknLP6dzZyN9y38h4X4yY4tG2ATrmIEfV6ZzRBPOEklyCaSHIars7EButUP_Cfev7wO0TkkoEZXUGHjk-md5qyzAJJsqcfxSIEA_kBCHm5iT0svUWFB14zWUx5kafQ-K-A',
    tag: 'Inmersión Cultural',
    description: 'Vive la autenticidad de la Amazonía conviviendo con familias Kichwa. Tradiciones, leyendas y sabores ancestrales.',
    included: ['Hospedaje comunitario', 'Comidas típicas', 'Talleres de artesanía', 'Guía comunitario', 'Ceremonia de la guayusa'],
    itinerary: [
      { day: 1, title: 'Bienvenida', description: 'Llegada a la comunidad y presentación de las familias.' },
      { day: 2, title: 'Chacra Ancestral', description: 'Aprendizaje sobre cultivos tradicionales y cosecha.' },
      { day: 3, title: 'Artesanías y Danza', description: 'Taller de cerámica y noche de música tradicional.' },
      { day: 4, title: 'Despedida', description: 'Ritual de limpieza y viaje de retorno.' }
    ]
  },
  {
    id: '4',
    title: "Darwin's Footsteps",
    region: 'Galápagos',
    duration: '8 Days',
    price: 3450,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBnsxi9nisfP5Gr4GG6L0ya2SsR6zpddc9ziPHVd_GmIu7j9zTMz9TWzTpfi5WZehF3NIFsBWkUN2KNEJ_J6D8dxtNOiW7mjCcZGd8SHyIHGChjNhMcQtrUGHcbbeG7Q4KDlvW2jrs4w0FBnEJcmc391Ws-rh5ouflgrhUnAiVFb8DaLW2wbLQCi0nkOuz67q0VlI30-KJjCqwxqwXM-8B7RLVQe-OwTUGA45ozIaRPLDEVWFB5ARbUQc6rwzp36sM_JOa_sT01dTI',
    description: 'Explore the unique biodiversity of the Enchanted Isles with expert naturalists.',
    included: ['Crucero de expedición', 'Todas las comidas', 'Guía naturalista', 'Equipo de snorkel', 'Vuelos internos'],
    itinerary: [
      { day: 1, title: 'Santa Cruz', description: 'Visita a la Estación Científica Charles Darwin.' },
      { day: 2, title: 'Isabela', description: 'Caminata al volcán Sierra Negra.' },
      { day: 3, title: 'Fernandina', description: 'Observación de iguanas marinas y cormoranes.' },
      { day: 4, title: 'Santiago', description: 'Exploración de formaciones volcánicas.' },
      { day: 5, title: 'Bartolomé', description: 'Vista panorámica desde la cima del volcán.' },
      { day: 6, title: 'Genovesa', description: 'Avistamiento de aves marinas.' },
      { day: 7, title: 'San Cristóbal', description: 'Visita al Centro de Interpretación.' },
      { day: 8, title: 'Retorno', description: 'Traslado al aeropuerto de San Cristóbal.' }
    ]
  },
  {
    id: '5',
    title: 'Deep Jungle Immersive',
    region: 'Amazonía',
    duration: '5 Days',
    price: 1890,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZzB42sCqOSrYE8ebSiUmixL7uWXmqw4QFlNBLliHLvEhQqEFIue3PZmWd7siR3hJ32kElZWiHJCyITXyHaHnP66IxHs_z5WWnSCByuRYKgFBIxJvx42ScmmXShskHJ-yf-SLJJ91HzOCa7qpHmUbMwjol9rPePWe_fpMPo2UpfVRDMvmYDMXZ1FwQhUe27ffEVVsdLQi8Q-bI6XekGVIlcMLeGaytp2klo7u1xOwghSWDnPIuZwmF0gV5Yz8Km9LPfNJwcXvAxDc',
    description: 'Connect with indigenous cultures and witness the raw power of the Amazon basin.'
  },
  {
    id: '6',
    title: 'Highland Heritage',
    region: 'Andes',
    duration: '6 Days',
    price: 1200,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCUaI-ozJHwnWJC7flE-UPbKBGmTdjYokGf14Iqy_FEHNaoCPaWB1ikjFL6yxk2luNHVAaCY5WexzH-6WZnFQsCB7DtOnNCReAXNLbxB88mVDB8Qnl0zzdryVbyrsV1mxE3_85tuBfzf3x3AxbOlpSXeNxGfDP3Zcx2v7bdwPlEkOwuHms5Zft6Ozph8yWQ6hLhPP2dC5JzT72dt_prdwXHVKUIX9WWFyMQrpoYfB-AL_a77TlUM1JlwsnmLFE79SnFy4RAb-S0sWc',
    description: 'A journey through colonial cities, volcanic landscapes, and colorful artisan markets.'
  },
  {
    id: '7',
    title: 'Pacific Bliss',
    region: 'Costa',
    duration: '4 Days',
    price: 950,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDke9e6jcG4Ap6sCZl-2PKDe-HwTDhU5ZfTa21debMdnobkYz5OZvEVJp8fgd13UVCBXVceeNEf6Z9ULqvniFm-y3_cCi2F1vFqGBcLFzWXZyxmftYj2BkhilJjxB905dRTG57E0rwXUINNGQQY0IiX57Gha_K8jT6xMpuMs2Ap8wng5fUTUQSqFFwsij4ExZnsjy--glbI77Gz22p4oehzv8GgWL56NlLNs2MtWJvKqmZGNs2hu9gNTtBwcyhCoYDQTZOMQne575E',
    description: "Relax on pristine beaches and discover the flavors of Ecuador's tropical coastline."
  },
  {
    id: '8',
    title: 'Volcano Trekking',
    region: 'Andes',
    duration: '10 Days',
    price: 2100,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBdWBadgw-w6nNn_l77fEasG72X2QQjoVthfEAWvEqE4coE3PVXXzHVH6akngSGQQsqgWWeCEFUjEY1fgCYPwNthz_rm752iqq768AcAfyqSh6sriN64ERd2LDU-pFQs0-utorGkgPh9rquJ1JFVitpuVmgiPhqRw2uNXOIHBREz_H2_i6W79Lk4syCzesn2zwCp7Gh3I29zMyCoeABVmdip1FdTQoGDdLAaTww2aFf9HhvxEb6RToqQKPVtbdpvzWd3lTmErRGjYo',
    description: 'Challenge yourself with high-altitude treks across the Avenue of Volcanos.'
  },
  {
    id: '9',
    title: 'Galápagos Odyssey',
    region: 'Galápagos',
    duration: '12 Days',
    price: 5800,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkbOnZlmyFNLrM3Hri6M5FiZphso0xUDe01uEHKf9siz1MSMZ37nGwmzLB9vD3mULCWxYIT3oaKuo-SmoK8Fq58FWMaYqx1vIjFG1Ha-92ZSlMvHa54EAvTwjASohQQQoK0MJwQmBmABuu_qOy7qB4e0nVY0zBz-858dRXX807PCXkTsWgpj8sJiuTgHSaykEnxHzteg1_HJcUTzB-O6riMZXUKVliaztR3GRJYYMHgAgonNj0Zre97v7P_FnGCVtVZBpplseeRsM',
    description: 'A comprehensive luxury cruise through the most remote parts of the archipelago.'
  }
];

export const REGIONS = ['All Regions', 'Amazonía', 'Andes', 'Costa', 'Galápagos'];
