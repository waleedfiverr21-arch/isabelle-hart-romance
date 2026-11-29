'use client';

import Link from 'next/link';
import { FormEvent, useState } from 'react';
import { hasSupabase, saveSubmission } from '@/lib/submissions';
import { useReader } from './reader-context';
import { Envelope, Heart } from './icons';

export function NewsletterForm({ id = 'reader' }: { id?: string }) {
  const [busy, setBusy] = useState(false); const [error, setError] = useState(''); const [result, setResult] = useState<'demo' | 'connected' | null>(null);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (busy) return; setBusy(true); setError(''); const values = new FormData(event.currentTarget);
    try { const mode = await saveSubmission('signup', { name: String(values.get('name') || '').trim(), email: String(values.get('email') || '').trim().toLowerCase(), consent: values.get('consent') === 'on' }); setResult(mode); }
    catch (issue) { setError(issue instanceof Error ? issue.message : 'Something went wrong. Please try again.'); } finally { setBusy(false); }
  }
  if (result) return <div className="signup-success" role="status"><Heart filled/><h3>You’re in lovely company.</h3><p>{result === 'demo' ? 'Your demo signup is saved in this browser. No email has been sent.' : 'Your reader signup has been saved. Thank you for being here.'}</p><p>Here’s a little seaside escape to start with.</p><a className="button paper-button" href="/samples/where-we-begin-opening.txt" download>Download the opening pages</a><button type="button" className="light-text-button" onClick={() => setResult(null)}>Back to the signup form</button></div>;
  return <form className="newsletter-form" onSubmit={submit}><div className="newsletter-fields"><div><label className="sr-only" htmlFor={`${id}-name`}>Your first name</label><input id={`${id}-name`} name="name" autoComplete="given-name" placeholder="Your first name" maxLength={80}/></div><div><label className="sr-only" htmlFor={`${id}-email`}>Your email address</label><input id={`${id}-email`} name="email" type="email" autoComplete="email" placeholder="Your email address" required maxLength={254}/></div></div><label className="consent"><input name="consent" type="checkbox" required/><span>I’d like reader updates and I’ve read the <Link href="/privacy/">privacy note.</Link></span></label><button className="button paper-button" type="submit" disabled={busy}>{busy ? 'Saving your place…' : 'Count me in'}<Envelope/></button>{error && <p role="alert" className="form-error">{error}</p>}<p className="demo-form-note">{hasSupabase ? 'Your details are saved to the author’s reader list.' : 'Portfolio demo: signup stays in this browser. The excerpt download is real.'}</p></form>;
}

export function ContactForm() {
  const [busy, setBusy] = useState(false); const [result, setResult] = useState<'demo' | 'connected' | null>(null); const [error, setError] = useState('');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (busy) return; setBusy(true); setError(''); const values = new FormData(event.currentTarget);
    try { setResult(await saveSubmission('contact', { name: String(values.get('name')).trim(), email: String(values.get('email')).trim().toLowerCase(), message: String(values.get('message')).trim() })); }
    catch (issue) { setError(issue instanceof Error ? issue.message : 'Please try again in a moment.'); } finally { setBusy(false); }
  }
  if (result) return <div className="contact-success" role="status"><Envelope/><h2>A note, <em>tucked away.</em></h2><p>{result === 'demo' ? 'Your demo message was saved on this device. It hasn’t been sent to an author.' : 'Your message has been saved for the author. Thank you for writing.'}</p><button className="button burgundy-button" type="button" onClick={() => setResult(null)}>Write another note</button></div>;
  return <form className="contact-form" onSubmit={submit}><div className="form-row"><div className="field"><label htmlFor="contact-name">Your name</label><input id="contact-name" name="name" autoComplete="name" required minLength={2} maxLength={80} placeholder="The name on your bookmark"/></div><div className="field"><label htmlFor="contact-email">Email address</label><input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="Somewhere to write back"/></div></div><div className="field"><label htmlFor="contact-message">Your note</label><textarea id="contact-message" name="message" required minLength={20} maxLength={3000} rows={6} placeholder="A bookish thought, a question, or just a little hello…"/></div><button className="button burgundy-button" type="submit" disabled={busy}>{busy ? 'Saving your note…' : 'Leave a little note'}<Envelope/></button>{error && <p role="alert" className="form-error">{error}</p>}<p className="storage-note">{hasSupabase ? 'Your note is saved to the author’s private message collection.' : 'Portfolio demo: this note is saved in your browser and is not sent.'}</p></form>;
}

export function ClearDemoData() { const [cleared, setCleared] = useState(false); const { clearSaved } = useReader(); return <div className="privacy-clear"><button type="button" className="button outline-button" onClick={() => { try { ['isabelle-hart-signup-demo', 'isabelle-hart-contact-demo', 'isabelle-hart-reading-list'].forEach(key => localStorage.removeItem(key)); clearSaved(); setCleared(true); } catch { setCleared(false); } }}>Clear my demo data</button>{cleared && <p role="status">Your demo signups, messages and reading list have been cleared from this browser.</p>}</div>; }
