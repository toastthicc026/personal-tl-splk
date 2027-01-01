/* ============================================================
   MOBUDDY CALLS
   ------------------------------------------------------------
   A list of characters that have calls. Each character's `id`
   must match a key in data/characters.js.

   hidden : true -> hides that character (or that call) without
            deleting it

   CALL
     id    : unique slug for this call (used in the URL)
     title : shown in the call list and on the player page
     audio : path to the audio file, e.g.
             "assets/audio/linkr-road-lv2.mp3"
             Leave "" to show "Audio coming soon" — the transcript
             still works.
     lines : the translated text, in order.

             To make the text follow the audio line by line, add a
             time in seconds to each line:
                 { t: 0,  text: "..." }
                 { t: 4.2, text: "..." }
             Lines light up as the audio plays, and clicking a line
             jumps to that moment.

             If no line has a `t`, all lines are shown together in
             one text box instead.

             Optional: add `who: "character-id"` to a line to show
             who is speaking (for example when someone else talks).
   ============================================================ */

window.CALLS = [
  {
    id: "noah-slugger",
    hidden: false,
    calls: [
      {
        id: "linkr-road-lv-2",
        title: "Linkr Road Lv 2 Call",
        audio: "",
        lines: [
          { t: 0, text: "Sample call line one — replace this with the translated line." },
          { t: 4, text: "Sample call line two — the highlight follows the audio timestamps." },
          { t: 8, text: "Sample call line three — click a line to jump to that moment." },
          { t: 12, text: "Sample call line four — replace with the rest of the call." }
        ]
      },
      {
        id: "7500-fans-gathered",
        title: "7500 Fans Gathered Call",
        audio: "",
        lines: [
          { text: "Sample call text for the 7500 fans gathered call — without timestamps, the whole translation is shown together in one box." },
          { text: "Replace this with the translated call text." }
        ]
      }
    ]
  },
  {
    id: "chan-rosieriste",
    hidden: false,
    calls: [
      {
        id: "memory-card-level",
        title: "Memory Card Level Call",
        audio: "",
        lines: [
          { text: "Sample call text for the Memory Card level call." },
          { text: "Replace these lines with the translated call text." }
        ]
      }
    ]
  }
];
