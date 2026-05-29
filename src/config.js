// ───────────────────────────────────────────────────────────
//  Studio Lane — site configuration
//  Replace the placeholder values below with your own.
// ───────────────────────────────────────────────────────────

export const SITE = {
  brand: "Studio Lane",
  tagline: "Modular living, reimagined.",
  email: "support.studiolane@gmail.com",

  // WhatsApp click-to-chat. Use full international format, digits only.
  whatsapp: {
    number: "919999999999", // e.g. 91 + 10-digit number
    defaultMessage:
      "Hi Studio Lane 👋 — I'd love to talk about a space project.",
  },

  // Web3Forms — get a free access key at https://web3forms.com
  // The key is safe to expose on the client; submissions are emailed to
  // the address you registered the key with. No backend required.
  web3formsAccessKey: "e54ab7b9-789e-4108-a68f-c6f86b385ade",

  social: [
    { label: "Instagram", href: "#" },
    { label: "Behance", href: "#" },
    { label: "LinkedIn", href: "#" },
  ],
};

export const waLink = (msg) =>
  `https://wa.me/${SITE.whatsapp.number}?text=${encodeURIComponent(
    msg || SITE.whatsapp.defaultMessage
  )}`;
