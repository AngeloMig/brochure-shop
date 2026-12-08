import type { Product } from '../lib/types';
import { products } from './products';

/**
 * Collection pages (/collections/<slug>/) and the Collections menu.
 * A collection gathers one or more catalog categories. One with no products
 * yet shows a friendly "coming soon" page, so it can be announced early:
 * add products with that category in catalog.json and they appear here.
 */
export interface Collection {
  slug: string;
  name: string;
  /** Catalog categories included (must match `category` in catalog.json). */
  categories: string[];
  intro: string;
  /** Shown while the collection is empty. */
  soon?: string;
}

export const collections: Collection[] = [
  {
    slug: 'skincare',
    name: 'Skincare',
    categories: ['Skincare'],
    intro: 'Ampoules, creams, eye care and sunscreen for your morning and evening ritual.',
  },
  {
    slug: 'makeup',
    name: 'Makeup',
    categories: ['Makeup'],
    intro: 'Lip color, brows and a setting spray to keep it all in place.',
  },
  {
    slug: 'fragrance',
    name: 'Fragrance',
    categories: ['Fragrance'],
    intro: 'Body mists and scents for an everyday refresh.',
  },
  {
    slug: 'body-care',
    name: 'Body Care',
    categories: ['Body Care'],
    intro: 'Lotions, body washes and soaps for head-to-toe care.',
    soon: 'Body lotions, washes and soaps are on their way. Follow on TikTok to see them first.',
  },
  {
    slug: 'personal-care',
    name: 'Personal Care',
    categories: ['Personal Care'],
    intro: 'Everyday personal care essentials.',
  },
];

export const productsIn = (c: Collection): Product[] => products.filter((p) => c.categories.includes(p.category));
/** Distinct product types in a collection, in first-seen order. */
export const typesIn = (c: Collection): string[] => [...new Set(productsIn(c).map((p) => p.type).filter(Boolean) as string[])];
