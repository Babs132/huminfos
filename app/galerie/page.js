"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RefreshCw, ArrowUpRight, Loader2, Camera } from "lucide-react";
import Heading from "../../components/Heading";

export default function GaleriePage() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sig, setSig] = useState(0);
  const [isFallback, setIsFallback] = useState(false);

  const UNSPLASH_KEY = process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY;

  const fetchReports = async () => {
    setLoading(true);
    setIsFallback(false);
    try {
      const response = await fetch(`/api/reports?offset=${sig}`);
      
      const data = await response.json();
      
      if (data.isFallback) setIsFallback(true);
      
      if (data && data.data && data.data.length > 0) {
        const formatted = await Promise.all(data.data.map(async (report) => {
          const title = report.fields?.title || "Operational Update";
          let query;
          if (data.isFallback) {
            const qMap = {
              s1: "truck",
              s2: "medical", 
              s3: "food",
              s4: "water",
              s5: "aid",
              s6: "school"
            };
            query = qMap[report.id] || "humanitarian";
          } else {
            query = "humanitarian";
          }
          
          try {
            const imageResponse = await fetch(`https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&client_id=${UNSPLASH_KEY}&per_page=1`);
            const imageData = await imageResponse.json();
            const imageUrl = imageData.results?.[0]?.urls?.regular || `https://source.unsplash.com/featured/800x1000/?${query}`;
            
            return {
              id: report.id,
              title: title,
              url: report.fields?.url || `https://reliefweb.int/node/${report.id}`,
              image: imageUrl
            };
          } catch (imageError) {
            console.warn("Erreur chargement image:", imageError);
            return {
              id: report.id,
              title: title,
              url: report.fields?.url || `https://reliefweb.int/node/${report.id}`,
              image: `https://source.unsplash.com/featured/800x1000/?${query}`
            };
          }
        }));
        setReports(formatted);
      } else {
        throw new Error("Flux vide");
      }
    } catch (error) {
      console.error("Erreur Galerie:", error.message);
      setIsFallback(true);
      
      const fallbackItems = [
        { id: "s1", title: "Logistique : Coordination des convois d'urgence", q: "truck" },
        { id: "s2", title: "Santé : Déploiement des cliniques mobiles", q: "medical" },
        { id: "s3", title: "Sécurité alimentaire : Analyse des stocks", q: "food" },
        { id: "s4", title: "Accès à l'eau potable et assainissement", q: "water" },
        { id: "s5", title: "Protection des populations déplacées", q: "aid" },
        { id: "s6", title: "Éducation en situation d'urgence", q: "school" }
      ];

      setReports(fallbackItems.map(item => ({
        ...item,
        url: "https://reliefweb.int",
        image: `https://source.unsplash.com/featured/800x1000/?${item.q}`
      })));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, [sig]);

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4">
      <Loader2 className="animate-spin text-red-600" size={48} />
      <p className="font-black uppercase italic text-slate-400 tracking-widest text-[10px]">Transmission...</p>
    </div>
  );

  return (
    <div className="py-12 max-w-7xl mx-auto px-6 min-h-screen bg-slate-50/30">
      <Heading title="Visual Operations" subtitle="Rapports d'impact et imagerie documentaire." />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-16">
        <AnimatePresence mode="popLayout">
          {reports.map((item, i) => (
            <motion.div 
              key={`${item.id}-${sig}`} 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="group flex flex-col h-[550px] bg-white shadow-xl overflow-hidden border border-slate-100 hover:border-red-600/30 transition-all duration-500"
            >
              <div className="relative h-[65%] overflow-hidden bg-slate-200">
                <img src={item.image} className="w-full h-full object-cover transition-all duration-700" alt={item.title} />
                <div className={`absolute top-6 left-6 px-4 py-1.5 rounded-full flex items-center gap-2 shadow-md ${isFallback ? 'bg-orange-500' : 'bg-red-600'} text-white z-10`}>
                  <Camera size={12} />
                  <span className="text-[10px] font-black uppercase tracking-widest">{isFallback ? 'Archive' : 'Live Data'}</span>
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-lg font-black uppercase italic tracking-tighter text-slate-900 mb-4 line-clamp-3 leading-tight group-hover:text-red-600 transition-colors">{item.title}</h3>
                <div className="mt-auto pt-6 border-t border-slate-50 flex justify-between items-center">
                  <div className="flex flex-col">
                    <span className="text-[9px] font-black uppercase text-slate-400">Source: ReliefWeb</span>
                    <span className="text-[10px] font-bold text-slate-900">ID: {item.id}</span>
                  </div>
                  <a href={item.url} target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-900 text-white rounded-full hover:bg-red-600 transition-all shadow-lg"><ArrowUpRight size={18} /></a>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="mt-24 text-center pb-20">
        <button onClick={() => setSig(prev => prev + 6)} className="bg-red-600 text-white px-10 py-4 rounded-full font-black uppercase tracking-widest hover:bg-black transition-all shadow-2xl flex items-center gap-4 mx-auto group">
          <RefreshCw size={18} className="group-hover:rotate-180 transition-transform duration-700" />
          Actualiser le flux
        </button>
      </div>
    </div>
  );
}