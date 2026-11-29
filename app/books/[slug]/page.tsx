import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CSSProperties } from 'react';
import { BookCard, BookCover } from '@/components/books';
import { SampleButton, SaveButton } from '@/components/reader-context';
import { Flower } from '@/components/icons';
import { books, coverFor, getBook } from '@/lib/catalog';

export function generateStaticParams() { return books.map(book => ({ slug: book.slug })); }
export const dynamicParams = false;
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const book = getBook(slug); return { title: book?.title || 'Story not found', description: book?.teaser, openGraph: book ? { images: [{ url: coverFor(book) }] } : undefined }; }
export default async function BookPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const book = getBook(slug); if (!book) notFound();
  const related = books.filter(other => other.series === book.series && other.slug !== book.slug);
  return <><div className="container breadcrumb"><Link href="/books/">The books</Link><span aria-hidden="true">/</span><span>{book.title}</span></div><section className="container detail-hero"><div className="detail-cover-stage" style={{ '--detail-accent': book.accent } as CSSProperties}><div className="detail-cover-arch"/><BookCover book={book} hero/><Flower className="detail-flower"/><span className="script">your next little escape</span></div><div className="detail-copy"><p className="eyebrow">{book.series.toUpperCase()} · BOOK {book.position}</p><h1>{book.title}</h1><p className="detail-tagline">{book.tagline}</p><div className="trope-tags">{book.tropes.map(trope => <span key={trope}>{trope}</span>)}</div><div className="detail-description">{book.description.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div><div className="detail-actions"><SampleButton book={book}/><SaveButton book={book} withLabel/></div><p className="detail-note">A fictional romance book concept · Original preview available</p></div></section><section className="book-quote-section"><div className="container"><p className="eyebrow">A LITTLE FEELING FROM THE STORY</p><blockquote>“{book.quote}”</blockquote><SampleButton book={book} className="text-link">Read the opening excerpt</SampleButton></div></section><section className="container section-space related-section"><div className="section-heading"><p className="eyebrow">STAY A LITTLE LONGER</p><h2>More love in <em>{book.series}.</em></h2><p>Connected stories. Familiar faces. A lovely next read.</p></div><div className="book-grid related-grid">{related.map(other => <BookCard key={other.slug} book={other}/>)}</div><div className="books-bottom-link"><Link href={`/reading-order/#${book.series === 'Harborlight' ? 'harborlight' : 'city-hearts'}`} className="text-link">Explore the {book.series} reading order</Link></div></section></>;
}
