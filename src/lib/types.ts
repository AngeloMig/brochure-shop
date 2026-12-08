/** Line icons drawn in the quick view, matching the brochure's icon style. */
export type IconName =
  | 'drop' | 'sparkle' | 'shield' | 'leaf' | 'lips' | 'layers' | 'clock' | 'eye' | 'sun'
  | 'cloud' | 'bottle' | 'spray' | 'face' | 'brush' | 'brow' | 'check' | 'alert' | 'feather';

/** A brochure-style benefit: icon + short label. */
export interface Benefit {
  icon: IconName;
  label: string;
}
/** One how-to-use step. */
export interface Step {
  icon: IconName;
  text: string;
}
/** When to use, e.g. { when: 'AM / PM', text: 'After serum, apply to skin.' } */
export interface Timing {
  when: 'AM' | 'PM' | 'AM / PM';
  text: string;
}

export interface Product {
  /** Unique, URL-safe id. Used for quick-view share links (#find-<id>). */
  id: string;
  name: string;
  brand: string;
  /** Must match one of the names in `categories` (src/data/products.ts). */
  category: string;
  /** One short sentence: why you recommend it. */
  description: string;
  /** null = not stated in the brochure; the quick view omits that block. */
  benefits: Benefit[] | null;
  howToUse: Step[] | null;
  whenToUse: Timing[] | null;
  size: string | null;
  variant: string | null;
  /** Exact price in Philippine pesos, e.g. 899 — shown as-is (preferred). */
  pricePhp?: number;
  /** Price in US dollars, e.g. 14.99 — used if there's no pricePhp. Omit both = "Check price on TikTok". */
  price?: number;
  /** Local path (e.g. "/images/products/mug.jpg") or full https URL. Empty = placeholder panel. */
  image: string;
  imageAlt?: string;
  /** Shown if `image` is missing or fails to load. */
  imageFallback?: string;
  /** Extra images shown in the quick view's arrows. */
  gallery?: string[];
  /** Your TikTok Shop affiliate link, pasted exactly as TikTok gives it. Empty = "Link coming soon". */
  affiliateUrl: string;
  /** Promotion that applies to this product only, e.g. "Buy 1 Get 1 (2 x 60 ml)". */
  offer?: string | null;
  /** Short line under the price saying what the price buys, e.g. "One 88 ml bottle". */
  priceNote?: string | null;
  /** Key ingredients as named in the brochure copy or on the label. null = row hidden. */
  ingredients?: string[] | null;
  /** What kind of product it is, e.g. "Serum & ampoule", "Lips". Groups finds inside a collection. */
  type?: string;
  /** Fragrance notes as the brand describes them (shown instead of ingredients). null = row hidden. */
  scentNotes?: string[] | null;
  /** Skin concerns stated on the product label only, never inferred. null = row hidden. */
  goodFor?: string[] | null;
  /** Another find to suggest in the quick view, with a short reason. null = row hidden. */
  pairsWith?: { id: string; note: string } | null;
  /**
   * false = the affiliate link may open a different variant than the one shown.
   * The build warns and the quick view asks shoppers to confirm the variant.
   */
  affiliateVariantVerified?: boolean | null;
  featured?: boolean;
  /** Lower numbers appear first in Top Picks. */
  featuredOrder?: number;
  /** Optional editorial tag, e.g. "Creator's Pick". */
  badge?: string;
  relatedVideoIds?: string[];
}

export interface Video {
  id: string;
  caption: string;
  /** Vertical (9:16) image. Local path or https URL. */
  thumbnail: string;
  /** Full TikTok video URL, e.g. https://www.tiktok.com/@handle/video/1234567890123456789 */
  tiktokUrl: string;
  relatedProductIds?: string[];
}
