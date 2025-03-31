export interface GalleryItem {
  id: string;
  title: string;
  categories: Array<'nature' | 'wildlife' | 'landscapes' | 'architecture' | 'misc'>;
  imageUrl: string;
  description?: string;
}

export const galleryData: GalleryItem[] = [
  {
    id: '1',
    title: 'Peak Through The Trees',
    categories: ['landscapes', 'nature'],
    imageUrl: '/images/gallery/PeakThroughTheTrees.webp',
    description:
      'A view of the rocky mountains from the grounds of the Stanely Hotel in Estes Park, Colorado',
  },
  {
    id: '2',
    title: 'Rocky Mountain Suburbs',
    categories: ['landscapes', 'nature'],
    imageUrl: '/images/gallery/RockyMountainSuburbs.webp',
    description: 'A view of the Rocky Mountains and homes in the suburbs of Estes Park, Colorado',
  },
  {
    id: '3',
    title: 'Eastern Gray Squirrel',
    categories: ['wildlife'],
    imageUrl: '/images/gallery/EasternGraySquirrel.webp',
    description: 'An Eastern Gray Squirrel',
  },
  {
    id: '4',
    title: 'Taughannock Falls',
    categories: ['landscapes', 'nature'],
    imageUrl: '/images/gallery/TaughannockFalls.webp',
    description: 'A view of Taughannock Falls in Ithaca, New York',
  },
  {
    id: '5',
    title: "It's High Moon",
    categories: ['landscapes', 'nature'],
    imageUrl: '/images/gallery/ItsHighMoon.webp',
    description: 'A view of the moon over a desert landscape in the afternoon',
  },
  {
    id: '6',
    title: 'Brown Pelican',
    categories: ['wildlife', 'nature'],
    imageUrl: '/images/gallery/BrownPelican.webp',
    description: 'A Brown Pelican at La Jolla, California',
  },
  {
    id: '7',
    title: 'Brown Pelicans',
    categories: ['wildlife', 'nature'],
    imageUrl: '/images/gallery/BrownPelicans.webp',
    description: 'Brown Pelicans at La Jolla, California',
  },
  {
    id: '8',
    title: 'HummingBird',
    categories: ['wildlife', 'nature'],
    imageUrl: '/images/gallery/HummingBird.webp',
    description:
      'A hummingbird relaxing on a branch in the Kate O Sessions Cactus Garden in Balboa Park in San Deigo, California',
  },
  {
    id: '9',
    title: 'Spider on a Cactus',
    categories: ['wildlife', 'nature'],
    imageUrl: '/images/gallery/SpiderPrickleHome.webp',
    description:
      'A spider residing on a cactus in the Kate O Sessions Cactus Garden in Balboa Park in San Deigo, California',
  },
  {
    id: '10',
    title: 'Japanese Wind Chimes',
    categories: ['architecture'],
    imageUrl: '/images/gallery/JapaneseWindChimes.webp',
    description:
      'Japanese Wind Chimes in the garden of the Japanese Friendship Garden in Balboa Park in San Deigo, California',
  },
  {
    id: '11',
    title: 'Nicobar Pigeon',
    categories: ['wildlife', 'nature'],
    imageUrl: '/images/gallery/NicobarPigeon.webp',
    description:
      'A Nicobar Pigeon in the San Diego Zoo Safari Park... in you guess it, San Diego, California',
  },
];
