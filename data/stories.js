/* ============================================================
   STORIES — Personal Story, Memory / Card Story, Event Story
   ------------------------------------------------------------
   Each category is a list of entries.

   PERSONAL STORY / MEMORY STORY entries
     id       : a character key from data/characters.js
     hidden   : true -> hide this entry without deleting it
     chapters : list of chapters (see below)

   EVENT STORY entries (events are not characters)
     id       : any unique slug, e.g. "summer-event"
     name     : event name
     subtitle : optional small line under the name
     color    : accent color for the placeholder portrait
     image    : optional image path
     hidden   : true -> hide it
     chapters : list of chapters

   CHAPTER
     id     : unique within this entry (used in the URL)
     title  : shown on the chapter pill and table of contents
     hidden : true -> hide this chapter
     lines  : list of lines, in order. Three types:

       { type: "dialogue",  who: "noah-slugger", text: "..." }
           -> speech bubble in that character's personal color
       { type: "narration", text: "..." }
           -> grey pointed bar
       { type: "place",     text: "..." }
           -> grey ribbon (place / setting)

   All chapter text below is placeholder copy — replace it with
   your translations. Add as many chapters and lines as you like.
   The 15 main characters all appear under Personal Story; the
   ones with `chapters: []` show "Chapters coming soon".
   ============================================================ */

window.STORIES = {

  /* ---------------- Personal Story ---------------- */
  personal: [
    {
      id: "neo-michell",
      hidden: false,
      chapters: []
    },
    {
      id: "hugh-gardner",
      hidden: false,
      chapters: []
    },
    {
      id: "didi-cedric-byrd",
      hidden: false,
      chapters: []
    },
    {
      id: "rasca-moncrief",
      hidden: false,
      chapters: []
    },
    {
      id: "ranka-monck",
      hidden: false,
      chapters: []
    },
    {
      id: "laughta-vox",
      hidden: false,
      chapters: []
    },
    {
      id: "shu-ayakashi",
      hidden: false,
      chapters: []
    },
    {
      id: "noah-slugger",
      hidden: false,
      chapters: [
        {
          id: "1",
          title: "Chapter 1",
          lines: [
            { type: "place", text: "Place / setting" },
            { type: "narration", text: "Sample narration — replace this with the translated narration for this scene." },
            { type: "dialogue", who: "noah-slugger", text: "Sample dialogue. Replace this with Noah's translated line." },
            { type: "dialogue", who: "chan-rosieriste", text: "Sample reply — this bubble uses Chan's personal color." },
            { type: "dialogue", who: "noah-slugger", text: "Each bubble automatically takes the color of whoever is speaking." }
          ]
        },
        {
          id: "2",
          title: "Chapter 2",
          lines: [
            { type: "place", text: "Backstage" },
            { type: "narration", text: "Sample narration for Chapter 2." },
            { type: "dialogue", who: "noah-slugger", text: "Replace this with the next translated line." },
            { type: "dialogue", who: "noah-slugger", text: "Add as many lines as you need — the page grows to fit." }
          ]
        }
      ]
    },
    {
      id: "lisse-courage",
      hidden: false,
      chapters: []
    },
    {
      id: "chan-rosieriste",
      hidden: false,
      chapters: [
        {
          id: "1",
          title: "Chapter 1",
          lines: [
            { type: "place", text: "Practice room" },
            { type: "narration", text: "Sample narration for Chan's first chapter." },
            { type: "dialogue", who: "chan-rosieriste", text: "Sample dialogue — replace with Chan's translated line." },
            { type: "dialogue", who: "noah-slugger", text: "Sample reply from Noah in his yellow bubble." }
          ]
        }
      ]
    },
    {
      id: "nicolas-vanitere",
      hidden: false,
      chapters: []
    },
    {
      id: "sous-chevliel",
      hidden: false,
      chapters: []
    },
    {
      id: "elie-cendrillon",
      hidden: false,
      chapters: []
    },
    {
      id: "ash-fragile",
      hidden: false,
      chapters: []
    },
    {
      id: "rent-fragile",
      hidden: false,
      chapters: []
    }
  ],

  /* ---------------- Memory / Card Story ---------------- */
  memory: [
    {
      id: "noah-slugger",
      hidden: false,
      chapters: [
        {
          id: "1",
          title: "Memory Card",
          lines: [
            { type: "place", text: "Place / setting" },
            { type: "narration", text: "Sample narration for a Memory / Card story." },
            { type: "dialogue", who: "noah-slugger", text: "Sample dialogue — replace with the translated memory story." }
          ]
        }
      ]
    }
  ],

  /* ---------------- Event Story ---------------- */
  event: [
    {
      id: "event-1",
      name: "Placeholder Event",
      subtitle: "Sample event entry — rename me in data/stories.js",
      color: "#8ac8cf",
      image: "",
      hidden: false,
      chapters: [
        {
          id: "1",
          title: "Chapter 1",
          lines: [
            { type: "place", text: "Event stage" },
            { type: "narration", text: "Sample event narration — replace with the translated event story." },
            { type: "dialogue", who: "noah-slugger", text: "Sample event dialogue." },
            { type: "dialogue", who: "chan-rosieriste", text: "Sample event reply." }
          ]
        }
      ]
    }
  ]
};
