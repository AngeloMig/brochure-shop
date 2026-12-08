/**
 * What each key ingredient does, shown as one muted line when a shopper hovers
 * or taps its tag in the quick view. General, widely accepted cosmetic roles
 * only: gentle wording ("helps", "the look of"), no medical or product claims.
 * Keys match the strings in `ingredients` in src/data/products.ts.
 */
export const ingredientNotes: Record<string, string> = {
  Niacinamide: 'Helps even out skin tone and smooth the look of pores.',
  'Pro-Vitamin B5': 'Draws in moisture and helps calm dry skin.',
  'Ceramide NP': 'Supports the skin barrier to help lock in moisture.',
  Peptides: 'Help skin look smoother and firmer.',
  Collagen: 'Helps skin hold moisture for a plumper look.',
  Caffeine: 'Helps reduce the look of puffiness.',
  'Centella Asiatica': 'Helps calm and soothe skin.',
  Tsubaki: 'Camellia oil that softens and nourishes.',
  Elastin: 'Helps skin feel soft and supple.',
  'Vitamin E': 'An antioxidant that nourishes and helps protect skin.',
  'Collagen Peptide': 'Helps skin hold moisture and feel smooth.',
};

/** What each fragrance note brings, for the same hover/tap line ("Scent notes"). */
export const scentNoteNotes: Record<string, string> = {
  'Frothy milk': 'Soft, creamy and comforting.',
  'Creamy chocolate': 'Rich, warm sweetness.',
  Coconut: 'A light, tropical touch.',
  'Fluffy marshmallow': 'Sugary, soft and cozy.',
};
