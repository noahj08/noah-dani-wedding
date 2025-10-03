import config from '@/lib/site.config';
export default function Footer() {
  return (
    <footer className="border-t border-gray-200 mt-16">
      <div className="container-lg py-10 text-sm text-muted flex flex-col md:flex-row items-center justify-between gap-4">
        <div>© {new Date().getFullYear()} {config.couple.a} + {config.couple.b}</div>
        <div>Made with 🍰 · San Francisco, CA</div>
      </div>
    </footer>
  );
}
