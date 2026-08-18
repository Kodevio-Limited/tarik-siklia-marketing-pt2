import bg1 from "@/public/images/works/bg-1.png";
import bg2 from "@/public/images/works/bg-2.png";
import bg3 from "@/public/images/works/bg-3.png";

import chooseServiceImg from "@/public/images/works/choose-service.png";
import bookServiceImg from "@/public/images/works/book-service.png";
import relaxImg from "@/public/images/works/relax.png";
import { StaticImageData } from "next/image";

export interface WorksCardItem {
  id: string;
  step: string;
  title: string;
  description: string;
  bgImage: StaticImageData;
  contentImage: StaticImageData;
  alt: string;
  isRelaxCard?: boolean;
}

export const WORKS_CONTENT = {
  header: {
    how: "How",
    brand: "(RINCE)",
    works: "Works",
  },
  steps: [
    {
      id: "step-1",
      step: "01",
      title: "Choose Your Service",
      description: "Pick the service that suits your car",
      bgImage: bg1,
      contentImage: chooseServiceImg,
      alt: "Choose Your Service",
      isRelaxCard: false,
    },
    {
      id: "step-2",
      step: "02",
      title: "Book Your Service",
      description: "Choose where and when you want us to come.",
      bgImage: bg2,
      contentImage: bookServiceImg,
      alt: "Book Your Service",
      isRelaxCard: false,
    },
    {
      id: "step-3",
      step: "03",
      title: "Relax",
      description: "We take care of your car while you keep doing your thing.",
      bgImage: bg3,
      contentImage: relaxImg,
      alt: "Relax",
      isRelaxCard: true,
    },
  ],
} as const;
