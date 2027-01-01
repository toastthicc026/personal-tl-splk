/* ============================================================
   SNAP SHARESTAR
   ------------------------------------------------------------
   Each entry is one Snap, plus the ShareStar post it belongs to.

   id      : unique slug for this Snap (used in the URL)
   title   : Snap name, e.g. "Link Ring"
   owner   : the character who owns this Snap — must match a key
             in data/characters.js. Their name is shown on the
             Snap card and above the ShareStar post.
   hidden  : true -> hide this Snap without deleting it
   image   : the Snap card image, e.g. "assets/images/snaps/link-ring.png"
             Leave "" for a pastel placeholder.
   caption : short Snap text shown under the card image
   post    : the ShareStar post
               text  : post text
               image : post image path, e.g.
                       "assets/images/sharestar/link-ring-post.png"
                       Leave "" for a pastel placeholder.
   replies : comments under the post — each one is
               { who: "character-id", text: "..." }
             (add `hidden: true` to hide a single reply)
   ============================================================ */

window.SHARESTAR = [
  {
    id: "link-ring",
    title: "Link Ring",
    owner: "elie-cendrillon",
    hidden: false,
    image: "",
    caption: "Sample Snap caption — replace with the translated Snap text.",
    post: {
      text: "Sample ShareStar post. Replace this with the translated post text — it can be as long as you need.",
      image: ""
    },
    replies: [
      { who: "noah-slugger", text: "Sample reply — replace with the translated reply." },
      { who: "chan-rosieriste", text: "Another sample reply." },
      { who: "elie-cendrillon", text: "Sample reply from the Snap's owner." }
    ]
  },
  {
    id: "happy-memory",
    title: "Happy Memory",
    owner: "rasca-moncrief",
    hidden: false,
    image: "",
    caption: "Second sample Snap — edit or hide it in data/sharestar.js.",
    post: {
      text: "Sample ShareStar post for the second Snap.",
      image: ""
    },
    replies: [
      { who: "chan-rosieriste", text: "Sample reply." },
      { who: "ranka-monck", text: "Sample reply from another character." }
    ]
  }
];
