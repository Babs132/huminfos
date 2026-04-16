"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, MapPin, Globe } from "lucide-react";
import Heading from "../../components/Heading";

export default function ContactPage() {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Envoi en cours...");
    const formData = new FormData(event.target);
    
    // Assure-toi d'avoir ta clé Web3Forms dans ton fichier .env.local
    formData.append("access_key", process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "VOTRE_CLE_ICI");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      if (data.success) {
        setResult("Message envoyé avec succès !");
        event.target.reset();
      } else {
        setResult("Erreur lors de l'envoi.");
      }
    } catch (error) {
      setResult("Erreur réseau. Réessayez plus tard.");
    }
  };

  return (
    <div className="py-12 max-w-6xl mx-auto px-6">
      <Heading 
        title="Contactez Huminfos" 
        subtitle="Disponible pour toute question ou partenariat humanitaire." 
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-12">
        
        {/* Colonne Gauche : Informations de contact */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-8"
        >
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="text-slate-900 font-bold mb-6 flex items-center gap-2">
              <Globe className="text-red-600 w-5 h-5" /> Nos coordonnées
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="bg-red-50 p-3 rounded-lg text-red-600">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs uppercase font-black text-slate-400">Email</p>
                  <p className="text-slate-700 font-medium">contact@huminfos.org</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-red-50 p-3 rounded-lg text-red-600">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-xs uppercase font-black text-slate-400">Siège social</p>
                  <p className="text-slate-700 font-medium">Bruxelles, Belgique</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-xl">
            <p className="italic text-slate-400 leading-relaxed">
              "La rapidité de l'information sauve des vies. Contactez-nous pour intégrer vos données ou soutenir la plateforme."
            </p>
            <p className="mt-4 font-bold text-red-500">— L'équipe Huminfos</p>
          </div>
        </motion.div>

        {/* Colonne Droite : Formulaire */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2"
        >
          <form 
            onSubmit={onSubmit}
            className="bg-white p-8 md:p-10 rounded-3xl border border-slate-100 shadow-xl space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-black text-slate-400 ml-2">Nom complet</label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Votre nom"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-black text-slate-400 ml-2">Adresse Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="votre@email.com"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600 transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-black text-slate-400 ml-2">Sujet de votre message</label>
              <textarea
                name="message"
                required
                rows="4"
                placeholder="Comment pouvons-nous vous aider ?"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600 transition-all resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-red-600/20 flex items-center justify-center group"
            >
              Envoyer le message
              <Send className="ml-3 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>

            {result && (
              <motion.p 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                className="text-center font-bold text-red-600 italic text-sm mt-4"
              >
                {result}
              </motion.p>
            )}
          </form>
        </motion.div>

      </div>
    </div>
  );
}