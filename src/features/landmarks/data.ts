import type { Landmark } from "./types";

// 본문은 시안 원문 그대로다. \u00a0은 원문에 있는 줄바꿈 없는 공백으로, 시안과 같은 자리에서 줄이 나뉘게 한다
export const LANDMARKS: readonly Landmark[] = [
  {
    id: "pisa",
    country: "Italy",
    name: "Pisa",
    year: 1173,
    region: "europe",
    image: "/images/card-pisa.png",
    description:
      "The\u00a0Leaning Tower of Pisa, or simply the\u00a0Tower of Pisa\u00a0(torre di Pisa), is the\u00a0campanile, or freestanding bell tower, of\u00a0Pisa Cathedral. It is known for its nearly four-degree lean, the result of an unstable\u00a0foundation. The tower is one of three structures in the\u00a0Pisa's Cathedral Square (Piazza del Duomo), which includes the cathedral and\u00a0Pisa Baptistry.",
  },
  {
    id: "sagrada-familia",
    country: "Spain",
    name: "Sagrada Família",
    year: 1882,
    region: "europe",
    image: "/images/card-sagrada-familia.png",
    description:
      'The\u00a0Basílica i Temple Expiatori de la Sagrada Família,\u00a0otherwise known as\u00a0Sagrada Família, is a church under construction in the\u00a0Eixample\u00a0district of\u00a0Barcelona,\u00a0Catalonia,\u00a0Spain. It is the largest unfinished Catholic church in the world. Designed by\u00a0Catalan\u00a0architect\u00a0Antoni Gaudí\u00a0(1852–1926), in 2005 his work on Sagrada Família was added to an existing (1984)\u00a0UNESCO\u00a0World Heritage Site, "Works of Antoni Gaudí".\u00a0On 7 November 2010,\u00a0Pope Benedict\u00a0XVI\u00a0consecrated the church and proclaimed it a\u00a0minor basilica.',
  },
  {
    id: "fallingwater",
    country: "US",
    name: "Fallingwater",
    year: 1935,
    region: "america",
    image: "/images/card-fallingwater.png",
    description:
      "Fallingwater is a house designed by the architect Frank Lloyd Wright in 1935. Situated in the Mill Run section of Stewart township, in the Laurel Highlands of southwest Pennsylvania, about 70 miles (110 km) southeast of Pittsburgh in the United States, it is built partly over a waterfall on the Bear Run river. The house was designed to serve as a weekend retreat for Liliane and Edgar J. Kaufmann, the owner of Pittsburgh's Kaufmann's Department Store.",
  },
  {
    id: "saint-basils",
    country: "Russia",
    name: "Saint Basil's Cathedral",
    year: 1561,
    region: "europe",
    image: "/images/card-saint-basils.png",
    description:
      "The Cathedral of Vasily the Blessed (Russian: Собор Василия Блаженного, romanized: Sobor Vasiliya Blazhennogo), known in English as Saint Basil's Cathedral, is an Orthodox church in Red Square of Moscow, and is one of the most popular cultural symbols of Russia.",
  },
];
