import type { Metadata } from 'next';
import { BookCollection, BookFinderCallout } from '@/components/books';
import { Flower } from '@/components/icons';
export const metadata: Metadata = { title: 'The books', description: 'Explore all six Isabelle Hart romance book concepts. Browse Harborlight and City Hearts, search your favourite tropes, and save a story for later.' };
export default function BooksPage() { return <><section className="page-heading container"><p className="eyebrow">THE BOOKS OF ISABELLE HART</p><h1>Pick your next<br/><em>little escape.</em></h1><p>Six love stories, two lovely little worlds.<br/>There’s a place for your heart here.</p><Flower className="heading-flower"/></section><section className="catalog-page container section-bottom"><BookCollection full/><BookFinderCallout/></section></>; }
