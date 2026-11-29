'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useReader } from './reader-context';
import { Heart, Flower, Envelope } from './icons';

export function Wordmark({ footer = false }: { footer?: boolean }) { return <Link href="/" className={`wordmark ${footer ? 'footer-wordmark' : ''}`} aria-label="Isabelle Hart home">isabelle hart<span>STORIES TO FALL IN LOVE WITH</span></Link>; }

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { saved, openShelf } = useReader();
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => { const handler = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); }; document.addEventListener('keydown', handler); return () => document.removeEventListener('keydown', handler); }, []);
  const links = [['The books', '/books/'], ['Meet Isabelle', '/about/'], ['Reading order', '/reading-order/'], ['Love letters', '/letters/']];
  return <><div className="announcement"><span>FOR THE HOPELESS ROMANTICS & THE ONE-MORE-CHAPTER READERS</span><Heart/></div><header className="site-header"><div className="header-inner"><nav className="nav-left" aria-label="Books and author">{links.slice(0, 2).map(([label, href]) => <Link key={href} href={href} aria-current={pathname === href || pathname === href.slice(0, -1) ? 'page' : undefined}>{label}</Link>)}</nav><Wordmark/><nav className="nav-right" aria-label="Reader resources"><Link href="/reading-order/">Reading order</Link><Link href="/letters/" className="letter-link">Love letters <Envelope/></Link><button className="shelf-button" type="button" onClick={openShelf} aria-label={`Your reading list (${saved.length} ${saved.length === 1 ? 'book' : 'books'})`}><Heart filled={saved.length > 0}/>{saved.length > 0 && <span>{saved.length}</span>}</button></nav><div className="mobile-controls"><button className="shelf-button" type="button" onClick={openShelf} aria-label={`Your reading list (${saved.length} ${saved.length === 1 ? 'book' : 'books'})`}><Heart filled={saved.length > 0}/>{saved.length > 0 && <span>{saved.length}</span>}</button><button className={`mobile-toggle ${open ? 'open' : ''}`} type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}><span/><span/></button></div></div>{open && <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile navigation">{links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}<Flower/></Link>)}</nav>}</header></>;
}

export function Footer() {
  return <footer className="site-footer"><div className="container"><div className="footer-top"><div><p className="script">until the next chapter…</p><p>Here’s to the stories that stay with us.</p></div><Link href="/letters/" className="button outline-button">A letter from Isabelle <Envelope/></Link></div><Wordmark footer/><div className="footer-bottom"><span>© {new Date().getFullYear()} Isabelle Hart</span><nav aria-label="Footer navigation"><Link href="/books/">Books</Link><Link href="/contact/">Get in touch</Link><Link href="/privacy/">Privacy</Link></nav><span>A Chapterform portfolio concept</span></div><p className="concept-note">Isabelle Hart and all six books are fictional. Original concept design, artwork and writing for the Chapterform portfolio.</p></div></footer>;
}

export function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => { entries.forEach(entry => { if (entry.isIntersecting) { entry.target.setAttribute('data-visible', 'true'); observer.unobserve(entry.target); } }); }, { threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach(element => { element.setAttribute('data-ready', 'true'); observer.observe(element); });
    return () => observer.disconnect();
  }, [pathname]);
  return null;
}
