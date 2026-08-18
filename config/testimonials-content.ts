export interface TestimonialItem {
  id: string;
  avatarIndex: 1 | 2 | 3 | 4;
  quote: string;
  name: string;
  role: string;
}

export const TESTIMONIALS_CONTENT = {
  header: {
    kicker: "Trusted By Clients",
    headlineLine1: "Confidence Built",
    headlineLine2: "Through Discreet Results",
    subtitleLine1: "Every case we handle is delivered with",
    subtitleLine2: "precision, confidentiality, and outcomes that",
    subtitleLine3: "speak for themselves.",
  },
  items: [
    {
      id: "testimonial-1",
      avatarIndex: 1,
      quote:
        '"They operate entirely in the shadows deliver blinding clarity. Their handling of our internal espionage issue was swift, silent, and saved us millions."',
      name: "Sophia Turner",
      role: "Corporate Sector",
    },
    {
      id: "testimonial-2",
      avatarIndex: 2,
      quote:
        '"They operate entirely in the shadows deliver blinding clarity. Their handling of our internal espionage issue was swift, silent, and saved us millions."',
      name: "Sophia Turner",
      role: "Corporate Sector",
    },
    {
      id: "testimonial-3",
      avatarIndex: 3,
      quote:
        '"They operate entirely in the shadows deliver blinding clarity. Their handling of our internal espionage issue was swift, silent, and saved us millions."',
      name: "Sophia Turner",
      role: "Corporate Sector",
    },
    {
      id: "testimonial-4",
      avatarIndex: 4,
      quote:
        '"They operate entirely in the shadows deliver blinding clarity. Their handling of our internal espionage issue was swift, silent, and saved us millions."',
      name: "Sophia Turner",
      role: "Corporate Sector",
    },
  ],
} as const;
