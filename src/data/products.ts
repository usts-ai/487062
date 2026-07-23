export interface Product {
  id: number;
  title: string;
  price: number;
  originalPrice: number;
  brand: string;
  size: string;
  condition: string;
  city: string;
  image: string;
  likes: number;
  category: string;
}

export interface Category {
  id: string;
  name: string;
  count: number;
  image: string;
}

export const categories: Category[] = [
  {
    id: 'femmes',
    name: 'Femmes',
    count: 12840,
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80',
  },
  {
    id: 'hommes',
    name: 'Hommes',
    count: 8920,
    image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=600&q=80',
  },
  {
    id: 'chaussures',
    name: 'Chaussures',
    count: 5640,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
  },
  {
    id: 'sacs',
    name: 'Sacs',
    count: 3210,
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80',
  },
  {
    id: 'accessoires',
    name: 'Accessoires',
    count: 4150,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80',
  },
  {
    id: 'enfants',
    name: 'Enfants',
    count: 2780,
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80',
  },
];

export const products: Product[] = [
  {
    id: 1,
    title: 'Blouson cuir vintage',
    price: 45,
    originalPrice: 189,
    brand: 'Zara',
    size: 'M',
    condition: 'Très bon état',
    city: 'Paris',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80',
    likes: 128,
    category: 'femmes',
  },
  {
    id: 2,
    title: 'Pull oversize crème',
    price: 18,
    originalPrice: 59,
    brand: 'H&M',
    size: 'L',
    condition: 'Neuf avec étiquette',
    city: 'Lyon',
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80',
    likes: 94,
    category: 'femmes',
  },
  {
    id: 3,
    title: 'Bomber kaki tendance',
    price: 32,
    originalPrice: 120,
    brand: 'Nike',
    size: 'S',
    condition: 'Bon état',
    city: 'Marseille',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80',
    likes: 76,
    category: 'hommes',
  },
  {
    id: 4,
    title: 'Baskets running rouges',
    price: 55,
    originalPrice: 140,
    brand: 'Nike',
    size: '42',
    condition: 'Très bon état',
    city: 'Bordeaux',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
    likes: 201,
    category: 'chaussures',
  },
  {
    id: 5,
    title: 'Sac bandoulière cuir',
    price: 28,
    originalPrice: 95,
    brand: 'Mango',
    size: 'Unique',
    condition: 'Bon état',
    city: 'Nantes',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80',
    likes: 67,
    category: 'sacs',
  },
  {
    id: 6,
    title: 'Chemisier fleuri léger',
    price: 12,
    originalPrice: 45,
    brand: 'Sézane',
    size: '36',
    condition: 'Très bon état',
    city: 'Toulouse',
    image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80',
    likes: 53,
    category: 'femmes',
  },
  {
    id: 7,
    title: 'T-shirt graphique noir',
    price: 9,
    originalPrice: 35,
    brand: 'Uniqlo',
    size: 'M',
    condition: 'Neuf',
    city: 'Lille',
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80',
    likes: 41,
    category: 'hommes',
  },
  {
    id: 8,
    title: 'Sweat hoodie écru',
    price: 22,
    originalPrice: 79,
    brand: 'Adidas',
    size: 'L',
    condition: 'Très bon état',
    city: 'Strasbourg',
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&q=80',
    likes: 88,
    category: 'hommes',
  },
];

export const steps = [
  {
    number: '01',
    title: 'Crée ton profil',
    description: 'Inscris-toi en quelques secondes et personnalise ton espace vendeur.',
  },
  {
    number: '02',
    title: 'Publie une annonce',
    description: 'Ajoute des photos, décris ton article et fixe ton prix en un clin d’œil.',
  },
  {
    number: '03',
    title: 'Échange et vends',
    description: 'Discute via la messagerie, négocie et finalise la vente en toute sécurité.',
  },
];

export const stats = [
  { value: '2,4 M', label: 'Articles en ligne' },
  { value: '890 K', label: 'Membres actifs' },
  { value: '98 %', label: 'Avis positifs' },
  { value: '12 €', label: 'Prix moyen' },
];
