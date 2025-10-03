import Link from 'next/link';
import config from '@/lib/site';

export default function Hero() {
  return (
    <section className="relative">
      <div className="relative h-[60vh] md:h-[70vh] w-full overflow-hidden">
        {/* Using plain img for static export stability */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={config.assets.hero} alt="San Francisco / redwoods hero" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 flex items-center">
          <div className="container-lg text-white">
            <h1 className="text-5xl md:text-6xl font-bold drop-shadow">Noah + Dani</h1>
            <p className="mt-3 text-lg md:text-xl drop-shadow">
              {new Date(config.event.date).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
              {" · "}{config.event.timeWindow}
            </p>
            <p className="text-md md:text-lg drop-shadow">{config.event.venueName} · {config.city}</p>
            <div className="mt-6 flex gap-3">
              <a href={config.rsvpUrl} target="_blank" className="btn">RSVP</a>
              <Link href="/visit/" className="px-4 py-2 rounded-2xl bg-white/90 text-gray-900">Details</Link>
            </div>
          </div>
        </div>
      </div>
      <div className="container-lg -mt-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card title="When" body={new Date(config.event.date).toLocaleDateString(undefined, { month: '2-digit', day:'2-digit', year:'2-digit' })} icon="/icons/date.svg" />
          <Card title="Where" body={`${config.city}`} icon="/icons/pin.svg" />
          <Card title="Attire" body={config.event.attire ?? 'Dressy'} icon="/icons/attire.svg" />
        </div>
      </div>
    </section>
  );
}

function Card({ title, body, icon }: { title: string; body: string; icon: string }) {
  return (
    <div className="card p-5 flex items-start gap-3 bg-white">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={icon} alt="" className="w-6 h-6 mt-1" />
      <div>
        <div className="text-sm uppercase tracking-wide text-muted">{title}</div>
        <div className="text-xl font-semibold">{body}</div>
      </div>
    </div>
  );
}
