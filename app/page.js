"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-6 uppercase italic tracking-tighter">
          L'info humanitaire <br /> <span className="text-red-600">en temps réel.</span>
        </h1>
        <p className="text-slate-500 text-lg max-w-xl mx-auto mb-10 font-medium">
          Visualisez l'impact du terrain à travers notre flux opérationnel. 
          Une plateforme dédiée à la transparence et à l'urgence.
        </p>
        {/* MISE À JOUR DU LIEN VERS /GALERIE */}
        <Link href="/galerie" className="bg-red-600 text-white px-8 py-4 rounded-full font-black uppercase tracking-widest shadow-xl hover:bg-black transition-all duration-300">
          Explorer la Galerie
        </Link>
      </motion.div>
    </div>
  );
}