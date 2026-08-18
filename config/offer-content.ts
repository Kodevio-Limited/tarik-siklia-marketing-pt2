import offerBg1 from "@/public/images/offer/bg-1.png";
import offerBg2 from "@/public/images/offer/bg-2.png";
import offerBg3 from "@/public/images/offer/bg-3.png";

import trackImg from "@/public/images/offer/track.png";
import paymentImg from "@/public/images/offer/payment.png";
import { StaticImageData } from "next/image";

export interface OfferCardData {
  id: string;
  title: string;
  description: string;
  bgImage?: StaticImageData;
  image?: StaticImageData;
  alt: string;
}

export const OFFER_CONTENT = {
  header: {
    what: "What",
    we: "(We)",
    offer: "Offer",
  },
  cardsRow1: [
    {
      id: "on-demand",
      title: "On-Demand Car Wash",
      description:
        "Book a professional car wash whenever you need it, without visiting a traditional car wash center.",
      bgImage: offerBg1,
      alt: "On-Demand Car Wash",
    },
    {
      id: "flexible-services",
      title: "Flexible Services",
      description:
        "Choose from different packages and customize your service based on your vehicle and cleaning needs.",
      bgImage: offerBg2,
      alt: "Flexible Services",
    },
    {
      id: "smart-pricing",
      title: "Smart Pricing",
      description:
        "Get transparent pricing based on your selected service, vehicle type, dirt level, and travel distance.",
      bgImage: offerBg3,
      alt: "Smart Pricing",
    },
  ],
  cardsRow2: [
    {
      id: "track-provider",
      title: "Track Your provider",
      description:
        "Stay updated with your booking and track your professional washer's arrival in real time.",
      image: trackImg,
      alt: "Track Your Provider Status",
    },
    {
      id: "easy-payments",
      title: "Easy Payments",
      description:
        "Pay securely through the app with a simple, fast, and hassle-free checkout experience.",
      image: paymentImg,
      alt: "Easy Payments Options",
    },
  ],
} as const;
