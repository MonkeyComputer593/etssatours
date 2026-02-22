export interface Tour {
  id: string;
  title: string;
  region: 'Amazonía' | 'Andes' | 'Costa' | 'Galápagos' | 'Comunidad';
  duration: string;
  price: number;
  image: string;
  tag?: string;
  description?: string;
  included?: string[];
  itinerary?: { day: number; title: string; description: string }[];
}

export type Page = 'home' | 'about' | 'tours' | 'tour-detail';
