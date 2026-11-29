import Link from 'next/link';
import { Flower } from '@/components/icons';
export default function NotFound() { return <section className="container not-found section-space"><Flower/><p className="eyebrow">A LITTLE PLOT TWIST</p><h1>This page has<br/><em>wandered off.</em></h1><p>Let’s get you back to a good story.</p><Link href="/books/" className="button burgundy-button">Back to the books</Link></section>; }
