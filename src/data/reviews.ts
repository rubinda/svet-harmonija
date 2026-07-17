export interface Review {
  author: string;
  image: string;
  text: string;
}

export const reviews: Review[] = [
  {
    author: "Renata",
    image: "/img/renata.jpg",
    text:
      "V salonu Harmonija je izredno prijetno vzdušje, krasen ambient in sproščujoča glasba. Tatjana je zelo prijazna, strokovna in vedno nasmejana oseba, ki nudi personaliziran pristop, posluša želje stranke in si jih tudi zapomni do naslednjega obiska. Nudi prav to, kar potrebujemo v današnjih časih: da odklopimo misli, poklepetamo, se razvajamo, hkrati pa nam pomaga pri odpravljanju naših težav.",
  },
  {
    author: "Metka",
    image: "/img/metka.jpg",
    text:
      "Sproščeno okolje, pozitivna energija, kvaliteta opravljene storitve: to je moje vodilo, da sem redna obiskovalka studia. Ponedeljek je moj dan. Ko sem ta tempo obiskov osvojila, se mi vrača energija in pojenjajo težave s stopali in križem.",
  },
  {
    author: "Andreja",
    image: "/img/andreja.jpg",
    text:
      "Z opravljeno storitvijo sem bila zelo zadovoljna. Tako masaža kot razstrupljanje telesa sta bili opravljeni kvalitetno, strokovno in sproščujoče. Ambient salona je vrhunski, osebje je zelo prijazno in ustrežljivo. Zelo priporočam in se že veselim naslednjega obiska.",
  },
];
