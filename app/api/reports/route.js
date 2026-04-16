import { NextResponse } from "next/server";

const fallbackItems = [
  { id: "s1", title: "Logistique : Coordination des convois d'urgence" },
  { id: "s2", title: "Santé : Déploiement des cliniques mobiles" },
  { id: "s3", title: "Sécurité alimentaire : Analyse des stocks" },
  { id: "s4", title: "Accès à l'eau potable et assainissement" },
  { id: "s5", title: "Protection des populations déplacées" },
  { id: "s6", title: "Éducation en situation d'urgence" }
];

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const offset = searchParams.get("offset") || "0";

  // Sécurité : évite que le serveur ne reste bloqué si l'API ONU est lente
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);

  try {
    const url = `https://api.reliefweb.int/v2/reports?limit=6&offset=${offset}`;
    
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Accept": "application/json",
        "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Accept-Language": "en-US,en;q=0.9,fr;q=0.8",
        "Referer": "https://reliefweb.int/",
        "Origin": "https://reliefweb.int",
        "Sec-Fetch-Dest": "empty",
        "Sec-Fetch-Mode": "cors",
        "Sec-Fetch-Site": "same-origin"
      },
      signal: controller.signal,
      next: { revalidate: 60 }
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      console.error("❌ ReliefWeb Rejet :", response.status, "-", await response.text());
      // Return fallback data instead of error
      const fallbackData = {
        data: fallbackItems.map(item => ({
          id: item.id,
          fields: {
            title: item.title,
            url: "https://reliefweb.int"
          }
        })),
        isFallback: true
      };
      return NextResponse.json(fallbackData);
    }

    const data = await response.json();
    return NextResponse.json({ ...data, isFallback: false });

  } catch (error) {
    console.error("❌ Erreur Route API:", error.message);
    // Return fallback data on any error
    const fallbackData = {
      data: fallbackItems.map(item => ({
        id: item.id,
        fields: {
          title: item.title,
          url: "https://reliefweb.int"
        }
      })),
      isFallback: true
    };
    return NextResponse.json(fallbackData);
  }
}