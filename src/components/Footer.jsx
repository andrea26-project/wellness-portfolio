export default function Footer() {
  return (
    <footer className="border-t py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-3">
        <p className="text-sm text-gray-600">© {new Date().getFullYear()} Sienna Mae — Wellness Coach</p>
        <p className="text-sm text-gray-600">Bali, Indonesia</p>
      </div>
    </footer>
  );
}

