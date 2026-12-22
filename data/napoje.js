/*
  BAR 22 – NÁPOJOVÝ LÍSTEK
  ------------------------------------------------------------
  Zdroj: nápojový lístek A5 (revize, prosinec 2026).
  Jak upravit:
    - cenu změníš přepsáním čísla u "cena" (jen číslo, bez „Kč“),
    - novou položku přidáš zkopírováním celého řádku { ... }, včetně čárky na konci,
    - položku smažeš smazáním celého jejího řádku,
    - "popis" a "objem" můžou zůstat prázdné ("").
  Pivo na čepu má víc velikostí, proto má místo "cena" seznam "ceny".
  "foto" u kategorie je obrázek vedle seznamu (může chybět).
  Položka se "zvyraznit: true" dostane na webu červený štítek.
*/
window.BAR22 = window.BAR22 || {};
window.BAR22.napoje = {
  aktualizovano: "prosinec 2026",
  poznamka: "Lihoviny podáváme po 0,04 l. Nabídka se může měnit podle zásob.",

  kategorie: [
    {
      id: "pivo",
      foto: "assets/img/foto/pilsner-m.jpg", fotoPopis: "Pilsner Urquell na zahrádce",
      nazev: "Pivo",
      popis: "Pět piv na čepu, čepujeme od jara 2017. Hladinka, šnyt i mlíko.",
      skupiny: [
        {
          nazev: "Na čepu",
          poznamka: "Hladinka 0,5 l, šnyt a mlíko 0,3 l.",
          velikosti: ["Hladinka", "Šnyt", "Mlíko"],
          polozky: [
            { nazev: "Pilsner Urquell", popis: "", objem: "", ceny: [62, 40, 40], zvyraznit: true },
            { nazev: "Radegast 12°", popis: "", objem: "", ceny: [50, 36, 36] },
            { nazev: "Radegast 10°", popis: "", objem: "", ceny: [45, 31, 31] },
            { nazev: "Mustang 11°", popis: "", objem: "", ceny: [47, 34, 34] }
          ]
        },
        {
          nazev: "Pšeničné na čepu",
          polozky: [
            { nazev: "Hoegaarden", popis: "", objem: "0,5 l", cena: 85 },
            { nazev: "Hoegaarden", popis: "", objem: "0,25 l", cena: 43 }
          ]
        },
        {
          nazev: "Lahvové pivo a cider",
          polozky: [
            { nazev: "Pilsner Urquell", popis: "", objem: "0,5 l", cena: 55 },
            { nazev: "Birell světlý", popis: "nealkoholické", objem: "0,5 l", cena: 50 },
            { nazev: "Birell polotmavý", popis: "nealkoholické", objem: "0,5 l", cena: 50 },
            { nazev: "Birell pomelo & grep", popis: "nealkoholické", objem: "0,5 l", cena: 50 },
            { nazev: "Corona Extra", popis: "", objem: "0,355 l", cena: 85 },
            { nazev: "Frisco", popis: "dle nabídky", objem: "0,33 l", cena: 51 },
            { nazev: "Cider Amity", popis: "", objem: "0,33 l", cena: 60 },
            { nazev: "Proud", popis: "", objem: "0,33 l", cena: 45 }
          ]
        }
      ]
    },

    {
      id: "vino",
      foto: "assets/img/foto/vino-sezona-m.jpg", fotoPopis: "Lahvová vína Sezóna od Gajdůška",
      nazev: "Víno a bublinky",
      popis: "Rozlévané víno, moravské lahvové od Gajdůška a bublinky na oslavu.",
      skupiny: [
        {
          nazev: "Rozlévané",
          polozky: [
            { nazev: "Chardonnay", popis: "bílé suché", objem: "0,2 l", cena: 45 },
            { nazev: "Merlot", popis: "červené suché", objem: "0,2 l", cena: 45 },
            { nazev: "Prosecco Galerie", popis: "", objem: "0,1 l", cena: 40 },
            { nazev: "Raspberry Sparkletini", popis: "", objem: "0,1 l", cena: 40 }
          ]
        },
        {
          nazev: "Lahvové víno od Gajdůška",
          polozky: [
            { nazev: "Chardonnay", popis: "suché", objem: "0,75 l", cena: 300 },
            { nazev: "Meruňkové", popis: "polosladké", objem: "0,75 l", cena: 330 },
            { nazev: "Tramín červený", popis: "polosladké", objem: "0,75 l", cena: 300 },
            { nazev: "Veltlínské zelené", popis: "suché", objem: "0,75 l", cena: 300 },
            { nazev: "Cabernet Sauvignon rosé", popis: "polosladké", objem: "0,75 l", cena: 300 },
            { nazev: "Cabernet Moravia", popis: "suché", objem: "0,75 l", cena: 300 }
          ]
        },
        {
          nazev: "Bublinky v lahvi",
          polozky: [
            { nazev: "Prosecco Galerie", popis: "", objem: "0,75 l", cena: 300 },
            { nazev: "Raspberry Sparkletini", popis: "", objem: "0,75 l", cena: 300 },
            { nazev: "Bohemia Sekt", popis: "demi sec", objem: "0,75 l", cena: 300 },
            { nazev: "Chopin Prosecco", popis: "", objem: "0,75 l", cena: 349 },
            { nazev: "Moët & Chandon", popis: "", objem: "0,75 l", cena: 1440 }
          ]
        }
      ]
    },

    {
      id: "koktejly",
      foto: "assets/img/foto/koktejl-grep-m.jpg", fotoPopis: "Koktejl s grepem a mátou",
      nazev: "Koktejly",
      popis: "Míchané přímo na baru. Klasika, naše kousky a Drink 22.",
      skupiny: [
        {
          nazev: "Short drinks",
          polozky: [
            { nazev: "Štrúdl", popis: "Jack Daniel’s Fire, jablečný džus, skořice, jablko", objem: "", cena: 120 },
            { nazev: "Caipirinha", popis: "cachaça, limetová šťáva, třtinový cukr", objem: "", cena: 100 },
            { nazev: "London Mule", popis: "Beefeater, ginger beer, limeta", objem: "", cena: 130 },
            { nazev: "Moscow Mule", popis: "Absolut Vodka, ginger beer, limeta", objem: "", cena: 130 },
            { nazev: "Negroni", popis: "Beefeater, Campari, vermut", objem: "", cena: 120 },
            { nazev: "Amarancio", popis: "Beefeater, Campari, Red Bull Peach, pomeranč", objem: "", cena: 110 },
            { nazev: "Brisa", popis: "Havana Especial, jablečný džus, limeta, skořice", objem: "", cena: 110 },
            { nazev: "White Russian", popis: "Absolut Vodka, Kahlúa, smetana", objem: "", cena: 110 },
            { nazev: "Maple Whiskey Sour", popis: "Jameson, javorový sirup, citronová šťáva", objem: "", cena: 110 },
            { nazev: "Miami Peach", popis: "Absolut Vodka, Koskenkorva Peach, Red Bull Peach, pomeranč", objem: "", cena: 135 },
            { nazev: "Cosmopolitan", popis: "Absolut Vodka, Cointreau, limetová šťáva, brusinkový džus", objem: "", cena: 125 },
            { nazev: "Daiquiri", popis: "Havana 3yo, limetová šťáva, cukrový sirup", objem: "", cena: 100 },
            { nazev: "Margarita", popis: "Cointreau, El Jimador, limetová šťáva, cukrový sirup", objem: "", cena: 115 },
            { nazev: "Espresso Martini", popis: "Absolut Vodka, espresso, Kahlúa", objem: "", cena: 140 }
          ]
        },
        {
          nazev: "Long drinks",
          polozky: [
            { nazev: "Drink 22", popis: "Havana Especial, Cointreau, bezová a citronová šťáva, ananasový džus", objem: "", cena: 130, zvyraznit: true },
            { nazev: "Tequila Sunrise", popis: "El Jimador, pomerančový džus, grenadina", objem: "", cena: 110 },
            { nazev: "Beefeater Royal", popis: "Beefeater 24, Fever-Tree tonic, grep, bezová šťáva", objem: "", cena: 170 },
            { nazev: "Morgan Cola", popis: "Captain Morgan, Coca-Cola, limeta", objem: "", cena: 95 },
            { nazev: "Rum Cola", popis: "Božkov Tuzemský, Coca-Cola, citron", objem: "", cena: 80 },
            { nazev: "Be-ton", popis: "Becherovka, tonic, citron", objem: "", cena: 85 },
            { nazev: "Bavorák", popis: "Fernet, tonic, citron", objem: "", cena: 85 },
            { nazev: "Sex on the Beach", popis: "Absolut Vodka, pomerančový džus, grenadina", objem: "", cena: 110 },
            { nazev: "Kokos", popis: "Malibu, ananasový džus, pomeranč", objem: "", cena: 105 },
            { nazev: "Gin & Tonic", popis: "Beefeater, tonic, pomeranč, citron", objem: "", cena: 100 },
            { nazev: "Pink / Blood Orange G&T", popis: "Beefeater Pink nebo Orange, tonic", objem: "", cena: 110 },
            { nazev: "Vodka džus", popis: "Absolut Vodka, džus", objem: "", cena: 100 },
            { nazev: "Cointreau Fizz", popis: "Cointreau, limetová šťáva, soda", objem: "", cena: 115 },
            { nazev: "Kladivo", popis: "Absolut Vodka, soda, limeta", objem: "", cena: 100 },
            { nazev: "Paloma", popis: "El Jimador Blanco, grepová soda, limetová šťáva", objem: "", cena: 140 },
            { nazev: "Piña Colada", popis: "Havana 3yo, ananasový džus, smetana, kokosový sirup", objem: "", cena: 115 },
            { nazev: "Cuba Libre", popis: "Havana 3yo, Coca-Cola, limeta", objem: "", cena: 110 },
            { nazev: "Long Island Iced Tea", popis: "Absolut Vodka, Beefeater, El Jimador, Havana 3yo, Cointreau, Coca-Cola, limetová šťáva", objem: "", cena: 190 },
            { nazev: "Blue Lagoon", popis: "Absolut Vodka, Curaçao, Sprite, limeta", objem: "", cena: 125 },
            { nazev: "Mojito", popis: "Havana 3yo, třtinový cukr, limeta, máta, soda", objem: "", cena: 135 },
            { nazev: "Gin Fizz", popis: "Beefeater, citronová šťáva, cukrový sirup, soda", objem: "", cena: 115 },
            { nazev: "Dark ’n’ Stormy", popis: "Havana Especial, ginger beer, limeta", objem: "", cena: 150 },
            { nazev: "Zlatokopka", popis: "Jägermeister Orange, tonic, pomeranč", objem: "", cena: 90 },
            { nazev: "Mai Tai", popis: "Cointreau, Amaretto, Havana 7, pomerančový džus, limetová šťáva, cukrový sirup", objem: "", cena: 130 },
            { nazev: "Cubata", popis: "Havana 7, Coca-Cola, limetová šťáva", objem: "", cena: 140 }
          ]
        }
      ]
    },

    {
      id: "spritz",
      foto: "assets/img/foto/lillet-m.jpg", fotoPopis: "Lillet Rosé s grepem na zahrádce",
      nazev: "Spritz a shoty",
      popis: "Spritz na pohodový večer, shoty pro celou partu.",
      skupiny: [
        {
          nazev: "Spritz",
          polozky: [
            { nazev: "Aperol Spritz", popis: "Aperol, Prosecco, soda, pomeranč", objem: "", cena: 115 },
            { nazev: "Lillet Spritz", popis: "Lillet, tonic, grep", objem: "", cena: 90 },
            { nazev: "Hugo Spritz", popis: "Prosecco, bezová šťáva, soda, máta, limeta", objem: "", cena: 115 },
            { nazev: "Sarti Rosa Spritz", popis: "Sarti Rosa, Prosecco, soda, limeta", objem: "", cena: 125 },
            { nazev: "Limoncello Spritz", popis: "Limoncello, Prosecco, soda, citron", objem: "", cena: 115 },
            { nazev: "Mimosa", popis: "Prosecco, pomerančový džus", objem: "", cena: 80 }
          ]
        },
        {
          nazev: "Shot drinks",
          polozky: [
            { nazev: "B52", popis: "Kahlúa, Baileys, Absinth", objem: "", cena: 95 },
            { nazev: "Chupito", popis: "Havana 3yo, lime cordial, koktejlová třešeň", objem: "", cena: 80 },
            { nazev: "Chupito Spicy", popis: "Absolut Tabasco, rajčatová šťáva, pepř, cherry rajče", objem: "", cena: 80 }
          ]
        },
        {
          nazev: "Shoty po 4 kusech",
          poznamka: "Objednávka po 4 kusech.",
          polozky: [
            { nazev: "Ocean Eyes", popis: "Malibu, ananasový džus, kokosový sirup Monin, Curaçao", objem: "4 ks", cena: 240 },
            { nazev: "Baby Beach", popis: "Absolut Vodka, pomerančový džus, Monin Grenadine", objem: "4 ks", cena: 240 },
            { nazev: "Baby Štrúdl", popis: "Jack Daniel’s Apple, jablečný džus, skořice", objem: "4 ks", cena: 240 },
            { nazev: "Bitter-Sweet", popis: "Campari, Monin Grenadine, pomerančový džus", objem: "4 ks", cena: 240 },
            { nazev: "Vodovka", popis: "Lemon Tree, jahodový džus, Curaçao", objem: "4 ks", cena: 240 },
            { nazev: "Pink Coconut", popis: "Tequila Rose, Malibu, kokosový sirup Monin, ananasový džus", objem: "4 ks", cena: 240 }
          ]
        }
      ]
    },

    {
      id: "xxl",
      foto: "assets/img/foto/havana-kos-m.jpg", fotoPopis: "Bottle servis Havana Club s ledem, limetkou a colou",
      nazev: "XXL a pro partu",
      popis: "Kýble, lodě a bottle servis na stůl pro celou partu.",
      skupiny: [
        {
          nazev: "XXL drinky",
          polozky: [
            { nazev: "Havana Club 7 bottle servis", popis: "0,7 l Havana 7, 6× Coca-Cola 0,33 l, limety", objem: "", cena: 1500 },
            { nazev: "Jäger loď", popis: "0,5 l Jägermeister, 6× Red Bull dle výběru", objem: "", cena: 949 },
            { nazev: "Absolut loď", popis: "0,7 l Absolut Vodka, 6× Red Bull dle výběru", objem: "", cena: 999 },
            { nazev: "Amarancio loď", popis: "0,25 l Beefeater, 0,25 l Campari, 6× Red Bull White Peach", objem: "", cena: 1100 },
            { nazev: "Absolut kýbl", popis: "0,5 l Absolut Vodka, 2 l sody, limety", objem: "", cena: 850 },
            { nazev: "Morgan kýbl", popis: "0,5 l Captain Morgan, 1,5 l Coca-Cola, limety", objem: "", cena: 800 },
            { nazev: "Cuba Libre kýbl", popis: "0,5 l Havana 3, 1,5 l Coca-Cola, limety", objem: "", cena: 950 },
            { nazev: "Božkov kýbl", popis: "0,5 l Božkov Rum, 1,5 l Coca-Cola, citron", objem: "", cena: 699 },
            { nazev: "Vodka džus kýbl", popis: "0,5 l Absolut Vodka, 1,5 l džusu dle výběru", objem: "", cena: 900 },
            { nazev: "Gin Tonic kýbl", popis: "0,5 l Beefeater, 2 l toniku, pomeranč, citron", objem: "", cena: 800 },
            { nazev: "Pink Gin Tonic kýbl", popis: "0,5 l Beefeater Pink, 2 l toniku, ovoce", objem: "", cena: 899 },
            { nazev: "Chupito prkénko", popis: "5 + 1 zdarma · Havana 3, Monin Lime Cordial, koktejlová třešeň", objem: "", cena: 400 }
          ]
        }
      ]
    },

    {
      id: "lihoviny",
      foto: "assets/img/foto/aperitivy-m.jpg", fotoPopis: "Lahve Lillet a Ramazzotti na baru",
      nazev: "Lihoviny",
      popis: "Rumy, giny, whiskey a likéry. Vše po 0,04 l.",
      skupiny: [
        {
          nazev: "Rum",
          polozky: [
            { nazev: "Božkov Tuzemský", cena: 50 }, { nazev: "Božkov Republica", cena: 55 },
            { nazev: "Captain Morgan", cena: 55 }, { nazev: "Hefron", cena: 55 },
            { nazev: "Malibu", cena: 60 }, { nazev: "Stroh 80 %", cena: 70 },
            { nazev: "Legendario 7*", cena: 75 }, { nazev: "Cachaça Lundu Gold", cena: 70 },
            { nazev: "Havana 3yo", cena: 65 }, { nazev: "Havana Especial", cena: 75 },
            { nazev: "Havana 7yo", cena: 95 }, { nazev: "Havana Club Selección de Maestros", cena: 115 },
            { nazev: "Bumbu Original", cena: 85 }, { nazev: "Bumbu XO", cena: 95 },
            { nazev: "Kasama", cena: 100 }, { nazev: "La Hechicera", cena: 115 },
            { nazev: "Ron Diplomático Reserva Exclusiva", cena: 120 }, { nazev: "Ron Zacapa 23 Solera", cena: 125 },
            { nazev: "Plantation XO", cena: 155 }
          ]
        },
        {
          nazev: "Brandy a cognac",
          polozky: [
            { nazev: "Metaxa 5*", cena: 65 }, { nazev: "Metaxa 12*", cena: 100 },
            { nazev: "Hennessy VS", cena: 95 }, { nazev: "Rémy Martin V.S.O.P.", cena: 115 }
          ]
        },
        {
          nazev: "Vodka",
          polozky: [
            { nazev: "Absolut Tabasco", cena: 55 }, { nazev: "Absolut Vodka", cena: 60 },
            { nazev: "Lemon Tree", cena: 60 }, { nazev: "Chopin Potato", cena: 85 },
            { nazev: "Grey Goose", cena: 85 }
          ]
        },
        {
          nazev: "Tequila a mezcal",
          polozky: [
            { nazev: "El Jimador Blanco", cena: 70 }, { nazev: "El Jimador Reposado", cena: 70 },
            { nazev: "Del Maguey Vida", cena: 80 }
          ]
        },
        {
          nazev: "Gin",
          polozky: [
            { nazev: "Beefeater", cena: 55 }, { nazev: "Beefeater Pink / Orange", cena: 70 },
            { nazev: "Bombay Sapphire", cena: 70 }, { nazev: "Hendrick’s Gin", cena: 85 },
            { nazev: "Beefeater 24", cena: 95 }, { nazev: "Beefeater Burrough’s Reserve", cena: 195 }
          ]
        },
        {
          nazev: "Pálenky",
          polozky: [
            { nazev: "Žufánek Slivovica", cena: 85 }, { nazev: "Žufánek Hruškovica", cena: 85 }
          ]
        },
        {
          nazev: "Whiskey a bourbon",
          polozky: [
            { nazev: "Jameson", cena: 70 }, { nazev: "Jameson Black Barrel", cena: 110 },
            { nazev: "Tullamore Dew / Honey", cena: 70 }, { nazev: "Monkey Shoulder", cena: 80 },
            { nazev: "Jack Daniel’s", cena: 80 }, { nazev: "Jack Daniel’s Honey", cena: 80 },
            { nazev: "Jack Daniel’s Fire", cena: 80 }, { nazev: "Jack Daniel’s Apple", cena: 80 },
            { nazev: "Jack Daniel’s Blackberry", cena: 80 }, { nazev: "Four Roses Bourbon", cena: 75 },
            { nazev: "Glenfiddich 12yo", cena: 95 }, { nazev: "Glenfiddich 15yo", cena: 125 },
            { nazev: "Deacon", cena: 85 }
          ]
        },
        {
          nazev: "Likéry",
          polozky: [
            { nazev: "Bumbu Crema", cena: 85 }, { nazev: "Fernet / Citrus", cena: 50 },
            { nazev: "Jägermeister", cena: 65 }, { nazev: "Jägermeister Orange", cena: 65 },
            { nazev: "Božkov Peppermint", cena: 45 }, { nazev: "Božkov Griotka", cena: 45 },
            { nazev: "Božkov Modrá", cena: 45 }, { nazev: "Becherovka / Lemond", cena: 60 },
            { nazev: "Baileys", cena: 60 }, { nazev: "Kahlúa", cena: 60 },
            { nazev: "Cubaney Caramelo", cena: 75 }, { nazev: "Koskenkorva Peach", cena: 45 },
            { nazev: "Campari", cena: 55 }, { nazev: "Absinth", cena: 60 },
            { nazev: "Cointreau", cena: 65 }, { nazev: "Tatratea 52 %", cena: 65 },
            { nazev: "Tequila Rosé Strawberry", cena: 60 }
          ]
        }
      ]
    },

    {
      id: "nealko",
      nazev: "Nealko",
      popis: "Limonády, minerálky, toniky, džusy a drinky bez alkoholu.",
      skupiny: [
        {
          nazev: "Nealkoholické drinky",
          polozky: [
            { nazev: "Virgin Mojito", popis: "třtinový cukr, limeta, máta, soda, jablečný džus", cena: 85 },
            { nazev: "Virgin Piña Colada", popis: "ananasový džus, smetana, kokosový sirup", cena: 70 },
            { nazev: "Atomic Cat", popis: "pomerančový džus, grenadina, tonic, pomeranč", cena: 70 },
            { nazev: "Virgin Arancia Spritz", popis: "Ramazzotti Aperitivo Arancia 0,0 %, tonic, pomeranč", cena: 85 }
          ]
        },
        {
          nazev: "Limonády, voda a džusy",
          polozky: [
            { nazev: "Madami limonády", popis: "dle nabídky", objem: "", cena: 70 },
            { nazev: "Americká limonáda", popis: "", objem: "", cena: 90 },
            { nazev: "Mattoni", popis: "neperlivá, jemně perlivá nebo perlivá", objem: "0,33 l", cena: 40 },
            { nazev: "Coca-Cola", popis: "", objem: "0,33 l", cena: 50 },
            { nazev: "Fanta", popis: "", objem: "0,33 l", cena: 50 },
            { nazev: "Sprite", popis: "", objem: "0,33 l", cena: 50 },
            { nazev: "Schweppes Indian Tonic", popis: "", objem: "0,25 l", cena: 50 },
            { nazev: "Schweppes Ginger Ale", popis: "", objem: "0,25 l", cena: 50 },
            { nazev: "Fuze Tea", popis: "broskev", objem: "0,25 l", cena: 50 },
            { nazev: "Fever-Tree", popis: "Ginger Beer, Mediterranean Tonic nebo Pink Grapefruit", objem: "0,2 l", cena: 65 },
            { nazev: "Red Bull", popis: "dle nabídky", objem: "0,25 l", cena: 65 },
            { nazev: "Džus", popis: "pomeranč, mango, jablko, ananas, jahoda nebo brusinka", objem: "0,1 l", cena: 15 },
            { nazev: "Džbán vody", popis: "ovoce a led", objem: "", cena: 40 }
          ]
        }
      ]
    },

    {
      id: "kava",
      nazev: "Káva a čaj",
      popis: "Na začátek večera i na odpolední pauzu.",
      skupiny: [
        {
          nazev: "Káva",
          polozky: [
            { nazev: "Espresso", cena: 50 }, { nazev: "Lungo", cena: 50 },
            { nazev: "Americano", cena: 50 }, { nazev: "Cappuccino", cena: 58 },
            { nazev: "Latte macchiato", cena: 68 }, { nazev: "Turecká káva", cena: 40 },
            { nazev: "Ledová káva", cena: 68 }
          ]
        },
        {
          nazev: "Čaj",
          polozky: [
            { nazev: "Ahmad Tea", popis: "černý, ovocný nebo zelený", cena: 40 },
            { nazev: "Zázvorový čaj", popis: "", cena: 65 }
          ]
        }
      ]
    }
  ]
};
