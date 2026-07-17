export interface Service {
  title: string;
  image: string;
  paragraphs: string[];
}

export const services: Service[] = [
  {
    title: "Maderoterapija",
    image: "/img/maderotherapy.jpg",
    paragraphs: [
      "Metoda za odpravo celulita, kjer z valjanjem pospešujemo mikrocirkulacijo in sprostimo tekočino, ki je ujeta v medceličnem prostoru.",
    ],
  },
  {
    title: "Japonski cosmo lifting obraza",
    image: "/img/japanese_cosmo_lifting.jpg",
    paragraphs: [
      "Sprošča notranjo napetost, kar pojasni dobro počutje, ki nas prevzame ob tej terapiji. Z delovanjem na akupunkturne točke in refleksne cone v kombinaciji z japonsko tehniko enajstih korakov stimulacije mišic in limfe blagodejno delujemo na zdravje kože.",
    ],
  },
  {
    title: "Razstrupljanje Aqua Detox",
    image: "/img/aqua_detox.jpg",
    paragraphs: [
      "Kratki tretmaji z napravo Aqua Detox lahko imunskemu sistemu omogočijo bolj učinkovito delovanje in razstrupljanje organizma. Terapija spodbuja naravne telesne funkcije izločanja in tako podpira odstranjevanje strupov ter drugih nečistoč.",
    ],
  },
  {
    title: "Masaža",
    image: "/img/massage.jpg",
    paragraphs: [
      "Nudimo klasične, kraljevske in refleksne masaže, kot tudi masaže stopal, hrbta in drugih delov telesa.",
      "Sproščajo napete mišice in um, izboljšujejo kakovost spanja, uravnavajo krvni tlak ter izboljšujejo dihanje in cirkulacijo krvi.",
    ],
  },
  {
    title: "Shujševalni tretma (Vacuslim)",
    image: "/img/vacuslim.jpg",
    paragraphs: [
      "Deluje na osnovi aktivnih rastlinskih sestavin, toplotnega učinka in vakuumske vreče, ki deluje kot »carbo« efekt. Poveča celično dihanje, limfni pretok, mikrocirkulacijo, vnos preparatov ter odvajanje vode in strupov iz telesa.",
      "Tretma se izvaja samostojno vsak drugi dan ali 2× tedensko. Potrebnih je od 10 do 12 tretmajev.",
      "Vacuslim je priporočljivo vključiti tudi v druge tretmaje proti celulitu ali odpravljanju maščobnih oblog – v kombinaciji z Endospheres terapijo, kavitacijo, Cryolipolizo, radiofrekvenco, limfno drenažo, ročno anticelulitno masažo in drugimi.",
    ],
  },
];
