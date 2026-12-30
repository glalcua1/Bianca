export const MEDIA_SEO = {
  title: "Media | Bianca Diamonds",
  description:
    "Press, events, and editorial coverage celebrating Bianca Diamonds — Retail Jeweller India on the Mercedes-Benz Fashion Show partnership, house films, Cannes moments, and the featured podcast on lab-grown diamonds.",
};

export type MediaPressImage = {
  /** Still image, or poster when `videoSrc` is set */
  src: string;
  alt: string;
  caption?: string;
  /** Carousel slide frame — defaults to portrait */
  frame?: "portrait" | "wide" | "square";
  /** Centre the slide within the gilt card (wide article screenshots) */
  centerInCard?: boolean;
  /** Optional self-hosted MP4 — poster uses `src` */
  videoSrc?: string;
};

export type MediaPressLink = {
  href: string;
  label: string;
};

export type MediaPressItem = {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  /** Carousel slides — original first, then alternate views */
  images: MediaPressImage[];
  source: string;
  date?: string;
  primaryLink: MediaPressLink;
  secondaryLink?: MediaPressLink;
  /** Centre the image carousel within the press card column */
  centerCarousel?: boolean;
};

export const MEDIA_PRESS_ITEMS: MediaPressItem[] = [
  {
    id: "retail-jeweller-india-mercedes-benz-2026",
    eyebrow: "Retail Jeweller India · Exclusive",
    title:
      "Bianca Diamonds taps Mercedes-Benz fashion platform to build brand visibility, aid discovery",
    body: "Retail Jeweller India Exclusive covers how Gurugram-based Bianca Diamonds — the nine-month-old lab-grown diamond house founded by Shweta Lal — served as exclusive jewellery partner for the Mercedes-Benz Fashion Show at Mercedes-Benz Studio, Gurugram. The feature highlights design-led styling across three designer collections, experiential brand-building, and an early business lead from an attendee the day after the show.",
    images: [
      {
        src: "/media/retail-jeweller-india-bianca-mercedes-benz-2026.jpg",
        alt: "Retail Jeweller India Instagram feature — Bianca Diamonds taps Mercedes-Benz fashion platform to build brand visibility, aid discovery",
        caption: "Retail Jeweller India · Instagram",
        frame: "portrait",
        centerInCard: true,
      },
      {
        src: "/media/retail-jeweller-india-bianca-mercedes-styling.jpg",
        alt: "Emerald and diamond jewellery styling for the Mercedes-Benz Fashion Show — Bianca Diamonds",
        caption: "Fashion show styling",
        frame: "portrait",
      },
      {
        src: "/media/retail-jeweller-india-bianca-mercedes-studio.jpg",
        alt: "Bianca Diamonds emerald suite at Mercedes-Benz Studio, Gurugram",
        caption: "Mercedes-Benz Studio",
        frame: "portrait",
      },
    ],
    centerCarousel: true,
    source: "Retail Jeweller India",
    date: "29 December 2026",
    primaryLink: {
      href: "https://retailjewellerindia.com/bianca-diamonds-taps-mercedes-benz-fashion-platform-to-build-brand-visibility-aid-discovery/",
      label: "Read full article on Retail Jeweller India",
    },
    secondaryLink: {
      href: "https://www.instagram.com/p/DhhwsEKlYLx/",
      label: "View on Instagram",
    },
  },
  {
    id: "mercedes-benz-fashion-show-2026",
    eyebrow: "Mercedes-Benz · Fashion Show",
    title: "Bianca Diamonds × Mercedes-Benz Fashion Show",
    body: "Bianca Diamonds was jewellery partner for the Mercedes-Benz Fashion Show — dressing costume designers and runway looks in certified lab-grown diamond high jewellery. Behind-the-scenes film from @bianca.diamonds captures fittings and emerald-and-diamond suites in motion; creator coverage from Mercedes-Benz Studio follows the house as it turns heads on the luxury runway.",
    images: [
      {
        src: "/media/mercedes-benz-fashion-show/bianca-diamonds-mercedes-benz-fashion-show-partner-poster.jpg",
        alt: "Behind the scenes — model finishing Bianca Diamonds emerald and diamond jewellery for the Mercedes-Benz Fashion Show",
        caption: "House reel — jewellery partner",
        frame: "portrait",
        videoSrc:
          "/media/mercedes-benz-fashion-show/bianca-diamonds-mercedes-benz-fashion-show-partner.mp4",
      },
      {
        src: "/media/mercedes-benz-fashion-show/bianca-diamonds-mercedes-benz-studio-exterior-poster.jpg",
        alt: "Mercedes-Benz Studio exterior with Bianca Diamonds branding for the fashion show collaboration",
        caption: "Studio coverage reel",
        frame: "portrait",
        videoSrc:
          "/media/mercedes-benz-fashion-show/bianca-diamonds-mercedes-benz-studio-coverage.mp4",
      },
      {
        src: "/media/mercedes-benz-fashion-show/bianca-diamonds-mercedes-benz-emerald-styling.jpg",
        alt: "Styling moment — emerald chandelier earrings and diamond necklace at the Mercedes-Benz Fashion Show",
        caption: "Emerald suite — styling",
        frame: "portrait",
      },
      {
        src: "/media/mercedes-benz-fashion-show/bianca-diamonds-mercedes-benz-studio-emerald-gown.jpg",
        alt: "Bianca Diamonds emerald and diamond jewellery worn with a forest-green gown at Mercedes-Benz Studio",
        caption: "Mercedes-Benz Studio",
        frame: "portrait",
      },
      {
        src: "/media/mercedes-benz-fashion-show/bianca-diamonds-mercedes-benz-model-earrings.jpg",
        alt: "Close-up of Bianca Diamonds emerald pendant necklace and earrings being fitted before the fashion show",
        caption: "Fitting — emerald pendant",
        frame: "portrait",
      },
    ],
    centerCarousel: true,
    source: "Instagram · @bianca.diamonds",
    date: "1 December 2026",
    primaryLink: {
      href: "https://www.instagram.com/reel/DgaaX0TAqmS/",
      label: "Watch house reel on Instagram",
    },
    secondaryLink: {
      href: "https://www.instagram.com/reel/DgaxDkcTs8a/",
      label: "Watch studio coverage",
    },
  },
  {
    id: "parag-human-foundation-inspiring-women-2026",
    eyebrow: "Live Hindustan · Press",
    title:
      "Shweta Lal Honoured with the Inspiring Women Award 2026",
    body: "Shweta Lal, Founder of Bianca Diamonds, was honoured with the Inspiring Women Award 2026 by Parag Human Foundation Trust at the Constitution Club of India — among forty women recognised for outstanding contributions across fields. Live Hindustan covered the ceremony, where personality development coaches Dr Rita Gangwani and Dr Swarnalata Sharma were chief guests. Foundation founder Dr Garima Singh noted that the Trust has celebrated this honour for women for nine consecutive years, recognising excellence and inspiring change.",
    images: [
      {
        src: "/media/parag-human-foundation-inspiring-women-award-2026.jpg",
        alt: "Shweta Lal, Founder of Bianca Diamonds, receiving the Inspiring Women Award 2026 from Parag Human Foundation Trust",
        caption: "Inspiring Women Award 2026 — stage honour",
        frame: "square",
      },
      {
        src: "/media/parag-human-foundation-live-hindustan-2026.jpg",
        alt: "Live Hindustan coverage — Parag Human Foundation Trust Inspiring Women Award 2026",
        caption: "Live Hindustan article",
        frame: "wide",
        centerInCard: true,
      },
    ],
    centerCarousel: true,
    source: "Live Hindustan",
    date: "22 November 2026",
    primaryLink: {
      href: "https://www.livehindustan.com/blog/editorial-news/parag-human-foundation-trust-honored-women-201795371385542.html",
      label: "Read full article on Live Hindustan",
    },
    secondaryLink: {
      href: "https://www.instagram.com/p/DgFAFxIGLKq/?img_index=1",
      label: "View on Instagram",
    },
  },
  {
    id: "dainik-jagran-moradabad",
    eyebrow: "Dainik Jagran · Moradabad",
    title: "Shweta’s Bianca Brings Sparkle to the Film Festival",
    body: "Dainik Jagran Moradabad celebrated Shweta Lal of Madhubani Colony — who took her women-led house, Bianca Diamonds, to the Cannes Film Festival 2026 red carpet within ninety days of launch. Actress Manya Pathak wore the brand’s lab-grown diamond jewellery on the Croisette, framing Indian design, modern luxury, and sustainable craft for a national audience.",
    images: [
      {
        src: "/media/dainik-jagran-moradabad-2026.jpg",
        alt: "Dainik Jagran Moradabad press clipping — Shweta Lal and Bianca Diamonds at Cannes 2026",
        caption: "Dainik Jagran — Moradabad edition",
        frame: "portrait",
      },
    ],
    source: "Dainik Jagran Moradabad",
    date: "8 June 2026",
    primaryLink: {
      href: "https://www.instagram.com/p/DZUcXlwg7Yg/",
      label: "View on Instagram",
    },
  },
  {
    id: "news-india-11-manya",
    eyebrow: "News India 11 · Instagram",
    title: "Bianca Diamonds on the World Stage",
    body: "Manya adorned exquisite jewellery by Bianca Diamonds, a woman-led startup just three months old. Her appearance provided the emerging brand with valuable international exposure, highlighting the rise of women-driven entrepreneurship on global platforms.",
    images: [
      {
        src: "/media/manya-instagram.jpg",
        alt: "Manya wearing Bianca Diamonds lab-grown diamond jewellery — News India 11",
        caption: "Original post",
        frame: "portrait",
      },
    ],
    source: "News India 11",
    date: "2026",
    primaryLink: {
      href: "https://www.instagram.com/news_india_11/p/DY9Wi9YkSKq/",
      label: "View on Instagram",
    },
  },
  {
    id: "ipopdiaries-cannes",
    eyebrow: "iPop Diaries · Instagram",
    title: "Cannes Red Carpet — Editorial Feature",
    body: "iPop Diaries spotlighted Bianca Diamonds on the Cannes red carpet — framing the house's high jewellery against premiere lights and global press. A distinct editorial voice celebrating Indian luxury on one of the world's most watched stages.",
    images: [
      {
        src: "/media/ipop.jpg",
        alt: "Manya in Bianca Diamonds at Cannes — iPop Diaries editorial feature",
        caption: "Carousel feature",
        frame: "portrait",
      },
    ],
    source: "iPop Diaries",
    date: "2026",
    primaryLink: {
      href: "https://www.instagram.com/ipopdiaries/p/DYpRgAqia4L/?img_index=3",
      label: "View on Instagram",
    },
  },
  {
    id: "hindustan-cannes",
    eyebrow: "Live Hindustan · Press",
    title: "Cannes 2026 — A Journey of Inspiration",
    body: "Shweta Lal brought her startup Bianca Diamonds to the Cannes Film Festival 2026 red carpet within just three months — with actress Manya Pathak presenting the house's diamond necklaces, earrings, and bracelets to global acclaim. The coverage celebrates women-led Indian luxury and lab-grown brilliance reaching an international audience.",
    images: [
      {
        src: "/media/hindustan-cannes-2026.jpg",
        alt: "Live Hindustan article on Shweta Lal and Bianca Diamonds at Cannes 2026",
        caption: "Live Hindustan article",
        frame: "wide",
        centerInCard: true,
      },
      {
        src: "/media/hindustan.JPG",
        alt: "Live Hindustan coverage — Shweta Lal and Bianca Diamonds at Cannes 2026",
        caption: "Live Hindustan — full coverage",
        frame: "wide",
      },
    ],
    centerCarousel: true,
    source: "Live Hindustan",
    date: "27 May 2026",
    primaryLink: {
      href: "https://livehindustan.com/uttar-pradesh/moradabad/story-shweta-lal-s-diamond-jewelry-shines-at-cannes-2026-a-journey-of-inspiration-201779865299861.html",
      label: "Read full article on Live Hindustan",
    },
    secondaryLink: {
      href: "https://www.instagram.com/bianca.diamonds/p/DY2BvywAfdl/",
      label: "View on @bianca.diamonds",
    },
  },
];

export const MEDIA_BRAND_STATEMENT = {
  headline: "In the Press",
  subhead:
    "Bianca Diamonds is defining a new chapter for lab-grown fine jewellery — IGI-certified stones, atelier craft, and a women-led house recognised on fashion stages, red carpets, and in national media.",
  pillars: [
    {
      title: "Best in Lab-Grown Brilliance",
      description:
        "The same fire, clarity, and permanence as mined diamonds — responsibly grown and finished by hand.",
    },
    {
      title: "Women-Led Luxury",
      description:
        "Founded and led from Delhi to Cannes — proof that modern Indian maisons belong on the world stage.",
    },
    {
      title: "Global Recognition",
      description:
        "From Mercedes-Benz Fashion Show partnerships and the Croisette to national press — quiet craft, visible impact.",
    },
  ],
};
