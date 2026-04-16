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

  const fetchReports = async () => {
    setLoading(true);
    setIsFallback(false);
    try {
      const response = await fetch(`/api/reports?offset=${sig}`);
      
      const data = await response.json();
      
      if (data.isFallback) setIsFallback(true);
      
      if (data && data.data && data.data.length > 0) {
        const formatted = data.data.map((report) => {
          const title = report.fields?.title || "Operational Update";
          const qMap = {
            s1: "truck",
            s2: "medical",
            s3: "food",
            s4: "water",
            s5: "aid",
            s6: "school"
          };

          const buildQuery = () => {
            if (data.isFallback) return qMap[report.id] || "humanitarian,aid";
            const titleKeywords = title
              .toLowerCase()
              .replace(/[:–—–,\.]/g, "")
              .split(" ")
              .filter(word => word.length > 3 && !["dans","avec","pour","des","et","les","une","le","la","du","et","aux"].includes(word));
            return titleKeywords.length ? titleKeywords.slice(0, 2).join(",") : "humanitarian,aid";
          };

          const query = buildQuery();
          const imageUrl = `https://loremflickr.com/800/1000/${encodeURIComponent(query)}`;

          return {
            id: report.id,
            title: title,
            url: report.fields?.url || `https://reliefweb.int/node/${report.id}`,
            image: imageUrl
          };
        });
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
        image: `https://loremflickr.com/800/1000/${encodeURIComponent(item.q)}`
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
    <div className="py-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen bg-slate-50/30">
      <Heading title="Visual Operations" subtitle="Rapports d'impact et imagerie documentaire." />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-12">
        <AnimatePresence mode="popLayout">
          {reports.map((item, i) => (
            <motion.div 
              key={`${item.id}-${sig}`} 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="group flex flex-col h-auto md:h-[550px] bg-white shadow-xl overflow-hidden border border-slate-100 hover:border-red-600/30 transition-all duration-500 rounded-[2rem]"
            >
              <div className="relative overflow-hidden bg-slate-200 aspect-[4/5] md:h-[65%]">
                <img src={item.image} loading="lazy" className="w-full h-full object-cover transition-all duration-700" alt={item.title} />
                <div className={`absolute top-4 left-4 px-3 py-1 rounded-full flex items-center gap-2 shadow-md ${isFallback ? 'bg-orange-500' : 'bg-red-600'} text-white z-10`}>
                  <Camera size={12} />
                  <span className="text-[10px] font-black uppercase tracking-widest">{isFallback ? 'Archive' : 'Live Data'}</span>
                </div>
              </div>
              <div className="p-6 md:p-8 flex flex-col flex-grow">
                <h3 className="text-base md:text-lg font-black uppercase italic tracking-tighter text-slate-900 mb-4 line-clamp-3 leading-tight group-hover:text-red-600 transition-colors">{item.title}</h3>
                <div className="mt-auto pt-4 md:pt-6 border-t border-slate-100 flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center">
                  <div className="flex flex-col gap-1">
                    <span className="text-[9px] font-black uppercase text-slate-400">Source: ReliefWeb</span>
                  </div>
                  <a href={item.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center p-3 bg-slate-900 text-white rounded-full hover:bg-red-600 transition-all shadow-lg">
                    <ArrowUpRight size={18} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="mt-16 text-center pb-12">
        <button onClick={() => setSig(prev => prev + 6)} className="bg-red-600 text-white px-8 py-4 rounded-full font-black uppercase tracking-widest hover:bg-black transition-all shadow-2xl flex items-center gap-3 mx-auto group">
          <RefreshCw size={18} className="group-hover:rotate-180 transition-transform duration-700" />
          Actualiser le flux
        </button>
      </div>
    </div>
  );
}