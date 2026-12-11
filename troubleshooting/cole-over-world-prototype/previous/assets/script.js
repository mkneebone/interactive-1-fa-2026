// ---------- Story ----------

const storyBox = document.querySelector("#story");
const answersBox = document.querySelector("#answers");
const sceneBox = document.querySelector("#scene");
const map = document.querySelector("#map");

function showScene(name) {
  const scene = story[name];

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
    button.addEventListener("click", () => showScene(option.next));
    answersBox.append(button);
  });

  storyBox.scrollTop = 0;
}

showScene("start");

// ---------- Inventory ----------

const slots = document.querySelectorAll(".slot");
const caption = document.querySelector("#caption");
let selected = slots[0];

function showName(slot) {
  caption.textContent = slot.dataset.name || "";
}

function select(slot) {
  selected.classList.remove("selected");
  slot.classList.add("selected");
  selected = slot;
  showName(slot);
}

slots.forEach((slot) => {
  slot.addEventListener("click", () => select(slot));
  slot.addEventListener("mouseenter", () => showName(slot));
  slot.addEventListener("mouseleave", () => showName(selected));
});

select(slots[0]);
