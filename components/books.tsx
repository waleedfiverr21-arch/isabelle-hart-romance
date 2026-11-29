'use client';

import Link from 'next/link';
import { CSSProperties, useState } from 'react';
import { Book, books, coverFor } from '@/lib/catalog';
import { FinderButton, SaveButton, useReader } from './reader-context';
import { Heart } from './icons';

export function BookCover({ book, hero = false }: { book: Book; hero?: boolean }) { return <div className={`physical-book ${hero ? 'hero-book' : ''}`} style={{ '--book-color': book.ink } as CSSProperties}><img src={coverFor(book)} alt={`${book.title} by Isabelle Hart — illustrated book cover`} width="360" height="540" loading={hero ? 'eager' : 'lazy'} fetchPriority={hero ? 'high' : 'auto'} /><span className="book-binding" aria-hidden="true"/></div>; }

export function BookCard({ book }: { book: Book }) { return <article className="book-card" style={{ '--cover-accent': book.accent } as CSSProperties}><div className="book-card-art"><Link href={`/books/${book.slug}/`} className="cover-link" aria-label={`Explore ${book.title}`}><BookCover book={book}/></Link><SaveButton book={book}/></div><div className="book-card-info"><p className="book-series">{book.series} · Book {book.position}</p><Link href={`/books/${book.slug}/`}><h3>{book.title}</h3></Link><p className="book-teaser">{book.teaser}</p><Link href={`/books/${book.slug}/`} className="text-link">A little more about this story</Link></div></article>; }

export function BookCollection({ full = false }: { full?: boolean }) {
  const [filter, setFilter] = useState('All stories'); const [query, setQuery] = useState('');
  const { saved } = useReader();
  const shown = books.filter(book => (filter === 'All stories' || filter === book.series || (filter === 'My shelf' && saved.includes(book.slug))) && `${book.title} ${book.series} ${book.tropes.join(' ')} ${book.teaser}`.toLowerCase().includes(query.toLowerCase().trim()));
  return <><div className={`catalog-toolbar ${full ? 'full-toolbar' : ''}`}><div className="catalog-filters" role="group" aria-label="Filter books by series">{['All stories', 'Harborlight', 'City Hearts', ...(full ? ['My shelf'] : [])].map(value => <button key={value} type="button" onClick={() => setFilter(value)} className={filter === value ? 'active' : ''} aria-pressed={filter === value}>{value === 'My shelf' && <Heart/>}{value}</button>)}</div>{full && <div className="book-search"><label htmlFor="book-search" className="sr-only">Search books, tropes or series</label><input id="book-search" type="search" placeholder="A title, a trope, a little feeling…" value={query} onChange={event => setQuery(event.target.value)}/><span aria-hidden="true">⌕</span></div>}</div>{full && <p className="catalog-count" aria-live="polite">{shown.length} {shown.length === 1 ? 'story' : 'stories'} to fall into</p>}{shown.length ? <div className="book-grid">{shown.map(book => <BookCard key={book.slug} book={book}/>)}</div> : <div className="catalog-empty"><Heart/><h3>{filter === 'My shelf' ? 'Your next favourite is waiting.' : 'No stories found just yet.'}</h3><p>{filter === 'My shelf' ? 'Save a book with the little heart and it will appear here.' : 'Try another title, or search for a favourite romance trope.'}</p><button className="button burgundy-button" type="button" onClick={() => { setFilter('All stories'); setQuery(''); }}>Show all six books</button></div>}</>;
}

export function BookFinderCallout() { return <div className="finder-callout reveal"><div><p className="script">a little help choosing?</p><h2>Let your heart <em>pick a story.</em></h2><p>Two little questions. One lovely place to start.</p></div><FinderButton className="button burgundy-button">Find my next read <Heart/></FinderButton></div>; }
