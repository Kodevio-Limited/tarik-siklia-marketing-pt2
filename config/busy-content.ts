import cleanClearImg from "@/public/images/busy/clean-clear.png";
import whatMattersImg from "@/public/images/busy/what-matters.png";
import whatLoveImg from "@/public/images/busy/what-love.png";
import hassleImg from "@/public/images/busy/hassle.png";
import { StaticImageData } from "next/image";

export interface BusyCardData {
  id: string;
  title: string;
  description: string;
  image: StaticImageData;
  alt: string;
}

export const BUSY_CONTENT = {
  header: {
    kicker: "Real Life",
    headlineLine1: "Your day is",
    headlineLine2: "already busy",
    subtitleLine1: "You have work. Family. Things to do. Your car",
    subtitleLine2: "shouldn't take another hour of your day",
  },
  cards: [
    {
      id: "clean-car",
      title: "Clean Car, While You Work",
      description:
        "Working from home, deep in a call while your car gets rinsed outside.",
      image: cleanClearImg,
      alt: "Working from home while car gets cleaned",
    },
    {
      id: "what-matters",
      title: "More Time for What Matters",
      description:
        "A parent with two kids in two no time to sit around a wash bay.",
      image: whatMattersImg,
      alt: "Parent playing with kids at home",
    },
    {
      id: "what-love",
      title: "Time for What You Love",
      description:
        "A senior who'd rather spend the afternoon in the garden, not a parking lot.",
      image: whatLoveImg,
      alt: "Senior couple relaxing together",
    },
    {
      id: "hassle-free",
      title: "Car Care Without the Hassle",
      description:
        "Someone with reduced mobility, for whom a car wash queue is a real barrier.",
      image: hassleImg,
      alt: "Hassle free car wash experience",
    },
  ],
} as const;
