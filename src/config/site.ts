/**
 * Brand, copy and links — edit this file to make the site yours.
 * Products live in src/data/products.ts, videos in src/data/videos.ts.
 */
export const site = {
  /** Shown as the wordmark in the header and footer. */
  brandName: 'BÉLORA',
  /** Browser tab + search result title. */
  title: 'BÉLORA — The Beauty Ritual | Makeup, skincare & fragrance finds',
  description:
    'BÉLORA The Beauty Ritual: a curated collection of makeup, skincare, personal care and fragrance essentials, with prices in PHP. Shop each find on TikTok Shop.',

  /** Your TikTok handle without the @, and your profile URL. Leave the URL empty to hide profile links. */
  tiktokHandle: 'minaaaaaaaa001',
  tiktokProfileUrl: 'https://www.tiktok.com/@minaaaaaaaa001',

  /**
   * Business contact — shown in the footer. A value that still contains "X"
   * (numbers) or "yourdomain" (email) shows as plain text instead of a link.
   */
  contact: {
    heading: 'For business, please contact',
    text: 'Brand collaborations, product seeding and partnerships.',
    // Written with the +63 country code so WhatsApp and Viber links open the right chat.
    whatsapp: '+63 968 618 5349',
    viber: '+63 968 618 5349',
    email: 'beamiguel825@gmail.com',
  },

  /** Shows a slim "demo content" notice at the top of the page. Set to false once your real content is in. */
  demoMode: false,

  /**
   * Prices are stored in US dollars. Visitors can switch to Philippine pesos;
   * PHP amounts are converted with this rate and shown as approximate.
   */
  currency: {
    /** Prices show in PHP only; the USD/PHP switch was removed from the live site. */
    default: 'PHP' as 'USD' | 'PHP',
    usdToPhp: 58, // update to the current rate
  },

  /**
   * Click tracking with Plausible (https://plausible.io). Add the domain you
   * registered there, e.g. 'bea.example.com', to start counting TikTok clicks,
   * video plays, quick views and shares. Empty = tracking off.
   */
  analytics: {
    plausibleDomain: '',
  },

  /** Image used when the site is shared on social media (1200×630 works best). */
  shareImage: '/images/belora/hero/approved-product-arrangement-gold.webp',

  hero: {
    /**
     * Approved product arrangement from the BÉLORA Vol. 01 cover: SKIN1004
     * Centella Ampoule, Teashell cream, JMCY lip color and Barefaced sunscreen
     * on a beige stone platform with a pencil sampaguita. Text-free, on white;
     * the headline and buttons are live HTML. The -gold copy adds gold stamens
     * and leaf pattern to the sampaguita (scripts/gold-sampaguita.mjs).
     */
    image: '/images/belora/hero/approved-product-arrangement-gold.webp',
    fallbackImage: '/images/hero-placeholder.svg',
    imageAlt: 'SKIN1004 Centella Ampoule, Teashell Brightening Cream, JMCY Velvet Matte Lip Color and Barefaced Sunkissed Sunscreen on a beige stone platform beneath a pencil sampaguita sprig with gold leaves',
    imagePosition: '50% 50%',
    eyebrow: 'BÉLORA · Beauty Guide · Vol. 01',
    headline: 'The Beauty Ritual',
    intro:
      'A curated collection of makeup, skincare & fragrance for your everyday essentials. Tap any find for a closer look, then shop it on TikTok.',
    primaryLabel: 'Explore the collection',
    secondaryLabel: 'Watch my TikToks',
  },

  featured: {
    heading: 'Top picks right now',
    text: 'A short list of standout finds. Every link goes straight to the product on TikTok Shop, where you can check the latest price.',
  },

  /** Editorial feature: one product next to a large lifestyle photo. */
  spotlight: {
    productId: 'teashell-brightening-cream',
    eyebrow: 'Find of the month',
    heading: 'An everyday beauty ritual',
    text: 'Teashell Niacinamide Brightening Skin Essence Cream brings niacinamide, pro-vitamin B5 and ceramide NP into your daily routine — morning and night.',
    /** Single closed jar, background removed (scripts/prepare-belora-assets.mjs). */
    image: '/images/belora/spotlight/teashell-single-jar.webp',
    imageAlt: 'Teashell Niacinamide Brightening Skin Essence Cream in a closed amber jar with a black lid',
    imagePosition: '50% 50%',
  },

  allFinds: {
    heading: 'All finds',
    text: 'The full Vol. 01 collection — makeup, skincare, personal care and fragrance. Search or filter, then tap a find for details and its TikTok Shop link.',
  },

  videos: {
    heading: 'Watch on TikTok',
    text: 'Product videos will appear here once their TikTok links are confirmed. Follow along on TikTok for more.',
  },

  about: {
    eyebrow: 'About BÉLORA',
    /** The big statement that appears over your photo. */
    statement: 'Small finds for everyday routines — shared on TikTok, gathered here.',
    /** Your intro, in your own voice — edit freely. */
    paragraphs: [
      'BÉLORA is curated by bea. I share beauty finds on TikTok — makeup, skincare, personal care and fragrance. This page keeps my product picks in one place, so you don’t have to scroll back to find a link.',
    ],
    /** Your photo — it opens out to fill the screen as visitors scroll. */
    /** Pencil sampaguita from the brochure with gold stamens and leaves, on a soft beige-white panel (as on brochure page 14). */
    image: '/images/belora/illustrations/sampaguita-pencil-gold.webp',
    imageAlt: 'Pencil illustration of a sampaguita sprig in bloom, with gold leaves and stamens',
    /** Four product cutouts that sit either side of the centre panel (left to right). */
    tiles: [
      '/images/products/jmcy-velvet-matte-lip-color.webp',
      '/images/products/skin1004-centella-ampoule.webp',
      '/images/products/barefaced-sunkissed-sunscreen.webp',
      '/images/products/fresh-sanrio-milk-marshmallow.webp',
    ],
  },

  faq: {
    heading: 'How buying works',
    text: 'Everything you need to know before you tap through to TikTok.',
    items: [
      {
        q: 'Where do I buy?',
        a: 'Every “View on TikTok” button opens the product on TikTok Shop. You check the price, pay and track your order there — this site doesn’t sell anything itself.',
      },
      {
        q: 'Is the price here the final price?',
        a: 'Prices are shown in PHP as a guide. Prices, stock and promotions — including the Organic Skin Japan Buy 1 Get 1 — can change on TikTok Shop, so the final price is always the one on the product page there.',
      },
      {
        q: 'Who ships my order and handles returns?',
        a: 'The seller on TikTok Shop. Delivery, returns and refunds follow TikTok Shop’s policies and the seller’s terms shown on the product page.',
      },
      {
        q: 'Do you earn from these links?',
        a: 'Some links are affiliate links. I may earn a commission if you purchase through them.',
      },
      {
        q: 'Does this site use cookies?',
        a: 'This site doesn’t set cookies. TikTok videos only load when you tap play, and TikTok and TikTok Shop may set their own cookies once you open them there.',
      },
    ],
  },

  disclosure:
    'Some links are affiliate links. I may earn a commission if you purchase through them, at no extra cost to you.',
  /** Shown with the disclosure in the footer and under the product grid. */
  pricingNotice:
    'Prices are in PHP and were correct when listed. Prices, promotions and availability may change; the final price is the one on TikTok Shop.',

  /** "#section" links scroll on the home page and lead back to it from other pages. */
  nav: [
    { label: 'All Finds', href: '#all-finds' },
    { label: 'Collections', href: '/collections/' },
    { label: 'Skin Quiz', href: '/skin-quiz/' },
    { label: 'About', href: '#about' },
  ],

  /** Extra links shown only in the footer's Explore list. */
  footerNav: [
    { label: 'Featured', href: '#featured' },
    { label: 'Videos', href: '#videos' },
    { label: 'How buying works', href: '#faq' },
    { label: 'Disclosure & privacy', href: '/disclosure/' },
  ],
};

export type Site = typeof site;
