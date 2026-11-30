import type { NextConfig } from "next";
import { ARTICLES } from "./lib/wissen";

const nextConfig: NextConfig = {
  // Articles moved to root-level keyword URLs keep their old /ratgeber/<slug> links working (308)
  async redirects() {
    return [
      ...ARTICLES.filter((a) => a.path).map((a) => ({
        source: `/ratgeber/${a.slug}`,
        destination: a.path!,
        permanent: true,
      })),
      // Keyword URL shortened (November 2026): target "degressive afa / abschreibung"
      { source: "/degressive-afa-bewegliche-wirtschaftsgueter", destination: "/degressive-afa", permanent: true },
      // Category removed (Wohnmobile) – old links go to the overview
      { source: "/wohnmobil-iab/:path*", destination: "/angebote", permanent: true },
      { source: "/iab-rechner/wohnmobil:rest(.*)", destination: "/iab-rechner", permanent: true },
      // Category removed (Bitcoin-Miner / Krypto-Hardware, November 2026)
      { source: "/krypto-mining-hardware-iab/:path*", destination: "/angebote", permanent: true },
      { source: "/iab-rechner/krypto:rest(.*)", destination: "/iab-rechner", permanent: true },
    ];
  },
};

export default nextConfig;
