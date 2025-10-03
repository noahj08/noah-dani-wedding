import Link from 'next/link';
import config from '@/lib/site';

export default function NavBar() {
  const nav = [
    { href: '/', label: 'Home' },
    { href: '/visit/', label: 'Visit' },
    config.pages.schedule.enabled ? { href: '/schedule/', label: 'Schedule' } : null,
    config.pages.gallery.enabled ? { href: '/photos/', label: 'Photos' } : null,
    config.pages.faq.enabled ? { href: '/faq/', label: 'FAQs' } : null,
  ].filter(Boolean) as {href:string; label:string}[];

  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/75 border-b border-gray-200">
      <div className="container-lg flex items-center justify-between py-3">
        <Link href="/" className="font-semibold">Noah + Dani</Link>
        <nav className="flex items-center gap-5">
          {nav.map(item => (
            <Link key={item.href} href={item.href} className="text-sm hover:underline">{item.label}</Link>
          ))}
          <a href={config.rsvpUrl} target="_blank" className="btn text-sm">RSVP</a>
        </nav>
      </div>
    </header>
  );
}
