/*
  BAR 22 – ZÁKLADNÍ ÚDAJE
  ------------------------------------------------------------
  Tady se mění kontakt, otevírací doba a odkazy na sítě.
  Upravuj jen text mezi uvozovkami a čísla. Čárky na konci řádků nech být.
  Po uložení stačí soubor nahrát na hosting (viz README.md).
*/
window.BAR22 = window.BAR22 || {};
window.BAR22.nastaveni = {
  nazev: "Bar 22",
  ulice: "T. G. Masaryka 388",
  mesto: "Choceň",
  psc: "565 01",

  telefon: "+420 602 768 930",
  email: "bardvacetdva@gmail.com",  // prázdné = na webu se nezobrazí

  instagram: "https://www.instagram.com/bar22_chocen/",
  instagramJmeno: "@bar22_chocen",
  facebook: "https://www.facebook.com/p/BAR-22-100063511032627/",

  provozovatel: "Radim Fikejz",
  ico: "06556159",

  /*
    Otevírací doba. Den: [otevíráme, zavíráme] ve tvaru "HH:MM".
    Když se zavírá po půlnoci, napiš třeba "02:00" – web to pozná.
    Zavřeno celý den: null
    Hodiny potvrdil majitel 22. 12. 2026.
  */
  hodiny: {
    po: ["15:00", "22:00"],
    ut: ["15:00", "22:00"],
    st: ["15:00", "23:00"],
    ct: ["15:00", "23:00"],
    pa: ["14:00", "02:00"],
    so: ["14:00", "02:00"],
    ne: ["14:00", "21:00"]
  },
  hodinyPoznamka: "Při akcích a diskotékách můžeme mít otevřeno déle.",

  // Text pro vyhledávání v mapách (Google Maps a Mapy.cz)
  mapaDotaz: "Bar 22, T. G. Masaryka 388, 565 01 Choceň",

  /*
    true = na webu jsou vidět čárkované rámečky „Doplnit…“ u chybějících údajů (pro kontrolu).
    false = prázdné údaje se na webu prostě nezobrazí.
  */
  zobrazitChybejici: false,

  /*
    false = na webu nejsou vidět žádné ceny (nápoje, jídlo, Drink 22). Majitel 17. 12. 2026: bez cen.
    Ceny zůstávají uložené v data/napoje.js a data/jidlo.js, stačí přepnout na true.
  */
  zobrazitCeny: false
};
