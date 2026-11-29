import catalog from '@/data/books.json';

export type Series = 'Harborlight' | 'City Hearts';
export type Book = {
  slug: string; title: string; series: Series; position: number; tagline: string;
  teaser: string; description: string[]; tropes: string[]; mood: string; setting: string;
  accent: string; ink: string; quote: string; opening: string[];
};
export const books = catalog as Book[];
export const series: Series[] = ['Harborlight', 'City Hearts'];
export const getBook = (slug: string) => books.find(book => book.slug === slug);
export const coverFor = (book: Book) => `/images/${book.slug}.webp`;
export function findMatch(place: string, feeling: string) {
  const collection = place === 'coast' ? 'Harborlight' : 'City Hearts';
  return books.find(book => book.series === collection && book.mood === feeling) || books[0];
}
