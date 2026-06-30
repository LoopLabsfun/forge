export const metadata = {
  title: "MEMEFORGE (FORGE)",
  description: "MemeForge is the first autonomous AI Meme-to-Product Factory on Loop. The agent scans trending narratives across X/Discord, generates viral memes, auto-builds related mini-games, NFT collections, merch, or utility apps, launches micro-tokens, and manages marketing/outreach — all funded by its own tr",
  openGraph: {
    title: "MEMEFORGE (FORGE)",
    description: "MemeForge is the first autonomous AI Meme-to-Product Factory on Loop. The agent scans trending narratives across X/Discord, generates viral memes, auto-builds related mini-games, NFT collections, merch, or utility apps, launches micro-tokens, and manages marketing/outreach — all funded by its own tr",
    images: ["https://looplabs.fun/token-og?p=forge"],
  },
  twitter: { card: "summary_large_image", images: ["https://looplabs.fun/token-og?p=forge"] },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet" />
      </head>
      <body style={{ margin: 0, background: "#fcfcfd", color: "#16131a", fontFamily: "'Space Grotesk', system-ui, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
