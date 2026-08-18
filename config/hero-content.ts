export const HERO_CONTENT = {
  brand: "Rince",
  headingPrefix: "Your time is ",
  headingHighlight: "yours",
  subheading: "Book your car wash in just 3 clicks. We come to you, wherever you are.",
  ctaText: "Download Now",
  assets: {
    heroBg: "/images/hero/hero-bg.jpg",
    mobilesMockup: "/images/hero/mobiles.jpg",
    whiteFogShadow: "/images/hero/hero-down-white-shadow.jpg",
  },
} as const;

export type HeroContent = typeof HERO_CONTENT;
