export function Heart({ filled = false, className = '' }: { filled?: boolean; className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.6 4.9a5.5 5.5 0 0 0-7.8 0L12 5.7l-.8-.8a5.5 5.5 0 0 0-7.8 7.8L12 21l8.6-8.3a5.5 5.5 0 0 0 0-7.8Z" /></svg>;
}
export function Flower({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true"><path d="M50 42C21-2 2 42 39 50 2 79 45 100 50 61c28 38 54-3 11-11C99 23 58 1 50 42Z" fill="currentColor" /><circle cx="50" cy="50" r="5" fill="var(--paper, #fff8f4)" /></svg>;
}
export function Envelope({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox="0 0 52 42" fill="none" aria-hidden="true"><rect x="3" y="5" width="46" height="32" rx="2" stroke="currentColor" strokeWidth="1.5"/><path d="m4 7 22 16L48 7M4 35l16-14m28 14L32 21" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><path d="M29 16c-1.7-2.6-5.5-.7-3 2.1 2.5-2.8-1.3-4.7-3-2.1" stroke="currentColor" strokeWidth="1.1"/></svg>;
}
