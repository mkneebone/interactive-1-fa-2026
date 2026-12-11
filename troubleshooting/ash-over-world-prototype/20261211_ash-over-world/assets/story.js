// Story object below including:
//  The screen is a grid: 6 columns across, 4 rows down.
//  (Press "g" to see it.)
//
//  For the picture, the text and the choices you say:
//    col     = which column it starts in (1 is the left edge)
//    row     = which row it starts in    (1 is the top)
//    colSpan = how many columns wide it is
//    rowSpan = how many rows tall it is
//
//  Each choice gets its own grid square inside "choices".
//  "goTo" is the name of the scene that choice takes you to.
//  "sound" (optional) is a sound that plays when that choice is clicked,
//  like { say: "knock on it...", goTo: "knock", sound: "knock.mp3" }.
//  Sounds live in the assets/sounds folder.
//
//  To add a new scene: copy one, give it a new name,
//  and add a choice somewhere with goTo: "your new name".
//  Pictures live in the assets/gifs folder.

const scenes = {
  dorm: {
    picture: { file: "DormRoom2.gif", col: 1, row: 2, colSpan: 3, rowSpan: 3 },
    text: {
      words:
        "Your head is pounding... It feels like you fell but you can’t grasp how far. Before you appears to be a room, there’s an intact ceiling and no visible way in from up there. It’s very clearly a bedroom, with yourself being positioned on the bed but you have no idea who it belongs to. You can make out a window to your left but not much more.",
      col: 5,
      row: 1,
      colSpan: 2,
      rowSpan: 3,
    },
    choices: {
      col: 5,
      row: 4,
      colSpan: 2,
      rowSpan: 1,
      options: [{ say: "check the window...", goTo: "window" }],
    },
  },

  window: {
    picture: { file: "Window.gif", col: 3, row: 1, colSpan: 4, rowSpan: 3 },
    text: {
      words:
        "It’s dark out. There’s some kind of building there that still has it’s lights on. You’re high up. A small fear starts bubbling up in you that you might fall even when the window is closed.",
      col: 1,
      row: 1,
      colSpan: 2,
      rowSpan: 3,
    },
    choices: {
      col: 3,
      row: 4,
      colSpan: 2,
      rowSpan: 1,
      options: [
        { say: "knock on it...", goTo: "knock", sound: "knock.mp3" },
        { say: "try to break it...", goTo: "break" },
      ],
    },
  },

  knock: {
    picture: { file: "Window.gif", col: 3, row: 1, colSpan: 4, rowSpan: 3 },
    text: {
      words:
        "Knock... Knock... Knock... There’s no response except for the ambient sounds of a city.",
      col: 1,
      row: 1,
      colSpan: 2,
      rowSpan: 3,
    },
    choices: {
      col: 3,
      row: 4,
      colSpan: 2,
      rowSpan: 1,
      options: [
        { say: "try to break it...", goTo: "break" },
        { say: "back to the room...", goTo: "dormAgain" },
      ],
    },
  },

  break: {
    picture: { file: "Window.gif", col: 3, row: 1, colSpan: 4, rowSpan: 3 },
    text: {
      words:
        "You feel feeble. Each hit to the window seems as though it would break your hand instead.",
      col: 1,
      row: 1,
      colSpan: 2,
      rowSpan: 3,
    },
    choices: {
      col: 3,
      row: 4,
      colSpan: 2,
      rowSpan: 1,
      options: [
        { say: "knock on it...", goTo: "knock", sound: "knock.mp3" },
        { say: "back to the room...", goTo: "dormAgain" },
      ],
    },
  },

  dormAgain: {
    picture: { file: "DormRoom2.gif", col: 2, row: 2, colSpan: 4, rowSpan: 3 },
    text: {
      words:
        "You turn away from the window. The room is just as quiet as before.",
      col: 1,
      row: 1,
      colSpan: 4,
      rowSpan: 1,
    },
    choices: {
      col: 5,
      row: 1,
      colSpan: 2,
      rowSpan: 1,
      options: [],
    },
  },
};

// The first scene when loading the site
const firstScene = "dorm";

// The soundscape: one sound that loops quietly the whole time.
// Put the file in assets/sounds. Change the volume from 0 (silent) to 1 (full).
const soundscape = { file: "soundscape.mp3", volume: 0.4 };
