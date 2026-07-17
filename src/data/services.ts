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
      "Sprošča notranjo napetost, kar pojasni dobro počutje, ki nas prevzame ob tej terapiji. Z delovanjem na akupunkturne točke in refleksne cone v kombinaciji z japonsko tehniko enajstih korakov stimulacije mišic in limfe blagodejno delujemo na zdravje kože.",
    ],
  },
  {
    title: "Razstrupljanje Aqua Detox",
    category: "Razstrupljanje",
    image: aquaDetox,
    paragraphs: [
      "Kratki tretmaji z napravo Aqua Detox lahko imunskemu sistemu omogočijo bolj učinkovito delovanje in razstrupljanje organizma. Terapija spodbuja naravne telesne funkcije izločanja in tako podpira odstranjevanje strupov ter drugih nečistoč.",
    ],
  },
  {
    title: "Masaža",
    category: "Sprostitev",
    image: massage,
    paragraphs: [
      "Nudimo klasične, kraljevske in refleksne masaže, kot tudi masaže stopal, hrbta in drugih delov telesa.",
      "Sproščajo napete mišice in um, izboljšujejo kakovost spanja, uravnavajo krvni tlak ter izboljšujejo dihanje in cirkulacijo krvi.",
    ],
  },
  {
    title: "Shujševalni tretma (Vacuslim)",
    category: "Oblikovanje telesa",
    image: vacuslim,
    paragraphs: [
      "Deluje na osnovi aktivnih rastlinskih sestavin, toplotnega učinka in vakuumske vreče, ki deluje kot »carbo« efekt. Poveča celično dihanje, limfni pretok, mikrocirkulacijo, vnos preparatov ter odvajanje vode in strupov iz telesa.",
      "Tretma se izvaja samostojno vsak drugi dan ali 2× tedensko. Potrebnih je od 10 do 12 tretmajev.",
      "Vacuslim je priporočljivo vključiti tudi v druge tretmaje proti celulitu ali odpravljanju maščobnih oblog – v kombinaciji z Endospheres terapijo, kavitacijo, Cryolipolizo, radiofrekvenco, limfno drenažo, ročno anticelulitno masažo in drugimi.",
    ],
  },
];
