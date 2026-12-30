/* ==========================================================
   EDIT THIS FILE to manage your library. No other file needs
   changing when you add characters or lorebooks.

   1. Add the character/lorebook under "characters" / "lorebooks".
   2. Add its id to a section's "items" list inside a universe.
   3. Put its files in the folders named below.

   Folders:  assets/characters/   assets/lorebooks/
             downloads/cards/     downloads/json/
   ========================================================== */
window.LIBRARY = {

  /* ---- UNIVERSES (the pages the home-page cards link to) ----
     library.html?u=standalone  ->  "standalone"
     align: "left" or "right" puts the heading + line on that side.
     Sections show in this order, so you can mix characters and lorebooks. */
  universes: {
    "standalone": {
      title: "Standalone Cards",
      sections: [
        { title: "Group One", align: "left",  items: ["ronan", "char-5", "char-3", "char-4"] },
        { title: "Lorebooks", align: "left",  items: ["lore-1", "lore-2", "lore-3"] }
      ]
    },
    "soladis": {
      title: "Great Empire of Soladis Cards",
      sections: [
        { title: "Virelle", align: "left", items: ["roy", "char-5"] },
        { title: "Virelle Lorebooks", align: "left", items: ["lore-1"] },
        { title: "Draugsund", align: "left", items: ["roy", "char-5"] },
        { title: "Draugsund Lorebooks", align: "left", items: ["lore-2"] }
      ]
    },
    "university": {
      title: "St. Jude Cards",
      sections: [
        { title: "The Families", align: "left", items: ["roy", "char-5"] },
        { title: "The Families Lorebooks", align: "left", items: ["lore-1"] },
        { title: "MKK", align: "left", items: ["roy", "char-5"] },
        { title: "MKK Lorebooks", align: "left", items: ["lore-1"] }
      ]
    },
    "blackjack": {
      title: "BlackJack Cards",
      sections: [
        { title: "The Families", align: "left", items: ["roy", "char-5"] },
        { title: "The Families Lorebooks", align: "left", items: ["lore-1"] },
        { title: "MKK", align: "left", items: ["roy", "char-5"] },
        { title: "MKK Lorebooks", align: "left", items: ["lore-1"] }
      ]
    },
    "dreams": {
      title: "American Dream Cards",
      sections: [
        { title: "Wild West", align: "left", items: ["char-3", "char-6"] },
        { title: "Wild West Lorebooks", align: "left", items: ["lore-2", "lore-3"] }
      ]
    }
  },

  /* ---- CHARACTERS ----
     lorebooks: ids from the lorebooks list below. The "N lorebooks" count
     is worked out from this. Leave out any field you don't have; its
     button simply won't show. Separate description paragraphs with a blank line. */
  characters: {
    "ronan": {
      name: "Ronan",
      image: "assets/b3FkGa6ywgeFWvWKm36Ee.jpg",
      tags: ["stepcest", "DILF", "Male"],
      brief: "Your stepdad caught you sneaking out on Christmas Eve, and he ain't happy about it.",
      description: "Ronan is your overly obnoxious stepfather, an asshole who can only slap money at the problem. You are his stepchild, someone who he considers spoiled as fuck and entitled as hell. You're staying with him for the holiday season, and he hates that you express any sort of independence in this household without his permission",
      janitorUrl: "https://janitorai.com/characters/fb894889-cb53-4cfd-b425-c55e26e4330a_character-ronan-christmas-eve",
      cardFile: "cards/Ronan.card.png",
      jsonFile: "charjson/ronan.json",
      lorebooks: []
    },
    "roy": {
      name: "Roy",
      image: "assets/Jvjsu47rg8_gaAnkaFzw6.webp",
      tags: ["historical", "hurt/comfort"],
      brief: "You were promised to a god. Now you belong to a warlord.",
      description: "Roy isn't a soft man. He knows it. He's a blade, a weapon meant for war, nothing more. As one of the most competent knights among Aegis, he was assigned to complete this one task: take down a cult. After the four-year war that led to the breakdown of Soladis, cult practices have been banned all across Virelle, especially the practice of 'Bride of God', a brainwashing sacrificial ritual where select cult members are stripped of their identity, reducing their lives to believing they are meant to marry a god. The marriage? It involves the bride being killed. He saved you from being butchered.",
      janitorUrl: "https://janitorai.com/characters/20b710a4-9d46-43d2-b468-5b8ba754a41d_character-roy-gods-bride",
      cardFile: "cards/Roy.card.png",
      jsonFile: "charjson/Roy.json",
      lorebooks: []
    },
    "char-3": {
      name: "Character Three",
      image: "assets/characters/char-3.png",
      tags: ["Gothic", "Villain"],
      brief: "Teaser text for Character Three.",
      description: "Full description for Character Three.",
      janitorUrl: "https://janitorai.com/characters/your-link",
      cardFile: "downloads/cards/char-3.png",
      jsonFile: "downloads/json/char-3.json",
      lorebooks: ["lore-3"]
    },
    "char-4": {
      name: "Character Four",
      image: "assets/characters/char-4.png",
      tags: ["Romance"],
      brief: "Teaser text for Character Four.",
      description: "Full description for Character Four.",
      janitorUrl: "https://janitorai.com/characters/your-link",
      cardFile: "downloads/cards/char-4.png",
      jsonFile: "downloads/json/char-4.json",
      lorebooks: []
    },
    "char-5": {
      name: "Character Five",
      image: "assets/characters/char-5.png",
      tags: ["Sci-fi", "Found family"],
      brief: "Teaser text for Character Five.",
      description: "Full description for Character Five.",
      janitorUrl: "https://janitorai.com/characters/your-link",
      cardFile: "downloads/cards/char-5.png",
      jsonFile: "downloads/json/char-5.json",
      lorebooks: ["lore-2"]
    },
    "char-6": {
      name: "Character Six",
      image: "assets/characters/char-6.png",
      tags: ["Fantasy", "Court intrigue"],
      brief: "Teaser text for Character Six.",
      description: "Full description for Character Six.",
      janitorUrl: "https://janitorai.com/characters/your-link",
      cardFile: "downloads/cards/char-6.png",
      jsonFile: "downloads/json/char-6.json",
      lorebooks: ["lore-1", "lore-3"]
    }
  },

  /* ---- LOREBOOKS ----
     "Used by N characters" is worked out from the characters' lorebooks lists. */
  lorebooks: {
    "lore-1": {
      name: "Lorebook One",
      image: "assets/lorebooks/lore-1.png",
      tags: ["World", "Locations"],
      brief: "A short teaser about what this lorebook covers.",
      description: "Full description of the lorebook: what entries it has and how to use it.",
      janitorUrl: "https://janitorai.com/scripts/your-link",
      jsonFile: "downloads/json/lore-1.json"
    },
    "lore-2": {
      name: "Lorebook Two",
      image: "assets/lorebooks/lore-2.png",
      tags: ["History"],
      brief: "Teaser for Lorebook Two.",
      description: "Full description for Lorebook Two.",
      jsonFile: "downloads/json/lore-2.json"
    },
    "lore-3": {
      name: "Lorebook Three",
      image: "assets/lorebooks/lore-3.png",
      tags: ["Magic system"],
      brief: "Teaser for Lorebook Three.",
      description: "Full description for Lorebook Three.",
      jsonFile: "downloads/json/lore-3.json"
    }
  }
};
