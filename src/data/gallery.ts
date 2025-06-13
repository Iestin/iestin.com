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
    imageUrl: 'https://picsum.photos/800/600?random=1',
    description:
      'A view of the rocky mountains from the grounds of the Stanley Hotel in Estes Park, Colorado',
  },
  {
    id: '2',
    title: 'Rocky Mountain Suburbs',
    categories: ['landscapes', 'nature'],
    imageUrl: 'https://picsum.photos/800/600?random=2',
    description: 'A view of the Rocky Mountains and homes in the suburbs of Estes Park, Colorado',
  },
  {
    id: '3',
    title: 'Eastern Gray Squirrel',
    categories: ['wildlife'],
    imageUrl: 'https://picsum.photos/800/600?random=3',
    description: 'An Eastern Gray Squirrel',
  },
  {
    id: '4',
    title: 'Taughannock Falls',
    categories: ['landscapes', 'nature'],
    imageUrl: 'https://picsum.photos/800/600?random=4',
    description: 'A view of Taughannock Falls in Ithaca, New York',
  },
  {
    id: '5',
    title: "It's High Moon",
    categories: ['landscapes', 'nature'],
    imageUrl: 'https://picsum.photos/800/600?random=5',
    description: 'A view of the moon over a desert landscape in the afternoon',
  },
  {
    id: '6',
    title: 'Brown Pelican',
    categories: ['wildlife', 'nature'],
    imageUrl: 'https://picsum.photos/800/600?random=6',
    description: 'A Brown Pelican at La Jolla, California',
  },
  {
    id: '7',
    title: 'Brown Pelicans',
    categories: ['wildlife', 'nature'],
    imageUrl: 'https://picsum.photos/800/600?random=7',
    description: 'Brown Pelicans at La Jolla, California',
  },
  {
    id: '8',
    title: 'HummingBird',
    categories: ['wildlife', 'nature'],
    imageUrl: 'https://picsum.photos/800/600?random=8',
    description:
      'A hummingbird relaxing on a branch in the Kate O Sessions Cactus Garden in Balboa Park in San Diego, California',
  },
  {
    id: '9',
    title: 'Spider on a Cactus',
    categories: ['wildlife', 'nature'],
    imageUrl: 'https://picsum.photos/800/600?random=9',
    description:
      'A spider residing on a cactus in the Kate O Sessions Cactus Garden in Balboa Park in San Diego, California',
  },
  {
    id: '10',
    title: 'Japanese Wind Chimes',
    categories: ['architecture'],
    imageUrl: 'https://picsum.photos/800/600?random=10',
    description:
      'Japanese Wind Chimes in the garden of the Japanese Friendship Garden in Balboa Park in San Diego, California',
  },
  {
    id: '11',
    title: 'Nicobar Pigeon',
    categories: ['wildlife', 'nature'],
    imageUrl: 'https://picsum.photos/800/600?random=11',
    description:
      'A Nicobar Pigeon in the San Diego Zoo Safari Park... in you guessed it, San Diego, California',
  },
];
