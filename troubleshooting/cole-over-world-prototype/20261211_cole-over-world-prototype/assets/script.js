// Story //

const storyBox = document.querySelector("#story");
const answersBox = document.querySelector("#answers");
const sceneBox = document.querySelector("#scene");
const map = document.querySelector("#map");

let currentScene = null;

function showScene(name) {
  const scene = story[name];
  currentScene = scene;

  map.src = scene.map;

  sceneBox.innerHTML = `<img src="${scene.image}" alt="" />`;
  sceneBox.querySelector("img").onerror = () => {
    sceneBox.textContent = "Image goes in here: " + scene.image;
  };

  storyBox.innerHTML = "";
  scene.text.forEach((paragraph) => {
    storyBox.innerHTML += `<p>${paragraph}</p>`;
  });
  if (scene.quote) {
    storyBox.innerHTML += `<p class="quote">${scene.quote}</p>`;
  }

  answersBox.innerHTML = "<p>Options:</p>";
  scene.options.forEach((option) => {
    const button = document.createElement("button");
    button.className = "option";
    button.textContent = option.text;
    button.addEventListener("click", () => {
      if (option.next === "start") {
        // Going back to the start resets everything
        // (inventory, achievements, music) by reloading the page
        location.reload();
      } else {
        showScene(option.next);
      }
    });
    answersBox.append(button);
  });

  // Optional extras (see the notes at the top of story.js)
  if (scene.achievement) {
    unlock(scene.achievement);
  }
  if (scene.getItem) {
    addItem(scene.getItem);
  }
  if (scene.songs) {
    scene.songs.forEach((songId) => addSongButton(songId));
  }

  renderInventory();
  storyBox.scrollTop = 0;
}

// Inventory //

const slotsBox = document.querySelector("#slots");
const caption = document.querySelector("#caption");
const slotCount = 9;

function findItem(id) {
  return inventory.find((item) => item.id === id);
}

function addItem(newItem) {
  if (!findItem(newItem.id)) {
    inventory.push({ ...newItem });
  }
}

// Takes away one of the item (or the whole item if there's only one)
function removeItem(id) {
  const item = findItem(id);
  if (!item) return;

  if (item.count > 1) {
    item.count = item.count - 1;
  } else {
    inventory.splice(inventory.indexOf(item), 1);
  }
}

// Can this item be used in the current scene?
function canUse(item) {
  return currentScene.useItems && currentScene.useItems[item.id];
}

function clickItem(item) {
  if (canUse(item)) {
    const nextScene = currentScene.useItems[item.id];
    removeItem(item.id);
    showScene(nextScene); // this also redraws the inventory
  }
}

function showName(item) {
  caption.textContent = item ? item.name : "";
}

// Redraws all the slots from the inventory array
function renderInventory() {
  slotsBox.innerHTML = "";

  for (let i = 0; i < slotCount; i++) {
    const item = inventory[i];
    const slot = document.createElement("button");
    slot.className = "slot";

    if (item) {
      slot.textContent = item.emoji;
      if (item.count > 1) {
        slot.innerHTML += `<span class="count">${item.count}</span>`;
      }
      slot.addEventListener("click", () => clickItem(item));
    }

    slot.addEventListener("mouseenter", () => showName(item));
    slot.addEventListener("mouseleave", () => showName(null));
    slotsBox.append(slot);
  }

  showName(null);
}

// Achievements //

const achievementsBox = document.querySelector("#achievements");
const achievementCaption = document.querySelector("#achievement-caption");
const unlocked = [];

function unlock(id) {
  if (unlocked.includes(id)) return; // already have it

  unlocked.push(id);
  const achievement = achievements[id];

  const badge = document.createElement("span");
  badge.className = "achievement";
  badge.textContent = achievement.emoji;
  badge.tabIndex = 0; // lets keyboard users focus it too
  achievementsBox.append(badge);

  // Show the achievement's name in the top bar on hover
  const showCaption = () => (achievementCaption.textContent = achievement.name);
  const hideCaption = () => (achievementCaption.textContent = "");
  badge.addEventListener("mouseenter", showCaption);
  badge.addEventListener("mouseleave", hideCaption);
  badge.addEventListener("focus", showCaption);
  badge.addEventListener("blur", hideCaption);
}

// Songs //

const player = new Audio();
let playingId = null;

function addSongButton(songId) {
  const button = document.createElement("button");
  button.className = "option song";
  button.dataset.song = songId;
  answersBox.append(button);
  updateSongButtons();
  button.addEventListener("click", () => playSong(songId));
}

function playSong(songId) {
  // Clicking the song that's already playing stops it
  if (playingId === songId) {
    player.pause();
    playingId = null;
    updateSongButtons();
    return;
  }

  player.src = songs[songId].file;
  player
    .play()
    .then(() => {
      playingId = songId;
      unlock("dj");
      updateSongButtons();
    })
    .catch(() => {
      caption.textContent = "Couldn't play " + songs[songId].file;
    });
}

player.addEventListener("ended", () => {
  playingId = null;
  updateSongButtons();
});

function updateSongButtons() {
  document.querySelectorAll(".song").forEach((button) => {
    const songId = button.dataset.song;
    const icon = songId === playingId ? "⏸" : "▶";
    button.textContent = icon + " " + songs[songId].title;
  });
}

// Start the game //

showScene("start");
