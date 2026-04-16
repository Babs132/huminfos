import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "Huminfos",
  description: "plateforme d'urgence humaniotaire",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className="bg-slate-50 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow max-w-6xl mx-auto w-full p-6">
          {children}
        </main>

        <footer className="p-8 border-t bg-white text-center text-gray-400 text-sm">
          © 2026  Huminfos Blamanianthio
        </footer>
      </body>
    </html>
  );
}


