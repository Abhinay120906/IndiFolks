/**
 * Documentary stock photographs of real Indian performances and crafts.
 * All photos were checked on their individual Unsplash pages and marked
 * "Free to use under the Unsplash License" (2026-12-02).
 *
 * These photographs are EDITORIAL ILLUSTRATIONS of cultural traditions.
 * Never present a stock subject as a signed-up IndiFolks artist, a partner,
 * a verified seller, or as someone endorsing this project.
 */
export type HeritagePhotograph = {
  src: string;
  alt: string;
  subject: string;
  photographer: string;
  source: string;
};

const unsplash = (id: string, width=1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;

export const HERITAGE_PHOTOS: Record<string, HeritagePhotograph> = {
  bihu: {
    src: unsplash("photo-1759738093180-aa603b03fc7d",1600),
    alt: "Two women performing Bihu dance in traditional Assamese attire",
    subject: "Bihu dance, Majuli, Assam",
    photographer: "Rohit Dey",
    source: "https://unsplash.com/photos/two-women-in-traditional-attire-performing-a-dance-bis5fXDR1VA"
  },
  bharatanatyam: {
    src: unsplash("photo-1746983047239-cb817eba7d05"),
    alt: "Indian classical dancers performing Bharatanatyam in traditional dress on stage",
    subject: "Bharatanatyam performance",
    photographer: "JP Sheard",
    source: "https://unsplash.com/photos/two-indian-dancers-in-traditional-costumes-perform-DwBAGk8xe1E"
  },
  rajasthan: {
    src: unsplash("photo-1757451631936-a4d7a51954c0"),
    alt: "Rajasthani folk dancer balancing pots during a performance in Jaisalmer",
    subject: "Folk dance, Jaisalmer, Rajasthan",
    photographer: "Div Pithadia",
    source: "https://unsplash.com/photos/woman-balances-pots-on-head-while-dancing-at-night-wzX3045-1Wk"
  },
  baul: {
    src: unsplash("photo-1742483377692-a197c936e6db"),
    alt: "Baul folk musician playing a traditional string instrument in West Bengal",
    subject: "Baul music, Shantiniketan, West Bengal",
    photographer: "Ratul Pal",
    source: "https://unsplash.com/photos/a-musician-plays-a-traditional-string-instrument-Yin4qT2eDl4"
  },
  tabla: {
    src: unsplash("photo-1568219656418-15c329312bf1"),
    alt: "Close-up of a musician playing an Indian tabla drum",
    subject: "Indian tabla performance",
    photographer: "Ricky Singh",
    source: "https://unsplash.com/photos/a-close-up-of-a-person-playing-a-musical-instrument-rTikKt6ir5g"
  },
  puppets: {
    src: unsplash("photo-1773165139591-1875268a7ad9"),
    alt: "Colourful handcrafted Kathputli puppets hanging in a Jaipur market",
    subject: "Kathputli puppetry, Jaipur, Rajasthan",
    photographer: "Karan Bipate",
    source: "https://unsplash.com/photos/colorful-traditional-indian-puppets-displayed-on-a-patterned-background-xzkeqp94tm8"
  },
  pottery: {
    src: unsplash("photo-1633112046092-a161d99563d1"),
    alt: "Indian potter shaping a clay vessel on a spinning wheel in Karnataka",
    subject: "Pottery, Hubli, Karnataka",
    photographer: "Manoj Kulkarni",
    source: "https://unsplash.com/photos/a-person-making-a-vase-on-a-potters-wheel-WsCbZNBQEjk"
  },
  kathakali: {
    src: unsplash("photo-1783068235740-3b3b0facc9cb"),
    alt: "Kathakali performer wearing traditional elaborate makeup and costume in Kochi, Kerala",
    subject: "Kathakali dance-drama, Kochi, Kerala",
    photographer: "Gurth Bramall",
    source: "https://unsplash.com/photos/traditional-kathakali-dancer-in-elaborate-costume-and-green-facial-makeup-5BTUUKns6X8"
  }
};

export const HERITAGE_BY_CATEGORY: Record<string, HeritagePhotograph> = {
  "Classical Dance": HERITAGE_PHOTOS.bharatanatyam,
  "Folk Dance": HERITAGE_PHOTOS.rajasthan,
  "Folk Music": HERITAGE_PHOTOS.baul,
  "Instrumentalists": HERITAGE_PHOTOS.tabla,
  "Theatre & Puppetry": HERITAGE_PHOTOS.puppets,
  "Traditional Arts": HERITAGE_PHOTOS.pottery
};
export const imageForArtCategory = (category?:string) =>
  HERITAGE_BY_CATEGORY[category || ""] || HERITAGE_PHOTOS.pottery;
export const HERITAGE_BY_STATE: Record<string, HeritagePhotograph> = {
  "Assam": HERITAGE_PHOTOS.bihu,
  "Rajasthan": HERITAGE_PHOTOS.rajasthan,
  "West Bengal": HERITAGE_PHOTOS.baul,
  "Kerala": HERITAGE_PHOTOS.kathakali,
  "Tamil Nadu": HERITAGE_PHOTOS.bharatanatyam,
  "Karnataka": HERITAGE_PHOTOS.pottery
};
