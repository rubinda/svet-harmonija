import type { ImageMetadata } from "astro";
import maderotherapy from "../assets/img/maderotherapy.jpg";
import japaneseCosmoLifting from "../assets/img/japanese_cosmo_lifting.jpg";
import aquaDetox from "../assets/img/aqua_detox.jpg";
import massage from "../assets/img/massage.jpg";
import vacuslim from "../assets/img/vacuslim.jpg";

export interface Service {
  title: string;
  category: string;
  image: ImageMetadata;
  paragraphs: string[];
}

export const services: Service[] = [
  {
    title: "Masaža",
    category: "Sprostitev",
    image: massage,
    paragraphs: [
      "Nudimo klasične, terapevtske, aroma in refleksne masaže, kot tudi masaže stopal, hrbta in drugih delov telesa.",
      "Sproščajo napete mišice in um, izboljšujejo kakovost spanja, uravnavajo krvni tlak ter izboljšujejo dihanje in cirkulacijo krvi.",
    ],
  },
  {
    title: "Relax Spa Tretmaji",
    category: "Sprostitev",
    image: massage,
    paragraphs: [
      "Prepustite se popolni sprostitvi z izbranimi spa tretmaji, ki nežno obnovijo telo, um in duha.",
      "Kombinacija topline, negovalnih ritualov in sprostitvenih tehnik pomaga zmanjšati napetost, povrniti notranje ravnovesje ter ustvariti občutek lahkotnosti in globokega miru.",
    ],
  },
  {
    title: "Shujševalni program",
    category: "Dobro počutje",
    image: vacuslim,
    paragraphs: [
      "Individualno prilagojen program združuje učinkovite tretmaje, strokovno podporo in celosten pristop k oblikovanju telesa.",
      "Skupaj ustvarimo pot do boljšega počutja, večje vitalnosti in trajnostnih rezultatov, prilagojenih vašim ciljem in življenjskemu slogu.",
    ],
  },
  {
    title: "Antistres program",
    category: "Dobro počutje",
    image: massage,
    paragraphs: [
      "Program je namenjen umiritvi misli, zmanjševanju vsakodnevnega stresa ter obnovi telesne in čustvene energije.",
      "S skrbno izbranimi terapevtskimi tehnikami spodbujamo globoko sprostitev, psihofizično regeneracijo in ponovno vzpostavitev notranjega ravnovesja."
    ]
  },
  {
    title: "Paketi razvajanja",
    category: "Razvajanje",
    image: massage,
    paragraphs: [
      "Premišljeno sestavljeni paketi združujejo izbrane tretmaje v edinstveno izkušnjo popolnega razvajanja.",
      "Vsak paket je zasnovan tako, da neguje telo, sprosti um in vam podari dragocen trenutek, namenjen izključno vam."
    ]
  },

  {
    title: "Tečaji in delavnice",
    category: "Osebna rast",
    image: massage,
    paragraphs: [
      "Skozi tečaje in delavnice odpiramo prostor za nova znanja, osebno rast in ustvarjalno izražanje.",
      "V prijetnem in spodbudnem okolju pridobivate praktične veščine, poglabljate stik s seboj ter odkrivate nove poti do boljšega počutja in ravnovesja."
    ]
  },
  {
    title: "Maderoterapija",
    category: "Oblikovanje telesa",
    image: maderotherapy,
    paragraphs: [
      "Metoda za odpravo celulita, kjer z valjanjem pospešujemo mikrocirkulacijo in sprostimo tekočino, ki je ujeta v medceličnem prostoru.",
    ],
  },
  {
    title: "Japonski cosmo lifting obraza",
    category: "Nega obraza",
    image: japaneseCosmoLifting,
    paragraphs: [
      "Sprošča notranjo napetost, kar pojasni dobro počutje, ki nas prevzame ob tej terapiji.",
      "Z delovanjem na akupunkturne točke in refleksne cone v kombinaciji z japonsko tehniko enajstih korakov stimulacije mišic in limfe blagodejno delujemo na zdravje kože."
    ],
  },
  {
    title: "Razstrupljanje Aqua Detox",
    category: "Razstrupljanje",
    image: aquaDetox,
    paragraphs: [
      "Kratki tretmaji z napravo Aqua Detox lahko imunskemu sistemu omogočijo bolj učinkovito delovanje in razstrupljanje organizma.",
      "Terapija spodbuja naravne telesne funkcije izločanja in tako podpira odstranjevanje strupov ter drugih nečistoč."
    ],
  },
];

export const categories: string[] = [...new Set(services.map((s) => s.category))];

export function categorySlug(category: string): string {
  return category
    .toLowerCase()
    .replaceAll("č", "c")
    .replaceAll("š", "s")
    .replaceAll("ž", "z")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
