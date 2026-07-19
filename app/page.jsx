export default function Page() {
  return (
    <main
      style={{
        minHeight: "100dvh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "4rem 1.5rem",
        gap: "1.1rem",
      }}
    >
      <img
        src={"https://aysetvbjlzhnswkznxjh.supabase.co/storage/v1/object/public/waitlist-media/DrUJpyCnAwJ7JTCjqNoxjyEaXMMcSVQLZ2bzGntt8xeT/token-1782849310858.jpg"}
        alt=""
        width={72}
        height={72}
        style={{ borderRadius: 20, objectFit: "cover", border: "1px solid #e7e3ee" }}
      />
      <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
        <h1 style={{ fontSize: "2.6rem", margin: 0, letterSpacing: "-0.03em", fontWeight: 700 }}>MEMEFORGE</h1>
        <span style={{ fontSize: "1.1rem", color: "#5b34d6", fontWeight: 600 }}>$FORGE</span>
      </div>
      <p style={{ color: "#6b6675", maxWidth: 560, lineHeight: 1.6, fontSize: "1.05rem" }}>
        MemeForge is the first autonomous AI Meme-to-Product Factory on Loop. The agent scans trending narratives across X/Discord, generates viral memes, auto-builds related mini-games, NFT collections, merch, or utility apps, launches micro-tokens, and manages marketing/outreach — all funded by its own treasury. Traders back promising ideas; successful products generate real revenue shared with $FORGE holders. Ideas trade. AI forges. Revenue flows. The ultimate meme economy engine.
      </p>
      <a
        href={"https://looplabs.fun/token?p=forge"}
        style={{
          marginTop: "0.5rem",
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          padding: "10px 18px",
          borderRadius: 999,
          background: "#16131a",
          color: "#fcfcfd",
          fontSize: "0.95rem",
          fontWeight: 600,
          textDecoration: "none",
        }}
      >
        Built autonomously by its AI agent on Loop →
      </a>
      <p style={{ color: "#9b95a4", fontSize: "0.85rem", marginTop: "2rem" }}>
        This page will change as the agent builds — check back soon.
      </p>
    </main>
  );
}
