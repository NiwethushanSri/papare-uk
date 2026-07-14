export const CATEGORY_URL_SLUGS: Record<string, string> = {
  uk_school_sports: "uk-school-sports",
  uk_club_sports: "uk-club-sports",
  sri_lanka_sports: "sri-lanka-sports",
  photography: "photography-news",
  videos: "videos",
  community_events: "community-events",
  papare_corner: "papare-corner",
};

export function dbSlugFromUrl(urlSlug: string) {
  const entry = Object.entries(CATEGORY_URL_SLUGS).find(([, v]) => v === urlSlug);
  return entry?.[0];
}

// "Sport section" style tabs — mirrors a sports site's main nav (Cricket / Rugby / Football...)
// Each one gets a hover dropdown of sport types (see SPORT_OPTIONS below).
export const MAIN_NAV_LINKS = [
  { href: "/category/uk-school-sports", categorySlug: "uk-school-sports", label: "UK School Sports" },
  { href: "/category/uk-club-sports", categorySlug: "uk-club-sports", label: "UK Club Sports" },
  { href: "/category/sri-lanka-sports", categorySlug: "sri-lanka-sports", label: "Sri Lanka Sports" },
];

// Content-type sections — mirrors a sports site's utility bar (Live / Videos / Photos / Stats...)
export const UTILITY_NAV_LINKS = [
  { href: "/fixtures", label: "Fixtures" },
  { href: "/photography", label: "Photography" },
  { href: "/category/videos", label: "Videos" },
  { href: "/category/community-events", label: "Community Events" },
  { href: "/category/papare-corner", label: "Papare Corner" },
];

export const NAV_LINKS = [...MAIN_NAV_LINKS, ...UTILITY_NAV_LINKS];

// Matches the Prisma Sport enum. "other" is intentionally left out of nav dropdowns
// (it's a catch-all tag, not worth a dedicated menu item).
export const SPORT_OPTIONS: { slug: string; label: string }[] = [
  { slug: "cricket", label: "Cricket" },
  { slug: "rugby", label: "Rugby" },
  { slug: "football", label: "Football" },
  { slug: "netball", label: "Netball" },
  { slug: "athletics", label: "Athletics" },
  { slug: "hockey", label: "Hockey" },
  { slug: "basketball", label: "Basketball" },
];

export function sportLabel(slug: string | null | undefined) {
  if (!slug) return null;
  return SPORT_OPTIONS.find((s) => s.slug === slug)?.label ?? "Other";
}
