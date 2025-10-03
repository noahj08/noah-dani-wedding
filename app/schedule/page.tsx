import Section from '@/components/Section'
import config from '@/lib/site'

export default function SchedulePage() {
  if (!config.pages.schedule.enabled) return null;
  return (
    <Section title="Schedule">
      <div className="space-y-3">
        {config.content.schedule.map((item, idx) => (
          <div key={idx} className="card p-4 flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="font-semibold">{item.time}</div>
            <div className="md:flex-1 md:px-4">
              <div className="font-medium">{item.title}</div>
              {item.desc && <div className="text-sm text-muted">{item.desc}</div>}
            </div>
            {item.location && <div className="text-sm text-muted">{item.location}</div>}
          </div>
        ))}
      </div>
    </Section>
  );
}
