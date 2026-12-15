/**
 * Project gallery. Items marked `example: true` use example photos (not All-Star jobs) and show an "Example photo"
 * badge. Real job photos come from Tony's uploads: he sends them through elevatedigitalstudios.net/client-files and
 * picks a category (or adds a new one for odd jobs); once approved on elevatedigitalstudios.net/studio/content they
 * appear here under that category within about 5 minutes, with no redeploy. Photos starred there are the "top
 * photos" shown near the top of the home page.
 */

/** This site's gallery on the Elevate feed (same slug as in elevatedigitalstudios.net's lib/gallery-categories.ts). */
const ELEVATE_FEED_URL = "https://elevatedigitalstudios.net/api/gallery/all-star-custom-construction";
/** How long a copy of the feed is reused before checking for new photos, in seconds. */
export const GALLERY_REVALIDATE_SECONDS = 300;
/** Photos shown in the home page's featured section. */
const FEATURED_COUNT = 6;
/** Section for odd jobs (pressure washing, repairs, one-offs). Shown as a gallery filter once it has photos. */
export const MISC_CATEGORY = "Specialty Projects";

export const GALLERY_FILTER_CATEGORIES = [
  "Concrete",
  "Pavers",
  "Masonry",
  "Pergolas",
  "Fire Pits",
  "Decks",
  "Fences",
  "Retaining Walls",
] as const;

/** One of the standard categories above, or one Tony created for odd jobs (e.g. "Miscellaneous"). */
export type GalleryCategory = (typeof GALLERY_FILTER_CATEGORIES)[number] | (string & {});

export type GalleryItem = {
  id: number | string;
  src: string;
  title: string;
  category: GalleryCategory;
  alt: string;
  caption: string;
  /** Optional city or region — helps local context on cards and lightbox */
  location?: string;
  /** Shown in the homepage “Our Work” preview (6 items) */
  featured?: boolean;
  /** Example photo of this type of work, not an All-Star job (shows an "Example photo" badge). */
  example?: boolean;
};

export const galleryItems: GalleryItem[] = [
  {
    id: 1,
    src: "/images/gallery/pavers/pavers-example-1.webp",
    title: "Backyard Paver Patio",
    category: "Pavers",
    alt: "Example photo: Tan and gray brick paver patio behind a Florida home with outdoor furniture",
    caption: "The kind of paver patio we build: tight joints, clean borders, and a base made for Florida rain.",
    example: true,
    featured: true,
  },
  {
    id: 2,
    src: "/images/gallery/concrete/concrete-example-1.webp",
    title: "Concrete Driveway & Sidewalk",
    category: "Concrete",
    alt: "Example photo: Broom-finish concrete driveway and sidewalk in front of a stucco home",
    caption: "Broom-finish concrete with proper slope and control joints, built for daily traffic.",
    example: true,
    featured: true,
  },
  {
    id: 3,
    src: "/images/gallery/pergolas/pergolas-example-1.webp",
    title: "Cedar Pergola Over a Patio",
    category: "Pergolas",
    alt: "Example photo: Cedar wood pergola built over a paver patio",
    caption: "Pergolas sized to your space for shade and an outdoor room feel.",
    example: true,
    featured: true,
  },
  {
    id: 4,
    src: "/images/gallery/fire-pits/fire-pits-example-1.webp",
    title: "Stone Fire Pit Seating Area",
    category: "Fire Pits",
    alt: "Example photo: Round natural stone fire pit with a paver seating area at sunset",
    caption: "Fire pits with seating built around them, ready for Florida evenings.",
    example: true,
    featured: true,
  },
  {
    id: 5,
    src: "/images/gallery/decks/decks-example-1.webp",
    title: "Backyard Wood Deck",
    category: "Decks",
    alt: "Example photo: Wood deck with railing in a Florida backyard",
    caption: "Decks built level and solid, with railings and steps where you need them.",
    example: true,
    featured: true,
  },
  {
    id: 6,
    src: "/images/gallery/fences/fences-example-1.webp",
    title: "Privacy Fence",
    category: "Fences",
    alt: "Example photo: Privacy fence along a backyard property line",
    caption: "Privacy fencing set straight and strong along the property line.",
    example: true,
    featured: true,
  },
  {
    id: 7,
    src: "/images/gallery/masonry/masonry-example-1.webp",
    title: "Stone Masonry Garden Wall",
    category: "Masonry",
    alt: "Example photo: Natural stone masonry garden wall with landscaping",
    caption: "Stone and block masonry that adds structure and curb appeal.",
    example: true,
  },
  {
    id: 8,
    src: "/images/gallery/retaining-walls/retaining-walls-example-1.webp",
    title: "Block Retaining Wall",
    category: "Retaining Walls",
    alt: "Example photo: Segmental block retaining wall holding a sloped yard",
    caption: "Retaining walls that level a slope and handle drainage the right way.",
    example: true,
  },
];

type FeedItem = { id: string; caption: string; added: string; category?: string; featured?: boolean; src: string };

/** Short card title from a caption: its first sentence or clause, or "<Category> Project". */
function titleFrom(caption: string, category: string): string {
  const first = caption.split(/[.:!?\n]| - | – /)[0].trim();
  if (first && first.length <= 60) return first;
  return category === MISC_CATEGORY ? "Specialty Project" : `${category} Project`;
}

/** Tony's approved job photos, newest first, each in the category it was uploaded under. Empty if the feed is down. */
export async function getJobPhotos(): Promise<GalleryItem[]> {
  try {
    const res = await fetch(ELEVATE_FEED_URL, { next: { revalidate: GALLERY_REVALIDATE_SECONDS } });
    if (!res.ok) return [];
    const data = (await res.json()) as { items?: FeedItem[] };
    return (data.items || []).map((i) => {
      const category = i.category?.trim() || MISC_CATEGORY;
      const caption =
        i.caption?.trim() ||
        (category === MISC_CATEGORY
          ? "A specialty project by All-Star Custom Construction in Central Florida."
          : `${category} work by All-Star Custom Construction in Central Florida.`);
      return {
        id: `job-${i.id}`,
        src: i.src,
        title: titleFrom(i.caption || "", category),
        category,
        alt: `${category} project by All-Star Custom Construction${i.caption ? `: ${i.caption}` : ""}`,
        caption,
        featured: Boolean(i.featured),
      };
    });
  } catch {
    return [];
  }
}

/** Every gallery photo: real job photos first (newest first), then the example photos. */
export async function getAllGalleryItems(): Promise<GalleryItem[]> {
  return [...(await getJobPhotos()), ...galleryItems];
}

/** Filter buttons: the standard categories, then any Tony created that have photos (Specialty Projects last). */
export function getGalleryCategories(items: GalleryItem[]): string[] {
  const standard: string[] = [...GALLERY_FILTER_CATEGORIES];
  const extra = [...new Set(items.map((i) => i.category))].filter((c) => !standard.includes(c));
  extra.sort((a, b) => (a === MISC_CATEGORY ? 1 : b === MISC_CATEGORY ? -1 : a.localeCompare(b)));
  return [...standard, ...extra];
}

/**
 * Home page top photos: the job photos starred as top photos; if none are starred yet, the newest job photos;
 * topped up with the featured example photos until there are 6.
 */
export async function getFeaturedGalleryItems(): Promise<GalleryItem[]> {
  const jobs = await getJobPhotos();
  const starred = jobs.filter((i) => i.featured);
  const picks = starred.length ? starred : jobs;
  return [...picks, ...galleryItems.filter((item) => item.featured)].slice(0, FEATURED_COUNT);
}
