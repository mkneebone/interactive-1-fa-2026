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
    options: [
      { text: "Option 1A", next: "choice1a" },
      { text: "Option 1B", next: "choice1b" },
    ],
  },

  choice2: {
    image: "assets/images/choice2.jpg",
    map: "assets/images/Hooper_rough_game_map_1st.png",
    text: ["Story for choice 2."],
    options: [
      { text: "Option 2A", next: "choice2a" },
      { text: "Option 2B", next: "choice2b" },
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
};
