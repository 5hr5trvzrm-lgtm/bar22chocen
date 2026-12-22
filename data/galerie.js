/*
  BAR 22 – FOTOGALERIE
  ------------------------------------------------------------
  Novou fotku nahraj do assets/img/galerie/ (ideálně JPG, delší strana do 1600 px)
  a přidej řádek: { foto: "assets/img/galerie/nazev.jpg", popis: "Co je na fotce", kategorie: "interier" },
  "nahled" je nepovinná menší verze pro mřížku. Na webu se nejdřív ukáže prvních 12 fotek.
  Kategorie: "interier", "exterier", "akce", "napoje"
*/
window.BAR22 = window.BAR22 || {};
window.BAR22.galerie = {
  kategorie: [
    { id: "vse", nazev: "Vše" },
    { id: "interier", nazev: "Interiér" },
    { id: "exterier", nazev: "Zahrádka a okolí" },
    { id: "akce", nazev: "Akce" },
    { id: "napoje", nazev: "Pivo a drinky" }
  ],
  fotky: [
    { foto: "assets/img/foto/bar-noc.jpg", nahled: "assets/img/foto/bar-noc-m.jpg", popis: "Bar 22 v noci", kategorie: "interier" },
    { foto: "assets/img/foto/stul-garaz.jpg", nahled: "assets/img/foto/stul-garaz-m.jpg", popis: "Prostřený stůl, vzadu Garáž", kategorie: "interier" },
    { foto: "assets/img/foto/pilsner.jpg", nahled: "assets/img/foto/pilsner-m.jpg", popis: "Pilsner Urquell na zahrádce", kategorie: "napoje" },
    { foto: "assets/img/foto/raut-teply.jpg", nahled: "assets/img/foto/raut-teply-m.jpg", popis: "Teplý raut v zadním sále", kategorie: "akce" },
    { foto: "assets/img/foto/drink-vchod.jpg", nahled: "assets/img/foto/drink-vchod-m.jpg", popis: "Drink před barem", kategorie: "exterier" },
    { foto: "assets/img/foto/stul-prostreny.jpg", nahled: "assets/img/foto/stul-prostreny-m.jpg", popis: "Prosklený sál na oslavě", kategorie: "interier" },
    { foto: "assets/img/galerie/akce-pripitek.jpg", popis: "Přípitek s partou", kategorie: "akce" },
    { foto: "assets/img/foto/gril-zahradka.jpg", nahled: "assets/img/foto/gril-zahradka-m.jpg", popis: "Gril a stoly pod kaštany", kategorie: "exterier" },
    { foto: "assets/img/foto/koktejl-grep.jpg", nahled: "assets/img/foto/koktejl-grep-m.jpg", popis: "Koktejl s grepem a mátou", kategorie: "napoje" },
    { foto: "assets/img/foto/koutek.jpg", nahled: "assets/img/foto/koutek-m.jpg", popis: "Posezení u sudů", kategorie: "interier" },
    { foto: "assets/img/foto/raut.jpg", nahled: "assets/img/foto/raut-m.jpg", popis: "Studený raut", kategorie: "akce" },
    { foto: "assets/img/foto/hoegaarden.jpg", nahled: "assets/img/foto/hoegaarden-m.jpg", popis: "Hoegaarden s limetkou", kategorie: "napoje" },
    { foto: "assets/img/foto/sekt.jpg", nahled: "assets/img/foto/sekt-m.jpg", popis: "Přípitek sektem", kategorie: "akce" },
    { foto: "assets/img/foto/vchod-pivo.jpg", nahled: "assets/img/foto/vchod-pivo-m.jpg", popis: "Zelené pivo u vchodu", kategorie: "exterier" },
    { foto: "assets/img/galerie/interier-garaz.jpg", popis: "Hlavní sál a vstup do Garáže", kategorie: "interier" },
    { foto: "assets/img/foto/lillet.jpg", nahled: "assets/img/foto/lillet-m.jpg", popis: "Lillet Rosé", kategorie: "napoje" },
    { foto: "assets/img/galerie/akce-dj.jpg", popis: "DJ pult", kategorie: "akce" },
    { foto: "assets/img/foto/pivo-zahradka.jpg", nahled: "assets/img/foto/pivo-zahradka-m.jpg", popis: "První sluníčko na zahrádce", kategorie: "exterier" },
    { foto: "assets/img/foto/stul-ruze.jpg", nahled: "assets/img/foto/stul-ruze-m.jpg", popis: "Růže na slavnostním stole", kategorie: "akce" },
    { foto: "assets/img/galerie/pipa.jpg", popis: "Pípa na pět piv", kategorie: "interier" },
    { foto: "assets/img/foto/drink-ovoce.jpg", nahled: "assets/img/foto/drink-ovoce-m.jpg", popis: "Drink s lesním ovocem", kategorie: "napoje" },
    { foto: "assets/img/galerie/sipky.jpg", popis: "Šipky", kategorie: "interier" },
    { foto: "assets/img/galerie/akce-parta.jpg", popis: "Parta na diskotéce", kategorie: "akce" },
    { foto: "assets/img/foto/havana-kos.jpg", nahled: "assets/img/foto/havana-kos-m.jpg", popis: "Bottle servis na stůl", kategorie: "napoje" },
    { foto: "assets/img/galerie/zahradka.jpg", popis: "Zahrádka pod stromy", kategorie: "exterier" },
    { foto: "assets/img/foto/raut-vecer.jpg", nahled: "assets/img/foto/raut-vecer-m.jpg", popis: "Raut při modrém světle", kategorie: "akce" },
    { foto: "assets/img/foto/limoncello.jpg", nahled: "assets/img/foto/limoncello-m.jpg", popis: "Limoncello Spritz", kategorie: "napoje" },
    { foto: "assets/img/galerie/cepovani.jpg", popis: "Čepujeme Pilsner Urquell", kategorie: "napoje" },
    { foto: "assets/img/foto/aperitivy.jpg", nahled: "assets/img/foto/aperitivy-m.jpg", popis: "Aperitivy na baru", kategorie: "napoje" },
    { foto: "assets/img/galerie/za-barem.jpg", popis: "Za barem", kategorie: "interier" },
    { foto: "assets/img/galerie/cedule-bar22.jpg", popis: "Cedule Bar 22 večer", kategorie: "exterier" },
    { foto: "assets/img/foto/vino-sezona.jpg", nahled: "assets/img/foto/vino-sezona-m.jpg", popis: "Vína Sezóna od Gajdůška", kategorie: "napoje" }
  ]
};
