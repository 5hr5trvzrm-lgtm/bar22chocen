/*
  BAR 22 – AKCE A PROGRAM
  ------------------------------------------------------------
  1) PLÁNOVANÉ AKCE (nahoře na webu, řadí se podle data, proběhlé se samy skryjí)
     Novou akci přidáš zkopírováním vzoru níže mezi hranaté závorky [ ].
     datum: "RRRR-MM-DD", cas: "20:00", typ: "Diskotéka" / "Kvíz" / "Akce" / cokoliv,
     foto: cesta k obrázku (nepovinné), odkaz: např. událost na Facebooku (nepovinné).

     Vzor (smaž dvě lomítka na začátku řádků a přepiš údaje):
     // { datum: "2027-01-16", cas: "21:00", nazev: "Diskotéka", typ: "Diskotéka", popis: "DJ, světla a XXL drinky.", foto: "", odkaz: "" },

  2) PRAVIDELNÝ PROGRAM – co u nás běžně děláme (texty karet).
  3) PROBĚHLÉ AKCE – fotky z minulých akcí.
*/
window.BAR22 = window.BAR22 || {};
window.BAR22.akce = {
  planovane: [
    // sem vlož akce podle vzoru výše
  ],

  // Text, když žádná akce naplánovaná není
  zadnaAkce: "Termíny diskoték, kvízů a dalších akcí zveřejňujeme na Instagramu a Facebooku. Sleduj nás, ať ti nic neuteče.",

  pravidelne: [
    {
      nazev: "Diskotéky",
      text: "Světla, DJ a parket až do noci. K tomu shoty po čtyřech a XXL drinky na stůl pro celou partu.",
      foto: "assets/img/galerie/akce-dj.jpg"
    },
    {
      nazev: "Hospodský kvíz",
      text: "Sestav tým, vezmi tužku a změř síly s ostatními. Bar 22 je herní místo Hospodského kvízu.",
      foto: "assets/img/foto/koutek-m.jpg"
    },
    {
      nazev: "Akce s dárky",
      text: "Večery, kdy se u baru rozdává. Kdy přesně, oznamujeme vždy předem na sítích.",
      foto: "assets/img/foto/darky.jpg"
    },
    {
      nazev: "Tvoje soukromá akce",
      text: "Narozeniny, svatba, firemní nebo vánoční večírek. Bar si můžeš zamluvit i s rautem.",
      foto: "assets/img/foto/raut-m.jpg",
      tlacitko: "Víc o oslavách",
      odkaz: "#oslavy"
    }
  ],

  probehle: [
    { foto: "assets/img/galerie/akce-tanec.jpg", popis: "Diskotéka v Baru 22" },
    { foto: "assets/img/galerie/akce-pripitek.jpg", popis: "Přípitek na parketu" },
    { foto: "assets/img/foto/sekt-m.jpg", popis: "Přípitek u baru" },
    { foto: "assets/img/foto/raut-vecer-m.jpg", popis: "Raut v zadním sále" },
    { foto: "assets/img/foto/stul-ruze-m.jpg", popis: "Prostřeno na oslavu" },
    { foto: "assets/img/galerie/akce-parta.jpg", popis: "Parta na diskotéce" }
  ]
};
