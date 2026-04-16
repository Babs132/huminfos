import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white border-b shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-red-600 tracking-tighter">
          HUM<span className="text-slate-800">INFOS</span>
        </Link>
        
        <div className="flex gap-6 text-sm font-medium text-slate-600">
          <Link href="/" className="hover:text-red-600 transition">Accueil</Link>
          <Link href="/apropos" className="hover:text-red-600 transition">À propos</Link>
          <Link href="/galerie" className="hover:text-red-600 transition">Galerie</Link>
          <Link href="/contact" className="hover:text-red-600 transition">Contact</Link>
        </div>
      </div>
    </nav>
  );
}