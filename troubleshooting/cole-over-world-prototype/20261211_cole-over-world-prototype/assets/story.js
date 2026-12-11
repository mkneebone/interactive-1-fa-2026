// Inventory:
//   id:    short nickname the story uses to refer to the item
//   emoji: what shows in the slot
//   name:  what shows under the slots on hover/click
//   count: (optional) how many you have
const inventory = [
  { id: "mate", emoji: "🧉", name: "Yerba mate (empty)", count: 3 },
  { id: "studentId", emoji: "🪪", name: "Student ID" },
  { id: "phone", emoji: "📱", name: "Phone" },
  { id: "proteinBar", emoji: "🍫", name: "Protein bar" },
];

// Achievements:
// Shown in the header once unlocked. Hover the emoji to see the name.
const achievements = {
  ruleBreaker: { emoji: "🚪", name: "Rule Breaker: propped the door open" },
  snackAttack: { emoji: "🍫", name: "Snack Attack: ate the protein bar" },
  dj: { emoji: "🎧", name: "DJ: played a song" },
};

// Songs:
// Put the audio files in assets/audio/
const songs = {
  lofi: { title: "Lo-fi beats", file: "assets/audio/lofi.mp3" },
  punk: { title: "Punk rock", file: "assets/audio/punk.mp3" },
};

// Story:
// Every scene needs: image, map, text, options.
// Any option with next: "start" restarts the whole game (inventory, achievements, music).
// Optional extras a scene can have:
//   quote: "..."                         -> italic quote under the text
//   achievement: "ruleBreaker"           -> unlocks that achievement
//   getItem: { id, emoji, name }         -> adds an item to the inventory
//   useItems: { proteinBar: "ateBar" }   -> clicking that item in the inventory
//                                           uses it up and goes to that scene
//   songs: ["lofi", "punk"]              -> shows buttons to play those songs
const story = {
  start: {
    image: "assets/images/start.jpg",
    map: "assets/images/Hooper_rough_game_map_1st.png",
    text: [
      "You have to take a leak—all those yerba mates have finally caught up to you. You tuck anything that looks steal-able behind the desk in the center of the room and move to the door. You read the sign taped to the door:",
    ],
    quote:
      "“GC10 is a temperature-controlled room…Please do not prop the door open”",
    options: [
      {
        text: "Fuck that, don’t lock the door on us and we wouldn’t have to prop it open.",
        next: "choice1",
      },
      {
        text: "It doesn’t make a lot of sense for them to lock it, maybe they’ve changed the key-reader’s programming since last semester? If it does lock, you think you’d just have to go to campus security and ask them to unlock it.",
        next: "choice2",
      },
    ],
  },

  choice1: {
    image: "assets/images/choice1.jpg",
    map: "assets/images/Hooper_rough_game_map_1st.png",
    text: ["Story for choice 1."],
    achievement: "ruleBreaker",
    options: [
      { text: "Option 1A", next: "choice1a" },
      { text: "Option 1B", next: "choice1b" },
      { text: "(Example) Your stomach growls…", next: "hungry" },
    ],
  },

  choice2: {
    image: "assets/images/choice2.jpg",
    map: "assets/images/Hooper_rough_game_map_1st.png",
    text: ["Story for choice 2."],
    options: [
      { text: "Option 2A", next: "choice2a" },
      { text: "Option 2B", next: "choice2b" },
      { text: "(Example) Put some music on", next: "music" },
    ],
  },

  choice1a: {
    image: "assets/images/choice1a.jpg",
    map: "assets/images/Hooper_rough_game_map_1st.png",
    text: ["Story for choice 1A."],
    options: [{ text: "Start over", next: "start" }],
  },

  choice1b: {
    image: "assets/images/choice1b.jpg",
    map: "assets/images/Hooper_rough_game_map_1st.png",
    text: ["Story for choice 1B."],
    options: [{ text: "Start over", next: "start" }],
  },

  choice2a: {
    image: "assets/images/choice2a.jpg",
    map: "assets/images/Hooper_rough_game_map_1st.png",
    text: ["Story for choice 2A."],
    options: [{ text: "Start over", next: "start" }],
  },

  choice2b: {
    image: "assets/images/choice2b.jpg",
    map: "assets/images/Hooper_rough_game_map_1st.png",
    text: ["Story for choice 2B."],
    options: [{ text: "Start over", next: "start" }],
  },

  // Examples of new features, including: inventory, achievements, songs
  hungry: {
    image: "assets/images/hungry.jpg",
    map: "assets/images/Hooper_rough_game_map_1st.png",
    text: [
      "Your stomach growls. You haven’t eaten since breakfast.",
      "Maybe there’s something in your bag…",
    ],
    useItems: { proteinBar: "ateBar" },
    options: [{ text: "Ignore it and keep going", next: "choice1a" }],
  },

  ateBar: {
    image: "assets/images/ateBar.jpg",
    map: "assets/images/Hooper_rough_game_map_1st.png",
    text: [
      "You tear open the protein bar and eat it in three bites. Chalky, but it does the job.",
    ],
    achievement: "snackAttack",
    options: [{ text: "Keep going", next: "choice1a" }],
  },

  music: {
    image: "assets/images/music.jpg",
    map: "assets/images/Hooper_rough_game_map_1st.png",
    text: ["Your phone is on 12%, but who cares."],
    songs: ["lofi", "punk"],
    options: [{ text: "Keep going", next: "choice2a" }],
  },
};
