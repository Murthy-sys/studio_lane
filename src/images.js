// Curated interior/architecture photography (Unsplash).
// Swap any URL for your own shots later — sizes are tuned per slot.
const u = (id, w = 1200, q = 80) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export const IMG = {
  hero: u("1618221195710-dd6b41faaea6", 1800, 82),
  heroAlt: u("1600210492493-0946911123ea", 1200),

  services: {
    residential: u("1586023492125-27b2c045efd7", 900),
    workspace: u("1497366754035-f200968a6e72", 900),
    retail: u("1604014237800-1c9102c219da", 900),
  },

  work: [
    { id: "1600585154340-be6161a56a0c", title: "Aperture Loft", cat: "Residential · Hyderabad" },
    { id: "1600607687939-ce8a6c25118c", title: "Nimbus HQ", cat: "Workspace · Bengaluru" },
    { id: "1604014237800-1c9102c219da", title: "Solace Spa", cat: "Retail · Mumbai" },
    { id: "1600566753086-00f18fb6b3ea", title: "Meridian Villa", cat: "Residential · Goa" },
  ].map((p) => ({ ...p, src: u(p.id, 1100) })),

  gallery: [
    "1616137466211-f939a420be84",
    "1615875605825-5eb9bb5d52ac",
    "1567767292278-a4f21aa2d36e",
    "1631679706909-1844bbd07221",
    "1598300042247-d088f8ab3a91",
    "1617104678098-de229db51175",
  ].map((id) => u(id, 700)),

  studio: u("1524758631624-e2822e304c36", 1000),
};

export { u as unsplash };
