/* ============================================================
   CHARACTERS
   ------------------------------------------------------------
   Every character used anywhere on the site is listed here.
   The key (e.g. "noah-slugger") is used in the other data files.

   Names are the official English names from the game's master
   data (mst_character). The 15 main characters are listed first
   (grouped by their unit), then the side characters.

   color     : the character's PERSONAL COLOR, sampled from the
               official "Sparkrider's Relationship Chart" images
               (the text boxes / character background boxes).
               Used for dialogue bubbles, avatar tiles, etc.
   team      : unit / group name
   teamColor : the GROUP COLOR, sampled from the same charts.
   image     : optional picture. Leave empty ("") for an automatic
               initial-letter avatar, or use a path such as
               "assets/images/characters/noah-slugger.png"
   handle    : shown under the name on ShareStar posts

   (Side characters El, Rutie and Maeka have no published chart
   colors yet — their pastel colors are placeholders.)
   ============================================================ */

window.CHARACTERS = {

  /* ---------- UPbeats! ---------- */

  "neo-michell": {
    name: "Neo Michell",
    color: "#f43a34",
    team: "UPbeats!",
    teamColor: "#ed2946",
    image: "",
    handle: "@neo_michell"
  },
  "hugh-gardner": {
    name: "Hugh Gardner",
    color: "#c2cc0d",
    team: "UPbeats!",
    teamColor: "#ed2946",
    image: "",
    handle: "@hugh_gardner"
  },
  "didi-cedric-byrd": {
    name: "Didi Cedric Byrd",
    color: "#34d4f3",
    team: "UPbeats!",
    teamColor: "#ed2946",
    image: "",
    handle: "@didi_byrd"
  },
  "rasca-moncrief": {
    name: "Rasca Moncrief",
    color: "#a4692a",
    team: "UPbeats!",
    teamColor: "#ed2946",
    image: "",
    handle: "@rasca_moncrief"
  },
  "ranka-monck": {
    name: "Ranka Monck",
    color: "#dc8901",
    team: "UPbeats!",
    teamColor: "#ed2946",
    image: "",
    handle: "@ranka_monck"
  },

  /* ---------- aMazINC. ---------- */

  "laughta-vox": {
    name: "Laughta Vox",
    color: "#a2ec01",
    team: "aMazINC.",
    teamColor: "#764a74",
    image: "",
    handle: "@laughta_vox"
  },
  "shu-ayakashi": {
    name: "Shu Ayakashi",
    color: "#15c1d1",
    team: "aMazINC.",
    teamColor: "#764a74",
    image: "",
    handle: "@shu_ayakashi"
  },
  "noah-slugger": {
    name: "Noah Slugger",
    color: "#e9da11",
    team: "aMazINC.",
    teamColor: "#764a74",
    image: "",
    handle: "@noah_slugger"
  },

  /* ---------- Endelore ---------- */

  "lisse-courage": {
    name: "Lisse Courage",
    color: "#e3c11b",
    team: "Endelore",
    teamColor: "#22486b",
    image: "",
    handle: "@lisse_courage"
  },
  "chan-rosieriste": {
    name: "Chan Rosieriste",
    color: "#3a4ca4",
    team: "Endelore",
    teamColor: "#22486b",
    image: "",
    handle: "@chan_rosieriste"
  },
  "nicolas-vanitere": {
    name: "Nicolas Vanitere",
    color: "#ac1b13",
    team: "Endelore",
    teamColor: "#22486b",
    image: "",
    handle: "@nicolas_vanitere"
  },
  "sous-chevliel": {
    name: "Sous Chevliel",
    color: "#527b3c",
    team: "Endelore",
    teamColor: "#22486b",
    image: "",
    handle: "@sous_chevliel"
  },

  /* ---------- Midveil ---------- */

  "elie-cendrillon": {
    name: "Elie Cendrillon",
    color: "#93d3f4",
    team: "Midveil",
    teamColor: "#b2eeed",
    image: "",
    handle: "@elie_cendrillon"
  },
  "ash-fragile": {
    name: "Ash Fragile",
    color: "#94e3ca",
    team: "Midveil",
    teamColor: "#b2eeed",
    image: "",
    handle: "@ash_fragile"
  },
  "rent-fragile": {
    name: "Rent Fragile",
    color: "#dbb6f5",
    team: "Midveil",
    teamColor: "#b2eeed",
    image: "",
    handle: "@rent_fragile"
  },

  /* ---------- Side characters ---------- */

  "el": {
    name: "El",
    color: "#dcc8a8",
    image: "",
    handle: "@el"
  },
  "rutie": {
    name: "Rutie",
    color: "#f5cba8",
    image: "",
    handle: "@rutie"
  },
  "maeka": {
    name: "Maeka",
    color: "#cfe3a8",
    image: "",
    handle: "@maeka"
  }
};
