// Ash this code makes the story work. You don't need to change it, but I've commented on what the different parts do if to help understand it.
// The story content is in story.js.

const picture = document.querySelector("#picture");
const text = document.querySelector("#text");
const choices = document.querySelector("#choices");

// Place content on the grid using col, row, colSpan and rowSpan
function place(thing, spot) {
  thing.style.gridColumn = spot.col + " / span " + spot.colSpan;
  thing.style.gridRow = spot.row + " / span " + spot.rowSpan;
}

// Display a scene.
// "name" is a placeholder for the scene's name from story.js, like "dorm" or "window".
function show(name) {
  // Find that scene in story.js
  const scene = scenes[name];

  // PICTURE: swap in the scene's gif, then move it to its spot on the grid
  const newPicture = "assets/gifs/" + scene.picture.file;

  // Only swap if it's a different gif from the one showing now
  if (picture.getAttribute("src") !== newPicture) {
    // hide it, so the old gif doesn't show while the new one gets ready
    picture.style.visibility = "hidden";
    picture.src = newPicture;

    // when the new gif is ready, show it again
    picture.decode().then(function () {
      picture.style.visibility = "visible";
    });
  }
  place(picture, scene.picture);

  // TEXT: swap in the scene's words, then move them to their spot on the grid
  text.textContent = scene.text.words;
  place(text, scene.text);

  // CHOICES: first remove the buttons from the last scene,
  // then move the choices box to its spot on the grid
  choices.innerHTML = "";
  place(choices, scene.choices);

  // Make a button for each option in the scene.
  // "for ... of" means: do the steps inside { } once for every option.
  for (const option of scene.choices.options) {
    // make a new, empty button
    const button = document.createElement("button");

    // write the option's words on it, like "check the window..."
    button.textContent = option.say;

    // when it's clicked, play its sound (if it has one),
    // then show the scene named in "goTo"
    button.onclick = function () {
      if (option.sound) {
        playSound(option.sound);
      }
      show(option.goTo);
    };

    // put the button on the page
    choices.append(button);
  }
}

// SOUNDS
// "muted" is true when the sound is switched off (press "m")
let muted = false;

// Play a sound from the assets/sounds folder once
function playSound(file) {
  if (muted) return;
  const sound = new Audio("assets/sounds/" + file);
  sound.play().catch(function () {
    console.warn("Couldn't play assets/sounds/" + file);
  });
}

// The soundscape loops the whole time. Its file and volume are set in story.js.
const soundscapeAudio = new Audio("assets/sounds/" + soundscape.file);
soundscapeAudio.loop = true;
soundscapeAudio.volume = soundscape.volume;

// Browsers don't let a page play sound until the person clicks or presses a key,
// so the soundscape starts the first time they do.
function startSoundscape() {
  soundscapeAudio.play().catch(function () {
    console.warn("Couldn't play assets/sounds/" + soundscape.file);
  });
}
document.addEventListener("pointerdown", startSoundscape, { once: true });
document.addEventListener("keydown", startSoundscape, { once: true });

// Load all the pictures at the start so they don't flicker
for (const name in scenes) {
  new Image().src = "assets/gifs/" + scenes[name].picture.file;
}

show(firstScene);

// Grid lines: press "g" to toggle
const gridLines = document.querySelector("#grid-lines");
for (let row = 1; row <= 4; row++) {
  for (let col = 1; col <= 6; col++) {
    const square = document.createElement("div");
    square.textContent = "col " + col + ", row " + row;
    gridLines.append(square);
  }
}
document.addEventListener("keydown", function (event) {
  if (event.key === "g" || event.key === "G") {
    gridLines.classList.toggle("off");
  }
});

// Sound: press "m" to mute or unmute
document.addEventListener("keydown", function (event) {
  if (event.key === "m" || event.key === "M") {
    muted = !muted;
    soundscapeAudio.muted = muted;
  }
});
