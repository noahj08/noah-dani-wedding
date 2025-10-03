import config from '@/lib/site';

export default function Gallery() {
  const items = config.assets.gallery;
  if (!items?.length) return null;
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
      {items.map((src, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={i} src={src} alt={`Gallery ${i+1}`} className="w-full h-52 md:h-64 object-cover rounded-xl" />
      ))}
    </div>
  );
}
