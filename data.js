/* =====================================================
   EDIT THIS FILE to update the site.
   You should not need to touch the other files.
   Keep the quotes and commas exactly where they are.
   ===================================================== */

const SITE = {
  // Your Throne (or other) page. Leave "" to hide the support section.
  supportUrl: "",

  // Add a channel by copying a { } line. Leave url "" and it says "Link coming soon".
  channels: [
    { name: "Rium Again", about: "The new channel.", url: "https://www.youtube.com/@riumlive" },
    { name: "Rium | リウム", about: "The old channel.", url: "https://www.youtube.com/@riumshirazaki" },
  ],

  // Homepage animations. Put a square .mp4 in the clips folder and write its name here.
  // Example: hello: "clips/hello.mp4". While it is "", the still picture shows instead.
  // Add a .jpg of the first frame with the same name to show while it loads.
  // Only upload rendered videos. Never upload the .vrm, .blend, .fbx or .glb model.
  clips: { hello: "clips/hello.mp4", videos: "clips/videos.mp4", novel: "clips/novel.mp4", game: "clips/game.mp4", wishlist: "clips/wishlist.mp4" },

  // Paste normal YouTube links here, newest first. Leave empty to show a short note.
  // Example: { title: "My video", url: "https://youtu.be/XXXXXXXXXXX" },
  videos: [
    { title: "Rover saves Cartwheel", url: "https://www.youtube.com/watch?v=j2aZ4qppxr8" },
    { title: "Rover hears Cartwheel's request..", url: "https://www.youtube.com/watch?v=wM_W-HChwwY" },
    { title: "Can you guess my favorite Gacha MC?", url: "https://www.youtube.com/watch?v=Dek9c4DUKAo" },
    { title: "Wuthering Waves: Beating Sigilium!", url: "https://www.youtube.com/watch?v=w8-wVEDlfvE" },
    { title: "Wuthering Waves: Meeting Aemeath for the first time!", url: "https://www.youtube.com/watch?v=PADMyjBq_qE" },
    { title: "NTE: Small SHINKU pulling stream!", url: "https://www.youtube.com/watch?v=ruZmT-VWKYM" },
  ],

  // Games shown on the YouTube page.
  playing: ["Wuthering Waves", "Neverness to Everness", "Arknights: Endfield", "Punishing: Gray Raven", "Silver Palace"],

  // What Rium says when someone pokes him on the YouTube page.
  says: [
    "Hey. Personal space.",
    "Five more minutes.",
    "The glasses thing? Totally on purpose.",
    "I'll start that game tomorrow. Probably.",
    "Average at most things. Great at naps.",
    "Okay, one more pull. Last one.",
    "You're still here? ...Thanks.",
  ],

  // The novel page. Everything on it is here, so you can change it as the book changes.
  novel: {
    readUrl: "",   // link to the first chapter, once the rewrite is out
    status: "Being rewritten. It's going about as smoothly as the apocalypse.",

    premiseTitle: "It starts with a dream",
    premise: [
      "Rian Kaivalya keeps having the same one. An old shack, a dried-up lake, and a table with sixteen chairs that don't match.",
      "He tells himself it means nothing. People have strange dreams. They just don't usually have the same one this many times.",
      "Then comes a Monday. The boring kind, the kind nobody remembers. He is going to remember every minute of it.",
    ],

    // Character select. Pictures live in the cards folder: art: "cards/rian.jpg" is the big one,
    // and "cards/rian-small.jpg" next to it is the little face. While art is "", a drawn emblem shows.
    // color is the light the page takes on when that character is picked.
    // Quotes are lines from the new book. Leave quote "" until a character has a line you like.
    castTitle: "Choose your character",
    cast: [
      { name: "Rian Kaivalya", role: "The overthinker", icon: "cleavers", color: "#cfc9e0", art: "cards/rian.jpg",
        text: "Petty, jealous, and too polite to say when he has a bad feeling. He has a bad feeling.", quote: "Are those goblins?" },
      { name: "Sael Ravien", role: "The best friend", icon: "blade", color: "#ff5257", art: "cards/sael.jpg",
        text: "Red hair, headphones, an armful of Poko-Pops. Went to the washroom before class. Still in the washroom.", quote: "" },
      { name: "Seris Lumis", role: "The one who notices", icon: "notebook", color: "#c3aef0", art: "cards/seris.jpg",
        text: "Would rather be finishing her book. Sees everything anyway.", quote: "It's almost as if something doesn't want us to see out." },
      { name: "Kaien Draxil", role: "The one at the door", icon: "egg", color: "#ff9f55", art: "cards/kaien.jpg",
        text: "Biggest in the year. Already eating his lunch. Honestly worried about Sael's stomach.", quote: "I won't let them in!" },
      { name: "Arven", role: "The one who isn't panicking", icon: "coin", color: "#a071ff", art: "cards/arven.jpg",
        text: "Makes coins disappear. Has a new pet name for Rian every hour.", quote: "If this is a prank, I'm impressed with the budget." },
      { name: "Lysira Caelum", role: "The history teacher", icon: "map", color: "#e8a196", art: "cards/lysira.jpg",
        text: "Brought an ancient map to class. The animals on it never existed.", quote: "Away from the windows and the door." },
      { name: "Torrik Halven", role: "The PE teacher", icon: "whistle", color: "#f0704a", art: "cards/torrik.jpg",
        text: "Had 29 students out on the back field this morning. Plans to keep all of them.", quote: "Move! Run inside the school!" },
      { name: "Aeryn Shizuka", role: "The quiet one", icon: "feather", color: "#ff93ba", art: "cards/aeryn.jpg",
        text: "Archery. A braid, a very good view from the roof, and almost nothing to say about it.", quote: "" },
      { name: "Phainon Zephiren", role: "The loud one", icon: "juice", color: "#ffd486", art: "cards/phainon.jpg",
        text: "Boxing club. If he does something, it gets a name, and he yells it.", quote: "" },
      { name: "Kysera Solvire", role: "The one with the crystals", icon: "crystal", color: "#7fdcec", art: "cards/kysera.jpg",
        text: "Twin buns, bad puns. Her favourite stone is called Qera, and there's something odd about it.", quote: "" },
      { name: "Tavion Veytris", role: "The one who prepared", icon: "goggles", color: "#45e0c6", art: "cards/tavion.jpg",
        text: "Goggles, wires, and a survival plan nobody asked to hear. They're about to ask.", quote: "" },
      { name: "?????", role: "Not from the school", icon: "sword", color: "#9d97b8", art: "cards/unknown.jpg",
        text: "A long coat torn at the hem, and a sword as tall as he is. Doesn't stay to explain.", quote: "" },
    ],

    // Each one stays covered until someone uncovers it.
    lore: [
      { title: "The table", text: "Sixteen chairs, none of them matching, beside a lake with no water in it. Who are they for?" },
      { title: "The map", text: "Dinosaurs left fossils. The creatures on Ms. Caelum's map left nothing behind, except the map." },
      { title: "The windows", text: "Glassy, like slate. You look out, and the only thing looking back is you." },
      { title: "The man in the dream", text: "White hair, a limp, and somewhere important to be. Rian has never told anyone about him. Not even Sael." },
    ],

    rulesTitle: "Signs Rian noticed on Monday morning",
    rules: [
      "The dogs. Since five. Without a break.",
      "The neighbour and his axe. Not one word.",
      "Every animal in Larkhaven, heading south-west.",
      "Hardly anyone on the streets.",
      "The sky. It's probably fine.",
    ],

    lastWord: "But I'll be damned, the sky had cracks.",
  },

  // "Which character are you?" In each answer, the first name gets 3 points and the second gets 1.
  // The names are the picture names in the cards folder.
  quiz: {
    questions: [
      { ask: "The dogs outside have been howling since five in the morning. You:", answers: [
        ["Notice. Worry. Tell nobody.", "rian", "seris"],
        ["Put your headphones on. Problem solved.", "sael", "aeryn"],
        ["Howl back. They respect it.", "phainon", "arven"],
        ["Smile. You packed for this in March.", "tavion", "torrik"],
        ["Have breakfast. Then a second one, in case.", "kaien", "kysera"] ] },
      { ask: "The sky turns a colour it shouldn't be. Your first words:", answers: [
        ["\"Ooh. Shiny.\"", "kysera", "kaien"],
        ["\"I've read about this somewhere.\"", "lysira", "seris"],
        ["\"That's three things wrong today. I'm writing them down.\"", "seris", "tavion"],
        ["\"Wow. They really spent money on this one.\"", "arven", "sael"],
        ["Nothing. You saw it ten minutes ago.", "aeryn", "rian"] ] },
      { ask: "Something is banging on the classroom door. You:", answers: [
        ["Stand in front of it. It's not getting in.", "kaien", "torrik"],
        ["\"Everyone behind me. NOW.\"", "torrik", "lysira"],
        ["Punch it. But name the punch first.", "phainon", "tavion"],
        ["Look for the other way out.", "seris", "aeryn"],
        ["\"Who is it?\" In a very polite voice.", "arven", "rian"] ] },
      { ask: "Quick, grab something to defend yourself with:", answers: [
        ["The heaviest history book in the room.", "lysira", "rian"],
        ["Craft scissors and a lot of confidence.", "kysera", "arven"],
        ["A whistle. That's all you've ever needed.", "torrik", "phainon"],
        ["Something you built. It might explode.", "tavion", "kysera"],
        ["Distance.", "aeryn", "sael"] ] },
      { ask: "Your friend went to the washroom ages ago and still isn't back. You:", answers: [
        ["You are the friend.", "sael", "kaien"],
        ["Overthink it for ten minutes, then go.", "rian", "torrik"],
        ["Worry about their stomach. Out loud. In front of everyone.", "kaien", "kysera"],
        ["Run there. Announce that you're running there.", "phainon", "lysira"],
        ["Slide a note under the door. It says \"ok?\"", "aeryn", "seris"] ] },
    ],
    results: {
      rian: "You had a bad feeling about this hours ago. You didn't mention it, because what if you were wrong? You were not wrong.",
      sael: "Loud about small things, quiet about big ones. You insult your friends every day and you'd be the first one through the door for them.",
      seris: "You'd rather be reading. You've also already spotted three problems and put them in order.",
      kaien: "You'd feed everyone in the room, then stand in the doorway so nothing gets past you.",
      arven: "Nobody can tell when you're joking. You've noticed. You like it that way.",
      lysira: "You know the story behind everything, and you stay calm when nobody else does. You also lose your own sentences halfway throu",
      torrik: "You shout because you care. Nobody gets left behind, and nobody gets to argue about it.",
      aeryn: "You've said four words today. Three of them were necessary.",
      phainon: "You have never entered a room quietly. Everything you do has a name, and everyone within two streets knows it.",
      kysera: "When you're nervous, you make a pun. When you're really nervous, you make four.",
      tavion: "You've been ready for the end of the world for years. You're a little too happy that it's here.",
    },
  },

  // Add milestones as lines of text. The section stays hidden while this is empty.
  // Example: "Reached 100 subscribers",
  achievements: [
  ],

  // Got something? Change got: false to got: true.
  // The outline on the wishlist page desk fills in, and the card says thank you.
  wishlist: [
    { id: "ram", name: "G.Skill Ripjaws S5 16GB DDR5 5200MHz CL40", price: 24499, got: false,
      amazon: "https://www.amazon.in/dp/B0CB8Q4LKY", flipkart: "",
      other: { name: "MD Computers", url: "https://mdcomputers.in/product/g-skill-ram-ripjaws-s5-16gb-ddr5-f5-5200j4040a16gx1-rs5k" } },
    { id: "light", name: "Kreo Slab Light", price: 1999, got: false,
      amazon: "https://amzn.in/d/09AaaJld", flipkart: "https://dl.flipkart.com/s/zazI7KuuuN" },
    { id: "arm", name: "MountUp Monitor Arm", price: 2999, got: false,
      amazon: "https://amzn.in/d/072J6yws", flipkart: "" },
    { id: "webcam", name: "Kreo Owl FHD Webcam", price: 3799, got: false,
      amazon: "https://amzn.in/d/06jzvFdo", flipkart: "https://dl.flipkart.com/s/7I8qpLNNNN" },
    { id: "mouse", name: "HyperX Pulsefire Haste 2", price: 3690, got: false,
      amazon: "https://amzn.in/d/0cAlEpp3", flipkart: "" },
    { id: "keyboard", name: "EvoFox Katana X2", price: 1899, got: false,
      amazon: "https://amzn.in/d/0eO4UZ2t", flipkart: "https://dl.flipkart.com/s/zU7hxhuuuN" },
    { id: "mousepad", name: "EvoFox XXL Mousepad", price: 549, got: false,
      amazon: "https://amzn.in/d/0cxdEtBg", flipkart: "https://dl.flipkart.com/s/zUWdyCuuuN" },
    { id: "mic", name: "FIFINE K669B Mic", price: 2790, got: true,
      amazon: "https://amzn.in/d/07ovGMdM", flipkart: "https://dl.flipkart.com/s/7!XWo6NNNN" },
    { id: "headphones", name: "Razer BlackShark V2 X", price: 4499, got: true,
      amazon: "https://amzn.in/d/0hzmNQyw", flipkart: "" },
    { id: "phone", name: "iQOO 15 (16GB / 512GB)", price: 79999, got: true,
      amazon: "https://amzn.in/d/0auwZ6Yh", flipkart: "https://dl.flipkart.com/s/zTsOwsuuuN" },
    { id: "chair", name: "Astride Office Chair", price: 4999, got: true,
      amazon: "https://amzn.in/d/06FuKDm0", flipkart: "https://dl.flipkart.com/s/zURNzCuuuN" },
  ],
};
