import type { Metadata } from 'next';
import Link from 'next/link';
import { ContactForm } from '@/components/forms';
import { Envelope } from '@/components/icons';
export const metadata: Metadata = { title: 'Get in touch', description: 'Leave a note in the Isabelle Hart author website demo. Fictional author concept created by Chapterform.' };
export default function ContactPage() { return <section className="container contact-page section-space"><div className="contact-page-intro"><Envelope/><p className="eyebrow">A NOTE BETWEEN FRIENDS</p><h1>Well, <em>hello.</em></h1><p>A question about a story? A bookish thought you’d like to share? There’s room for your note here.</p><p>Looking for your next read instead? <Link href="/books/" className="text-link">The books are this way.</Link></p><p className="script">lovely words are always welcome.</p></div><div className="contact-form-paper"><ContactForm/></div></section>; }
