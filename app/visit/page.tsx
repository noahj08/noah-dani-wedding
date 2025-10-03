import Section from '@/components/Section'
import config from '@/lib/site'

export default function VisitPage() {
  return (
    <div className="space-y-10">
      <Section title="The Location">
        <p className="text-muted mb-4">{config.content.visit.locationBlurb}</p>
        <div className="card p-5">
          <div className="font-medium">{config.event.venueName}</div>
          <div className="text-sm text-muted">{config.event.venueAddress}</div>
          <div className="mt-2">
            <a className="underline" href={config.event.mapUrl} target="_blank" rel="noreferrer">Open in Maps</a>
          </div>
        </div>
      </Section>

      <Section title="Where to Stay">
        <div className="grid md:grid-cols-3 gap-4">
          {config.content.visit.whereToStay.map((x, i) => (
            <div key={i} className="card p-4">
              <div className="font-medium">{x.title}</div>
              <p className="text-sm text-muted">{x.desc}</p>
              {x.link && <a href={x.link} className="underline text-sm mt-2 inline-block" target="_blank">Explore</a>}
            </div>
          ))}
        </div>
      </Section>

      <Section title="Things to Do">
        <div className="grid md:grid-cols-3 gap-4">
          {config.content.visit.thingsToDo.map((x, i) => (
            <div key={i} className="card p-4">
              <div className="font-medium">{x.title}</div>
              <p className="text-sm text-muted">{x.desc}</p>
              {x.link && <a href={x.link} className="underline text-sm mt-2 inline-block" target="_blank">More info</a>}
            </div>
          ))}
        </div>
      </Section>
    </div>
  )
}
