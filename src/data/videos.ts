import type { Video } from '../lib/types';

/** Pending slots keep the existing video carousel and product relationships.
 * Add confirmed TikTok video URLs and original thumbnails here when supplied.
 * These are not published videos; no clip, thumbnail or engagement is invented.
 */
export const videos: Video[] = [
  {
    id: 'jmcy-push-type-video',
    caption: 'JMCY Push-Type Lipstick — video pending',
    thumbnail: '',
    tiktokUrl: '',
    relatedProductIds: ['jmcy-push-type-lipstick'],
  },
  {
    id: 'teashell-cream-video',
    caption: 'Teashell Brightening Skin Essence Cream — video pending',
    thumbnail: '',
    tiktokUrl: '',
    relatedProductIds: ['teashell-brightening-skin-essence-cream'],
  },
  {
    id: 'fresh-sanrio-mist-video',
    caption: 'Fresh Sanrio Milk & Marshmallow Fragrance Mist — video pending',
    thumbnail: '',
    tiktokUrl: '',
    relatedProductIds: ['fresh-sanrio-milk-marshmallow-fragrance-mist'],
  },
];
