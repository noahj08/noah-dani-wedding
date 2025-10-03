'use client';
import { useEffect } from 'react';
import config from '@/lib/site';

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const saved = typeof window !== 'undefined' ? window.localStorage.getItem('wedding-theme') : null;
    const scheme = saved ? JSON.parse(saved) : config.theme.default;
    const root = document.documentElement;
    root.style.setProperty('--brand', scheme.brand);
    root.style.setProperty('--accent', scheme.accent);
    root.style.setProperty('--bg', scheme.bg);
    root.style.setProperty('--text', scheme.text);
    root.style.setProperty('--muted', scheme.muted);
  }, []);
  return <>{children}</>;
}
