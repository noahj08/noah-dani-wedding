import config from '@/lib/site';

export default function FAQ() {
  return (
    <div className="space-y-4">
      {config.content.faq.map((f, idx) => (
        <details key={idx} className="card p-4">
          <summary className="cursor-pointer font-medium">{f.q}</summary>
          <p className="mt-2 text-sm text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
