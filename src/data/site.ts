export const site = {
  name: "Where Light Becomes Life",
  shortName: "WLBL",
  tagline:
    "Cinematic maternity and portrait photography for the moments that become memories.",
  email: "hello@wherelightbecomeslife.com",
  instagram: "https://instagram.com",
};

export type NavLink = { href: string; label: string };

export const navLinks: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/investment", label: "Investment" },
  { href: "/faq", label: "FAQ" },
  { href: "/blog", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

export const categories = [
  {
    slug: "maternity",
    label: "Maternity",
    description:
      "The season of waiting, photographed like the film scene it deserves to be.",
  },
  {
    slug: "portrait",
    label: "Portrait",
    description:
      "Quiet, honest portraiture — one face, one light, one moment held still.",
  },
] as const;

export const processSteps = [
  {
    number: "01",
    title: "Focus",
    copy: "We begin with a conversation — who you are, what this season means, and the feeling you want to keep. Every session is planned around your story, not a template.",
  },
  {
    number: "02",
    title: "Frame",
    copy: "Wardrobe, location, and light are composed ahead of time. You arrive to a session that is already designed — all you have to do is be present.",
  },
  {
    number: "03",
    title: "Capture",
    copy: "Slow, unhurried direction in warm, cinematic light. Most of the session won't feel like being photographed at all — that's when the honest frames happen.",
  },
  {
    number: "04",
    title: "Preserve",
    copy: "Hand-finished editing, heirloom prints, and a private gallery. These images are made to outlive the moment — and to be held, not just scrolled past.",
  },
] as const;
