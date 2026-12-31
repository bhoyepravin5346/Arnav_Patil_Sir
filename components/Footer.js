import data from '@/data/content.json';

const { footer } = data;

export default function Footer() {
  return (
    <footer className="bg-[#130022] border-t border-white/5">
      <div className="border-t border-white/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-center text-gray-300">
          <p className="text-md">{footer.copyright}</p>
          <p className="mt-1 text-sm">{footer.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
