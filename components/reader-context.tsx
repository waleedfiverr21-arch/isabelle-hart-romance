'use client';

import Link from 'next/link';
import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { Book, books, coverFor, findMatch } from '@/lib/catalog';
import { Heart, Flower } from './icons';

type ReaderState = {
  saved: string[]; toggleSaved: (slug: string) => void; clearSaved: () => void;
  openShelf: () => void; openQuiz: () => void; openSample: (book: Book) => void;
};
const ReaderContext = createContext<ReaderState | null>(null);
export function useReader() { const reader = useContext(ReaderContext); if (!reader) throw new Error('Reader tools require ReaderProvider.'); return reader; }

export function ReaderProvider({ children }: { children: React.ReactNode }) {
  const [saved, setSaved] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [storageWarning, setStorageWarning] = useState(false);
  const [mode, setMode] = useState<'shelf' | 'quiz' | 'sample' | null>(null);
  const [sampleBook, setSampleBook] = useState<Book>(books[0]);
  const [step, setStep] = useState(0);
  const [place, setPlace] = useState('coast');
  const [feeling, setFeeling] = useState('A second chance');
  const dialog = useRef<HTMLDialogElement>(null);
  const recommendation = findMatch(place, feeling);

  useEffect(() => {
    try { const stored = JSON.parse(localStorage.getItem('isabelle-hart-reading-list') || '[]'); setSaved(Array.isArray(stored) ? stored.filter((slug: unknown) => typeof slug === 'string' && books.some(book => book.slug === slug)) : []); }
    catch { setStorageWarning(true); }
    setHydrated(true);
  }, []);
  useEffect(() => { if (hydrated) { try { localStorage.setItem('isabelle-hart-reading-list', JSON.stringify(saved)); } catch { setStorageWarning(true); } } }, [saved, hydrated]);
  useEffect(() => { if (mode && !dialog.current?.open) dialog.current?.showModal(); else if (!mode && dialog.current?.open) dialog.current.close(); }, [mode]);
  const close = () => setMode(null);
  const toggleSaved = (slug: string) => setSaved(current => current.includes(slug) ? current.filter(item => item !== slug) : [...current, slug]);

  return <ReaderContext.Provider value={{ saved, toggleSaved, clearSaved: () => setSaved([]), openShelf: () => setMode('shelf'), openQuiz: () => { setStep(0); setMode('quiz'); }, openSample: book => { setSampleBook(book); setMode('sample'); } }}>
    {children}
    <dialog className={`reader-dialog ${mode === 'sample' ? 'sample-dialog' : ''}`} ref={dialog} onClose={close} onClick={event => { if (event.target === event.currentTarget) close(); }} aria-labelledby="reader-dialog-title">
      <div className="dialog-inner"><div className="dialog-bar"><span className="eyebrow">A LITTLE READING ROOM</span><button type="button" className="close-button" onClick={close} aria-label="Close reading room">×</button></div>
        {mode === 'shelf' && <><h2 id="reader-dialog-title">Your next <em>lovely reads.</em></h2><p className="dialog-description">A little shelf for the stories you want to come back to.</p>{saved.length ? <div className="saved-books">{books.filter(book => saved.includes(book.slug)).map(book => <div key={book.slug} className="saved-book"><Link href={`/books/${book.slug}/`} onClick={close}><img src={coverFor(book)} alt={`${book.title} book cover`} width="72" height="108" /></Link><div><span className="eyebrow">{book.series}</span><Link href={`/books/${book.slug}/`} onClick={close}><h3>{book.title}</h3></Link><button type="button" onClick={() => toggleSaved(book.slug)} className="small-text-button" aria-label={`Remove ${book.title} from your reading list`}>Remove from my shelf</button></div></div>)}</div> : <div className="empty-shelf"><Heart /><h3>A good story belongs here.</h3><p>Tap the heart beside any book to save it for later.</p><Link className="button burgundy-button" href="/books/" onClick={close}>Meet the books</Link></div>}<p className="storage-note">{storageWarning ? 'Your browser is keeping this list for the current visit only.' : 'Your reading list is saved in this browser.'}</p></>}

        {mode === 'quiz' && <div className="quiz"><Flower className="quiz-flower"/><p className="script">let’s find your kind of love story</p><h2 id="reader-dialog-title">{step === 0 ? <>Where shall we <em>escape?</em></> : step === 1 ? <>What makes your <em>heart flutter?</em></> : <>I think you’ll <em>love this one.</em></>}</h2>
          {step === 0 && <div className="quiz-options"><button type="button" onClick={() => { setPlace('coast'); setStep(1); }}><span>Somewhere by the sea</span><small>Little bookshops, familiar faces, slower days.</small></button><button type="button" onClick={() => { setPlace('city'); setStep(1); }}><span>A city full of possibility</span><small>Chance meetings, late nights, unexpected chemistry.</small></button></div>}
          {step === 1 && <><div className="quiz-options">{[['A second chance', 'The one who got away. The chance to begin again.'], ['A little spark', 'A little friction. A little pretending. A lot of chemistry.'], ['Something warm & familiar', 'Friendship, quiet moments and a lovely slow burn.']].map(([value, text]) => <button type="button" key={value} onClick={() => { setFeeling(value); setStep(2); }}><span>{value}</span><small>{text}</small></button>)}</div><button className="small-text-button" type="button" onClick={() => setStep(0)}>Choose a different setting</button></>}
          {step === 2 && <><div className="quiz-result"><img src={coverFor(recommendation)} alt={`${recommendation.title} cover`} width="150" height="225"/><div><p className="eyebrow">YOUR NEXT READ</p><h3>{recommendation.title}</h3><p>{recommendation.teaser}</p><Link href={`/books/${recommendation.slug}/`} className="button burgundy-button" onClick={close}>Tell me more</Link></div></div><button className="small-text-button" type="button" onClick={() => setStep(0)}>Let’s try another story</button></>}
        </div>}

        {mode === 'sample' && <article className="sample-reading"><span className="eyebrow">OPENING EXCERPT · {sampleBook.series}</span><h2 id="reader-dialog-title">{sampleBook.title}</h2><p className="sample-byline">by Isabelle Hart</p><div className="sample-copy">{sampleBook.opening.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div><div className="sample-footer"><a className="button burgundy-button" href={`/samples/${sampleBook.slug}-opening.txt`} download>Keep this excerpt</a><button type="button" className="button outline-button" aria-pressed={saved.includes(sampleBook.slug)} onClick={() => toggleSaved(sampleBook.slug)}><Heart filled={saved.includes(sampleBook.slug)}/>{saved.includes(sampleBook.slug) ? 'On your reading list' : 'Save this story'}</button></div><p className="storage-note">Original fictional excerpt for a Chapterform author website concept.</p></article>}
      </div>
    </dialog>
  </ReaderContext.Provider>;
}

export function FinderButton({ className = 'button burgundy-button', children = 'Find your next read' }: { className?: string; children?: React.ReactNode }) { const { openQuiz } = useReader(); return <button type="button" className={className} onClick={openQuiz}>{children}</button>; }
export function SampleButton({ book, className = 'button burgundy-button', children = 'Read the opening pages' }: { book: Book; className?: string; children?: React.ReactNode }) { const { openSample } = useReader(); return <button type="button" className={className} onClick={() => openSample(book)}>{children}</button>; }
export function SaveButton({ book, withLabel = false }: { book: Book; withLabel?: boolean }) { const { saved, toggleSaved } = useReader(); const active = saved.includes(book.slug); return <button type="button" className={withLabel ? 'button outline-button' : 'save-book'} onClick={() => toggleSaved(book.slug)} aria-label={`${active ? 'Remove' : 'Save'} ${book.title} ${active ? 'from' : 'to'} your reading list`} aria-pressed={active}><Heart filled={active}/>{withLabel && <span>{active ? 'Saved to my shelf' : 'Save to my shelf'}</span>}</button>; }
