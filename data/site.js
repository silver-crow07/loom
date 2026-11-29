/**
 * Loom Rugs — site chrome data (navigation, footer, showrooms).
 *
 * Migrated from the `NAV` array in `assets/js/app.js` and the footer link
 * lists. Route values are Next.js paths (the original static file names
 * are mapped once, here, so no component hard-codes a URL).
 */

export const NAV = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/collections", label: "Collections", icon: "grid_view" },
  { href: "/craft", label: "Our Craft", icon: "auto_awesome" },
  { href: "/inquiry", label: "Inquire", icon: "mail" },
];

export const FOOTER_EXPLORE = [
  { href: "/collections", label: "All Collections" },
  { href: "/collections#categories", label: "See All Categories" },
  { href: "/craft", label: "The Craft Journey" },
  { href: "/craft#journey", label: "Heritage & Process" },
];

export const FOOTER_INQUIRY = [
  { href: "/inquiry", label: "Contact Us" },
  { href: "/inquiry?type=bespoke", label: "Bespoke Orders" },
  { href: "/inquiry#showrooms", label: "Showrooms" },
  { href: "/inquiry?type=portfolio", label: "Request Portfolio" },
];

export const FOOTER_LEGAL = [
  { href: "/inquiry#showrooms", label: "Showrooms" },
  { href: "/craft", label: "Craft" },
  { href: "/collections", label: "Collections" },
];

export const SOCIAL_LINKS = [
  { href: "https://www.instagram.com", label: "Instagram", icon: "photo_camera" },
  { href: "https://www.pinterest.com", label: "Pinterest", icon: "image" },
  { href: "https://www.linkedin.com", label: "LinkedIn", icon: "work" },
];

export const SHOWROOMS = [
  {
    city: "New Delhi",
    address: "Mehrauli Heritage Lane, New Delhi 110030",
    directions: "https://maps.google.com/?q=Mehrauli+New+Delhi",
  },
  {
    city: "Bhaktapur Atelier",
    address: "Pottery Square, Bhaktapur, Nepal — by appointment",
  },
  {
    city: "Varanasi Weaving House",
    address: "Loom District, Varanasi, UP 221001 — by appointment",
  },
];

export const ATELIER_DESK = {
  email: "atelier@loomrugs.com",
  phone: "+91 11 4000 1984",
  phoneHref: "tel:+911140001984",
  hours: "Mon – Sat, 10:00 – 18:00 IST",
};
