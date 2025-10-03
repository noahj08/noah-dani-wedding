'use client';
import { useState } from 'react';
import config from '@/lib/site';

export default function ThemePlayground() {
  const [scheme, setScheme] = useState(config.theme.default);
  const apply = (s: any) => {
    setScheme(s);
    const root = document.documentElement;
    root.style.setProperty('--brand', s.brand);
    root.style.setProperty('--accent', s.accent);
    root.style.setProperty('--bg', s.bg);
    root.style.setProperty('--text', s.text);
    root.style.setProperty('--muted', s.muted);
    localStorage.setItem('wedding-theme', JSON.stringify(s));
  };
  const copyJson = async () => {
    const json = JSON.stringify(scheme, null, 2);
    await navigator.clipboard.writeText(json);
    alert('Copied current theme JSON to clipboard. Paste it into lib/site.config.ts if you want it permanent.');
  };

  return (
    <div className="container-lg py-10 space-y-8">
      <h1 className="text-3xl font-semibold">Theme Playground</h1>
      <p className="text-muted">Pick a preset or enter custom HEX codes to preview instantly. Use the copy button to persist in code.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card p-6 space-y-4">
          <h2 className="font-medium">Presets</h2>
          <div className="flex flex-wrap gap-3">
            {config.theme.presets.map((p) => (
              <button key={p.name} onClick={() => apply(p)} className="px-3 py-2 rounded-xl border">
                {p.name}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3 pt-4">
            {(['brand','accent','bg','text','muted'] as const).map((k) => (
              <label key={k} className="flex items-center gap-2">
                <span className="w-24 uppercase text-xs text-muted">{k}</span>
                <input
                  type="text"
                  defaultValue={(scheme as any)[k]}
                  onChange={(e) => apply({ ...scheme, [k]: e.target.value })}
                  className="border rounded-lg px-2 py-1 flex-1"
                  placeholder="#RRGGBB"
                />
              </label>
            ))}
          </div>
          <button onClick={copyJson} className="btn mt-4">Copy current theme JSON</button>
        </div>
        <div className="card p-6 space-y-4">
          <h2 className="font-medium">Live Preview</h2>
          <div className="p-6 rounded-2xl" style={{background: 'var(--bg)', color:'var(--text)', border: '1px solid #e5e7eb'}}>
            <div className="text-4xl font-bold">Noah + Dani</div>
            <div className="text-muted">September 26, 2026 · Stern Grove · San Francisco</div>
            <div className="flex gap-3 pt-4">
              <a href="#" className="btn">RSVP</a>
              <button className="px-4 py-2 rounded-2xl border" style={{borderColor: 'var(--brand)'}}>View Details</button>
            </div>
            <div className="mt-6 h-3 rounded-full" style={{background: 'var(--accent)'}} />
          </div>
        </div>
      </div>
      <p className="text-sm text-muted">To reset, clear localStorage key <code>wedding-theme</code> in your browser devtools.</p>
    </div>
  );
}
