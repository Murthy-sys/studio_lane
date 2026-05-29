// Curated interior/architecture photography (Unsplash), served responsively.
// Each entry exposes { id, src, srcSet } so the browser downloads a size that
// fits the device — phones grab ~400–640px instead of desktop-width images.
const u = (id, w, q = 70) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;

const WIDTHS = [400, 640, 768, 1024, 1366, 1600];
const set = (id, q = 70) => WIDTHS.map((w) => `${u(id, w, q)} ${w}w`).join(", ");
const img = (id, base = 1024, q = 70) => ({
  id,
  src: u(id, base, q),
  srcSet: set(id, q),
});

export const IMG = {
  hero: img("1618221195710-dd6b41faaea6", 1366, 72),

  services: {
    residential: img("1586023492125-27b2c045efd7", 800),
    workspace: img("1497366754035-f200968a6e72", 800),
    retail: img("1604014237800-1c9102c219da", 800),
  },

  work: [
    { id: "1600585154340-be6161a56a0c", title: "Aperture Loft", cat: "Residential · Hyderabad" },
    { id: "1600607687939-ce8a6c25118c", title: "Nimbus HQ", cat: "Workspace · Bengaluru" },
    { id: "1604014237800-1c9102c219da", title: "Solace Spa", cat: "Retail · Mumbai" },
    { id: "1600566753086-00f18fb6b3ea", title: "Meridian Villa", cat: "Residential · Goa" },
  ].map((p) => ({ ...p, ...img(p.id, 1024) })),

  gallery: [
    "1616137466211-f939a420be84",
    "1615875605825-5eb9bb5d52ac",
    "1567767292278-a4f21aa2d36e",
    "1631679706909-1844bbd07221",
    "1598300042247-d088f8ab3a91",
    "1617104678098-de229db51175",
  ].map((id) => img(id, 700)),

  studio: img("1524758631624-e2822e304c36", 900),
};

export { u as unsplash };
