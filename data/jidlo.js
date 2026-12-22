/*
  BAR 22 – K JÍDLU (jídelní lístek)
  ------------------------------------------------------------
  Zdroj: nápojový lístek A5, strana „Teplé nápoje & snacks“.
  Další jídla přidáš zkopírováním řádku { ... } do správné skupiny.
  Novou skupinu (např. „Teplá jídla“) přidáš zkopírováním celého bloku skupiny.

  Fotka u jídla: nahraj ji do složky assets/img/jidlo/ a napiš její název do "foto",
  např. foto: "assets/img/jidlo/nachos.jpg". Bez fotky nech foto: "".
*/
window.BAR22 = window.BAR22 || {};
window.BAR22.jidlo = {
  uvod: "Ke skleničce něco slaného. A když na zahrádce rozpálíme gril, přidá se klobása nebo kuřecí steak. Co je zrovna v nabídce, ti řekneme na baru.",
  // Fotky vedle lístku (první je velká). Zobrazí se nejvýš tři.
  fotky: [
    { foto: "assets/img/jidlo/klobasa.jpg", popis: "Klobása z grilu" },
    { foto: "assets/img/jidlo/burger.jpg", popis: "Burger" },
    { foto: "assets/img/jidlo/steak.jpg", popis: "Kuřecí steak" }
  ],
  skupiny: [
    {
      nazev: "Snacks",
      polozky: [
        { nazev: "Nachos se sýrovou omáčkou", popis: "", cena: 109, foto: "", zvyraznit: true },
        { nazev: "Bohemia Chipsy", popis: "solené, slaninové nebo špízové", cena: 40, foto: "" },
        { nazev: "Cibulové kroužky", popis: "", cena: 40, foto: "" },
        { nazev: "Mandle", popis: "", cena: 45, foto: "" },
        { nazev: "Arašídy", popis: "", cena: 30, foto: "" }
      ]
    }
  ],
  // true = ukáže čárkovaný rámeček „Místo pro fotku jídla“. Majitel 17. 12.: nezobrazovat.
  fotkyChybi: false
};
