import type { SiteConfig, ColorScheme } from '@/lib/types';
import siteJson from '@/content/site.json';

const presets: ColorScheme[] = [
  { name: 'Redwood + Sunset', brand: '#9a3324', accent: '#f97316', bg: '#ffffff', text: '#1f2937', muted: '#6b7280' },
  { name: 'Golden Gate Fog', brand: '#ff3b30', accent: '#6b7280', bg: '#f9fafb', text: '#111827', muted: '#6b7280' },
  { name: 'Ocean + Cypress', brand: '#0ea5e9', accent: '#065f46', bg: '#ffffff', text: '#0f172a', muted: '#64748b' },
  { name: 'Forest', brand: '#166534', accent: '#84cc16', bg: '#f8fafc', text: '#0b1220', muted: '#6b7280' },
  { name: 'Minimal', brand: '#111827', accent: '#6b7280', bg: '#ffffff', text: '#111827', muted: '#9ca3af' },
];

// Normalize gallery items to plain string paths if CMS stores as objects
function normalizeGallery(g: any): string[] {
  if (!Array.isArray(g)) return [];
  return g.map((item) => {
    if (typeof item === 'string') return item;
    if (item?.image) return item.image as string;
    if (item?.path) return item.path as string;
    return String(item);
  });
}

const config: SiteConfig = {
  ...siteJson,
  assets: {
    ...siteJson.assets,
    gallery: normalizeGallery(siteJson.assets?.gallery),
  },
  theme: {
    presets,
    default: siteJson.theme.default
  }
};

export default config;
