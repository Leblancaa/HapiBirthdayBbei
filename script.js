// Download the pictures early so they are ready on slower phone connections.
["gifs/crocodile.gif", "gifs/frog.gif", "gifs/wolf.gif", "gifs/closing.gif",
 "images/cover.png", "images/galaxy.jpg",
 "images/1.jpg", "images/2.jpg", "images/3.jpg", "images/4.jpg"
].forEach(src => { new Image().src = src; });

// Shows the loading screen, then starts the happy birthday animation.
document.addEventListener("DOMContentLoaded", () => {
  const LOADING_TIME = 4000; // milliseconds
  const loading = document.querySelector(".loading-screen");

  setTimeout(() => {
    loading?.remove();
    window.startBirthdayIntro({
      onComplete: () => window.startFinale()
    });
  }, LOADING_TIME);
});

// Discourage peeking: block right-click and the inspect / view-source shortcuts.
document.addEventListener("contextmenu", event => event.preventDefault());

document.addEventListener("keydown", event => {
  const key = event.key.toLowerCase();
  const code = event.code.replace("Key", "").toLowerCase();
  const inspect = (event.ctrlKey && event.shiftKey && ["i", "j", "c"].includes(code)) ||
                  (event.metaKey && event.altKey && ["i", "j", "c"].includes(code));
  const source = (event.ctrlKey || event.metaKey) && ["u", "s"].includes(key);

  if (key === "f12" || inspect || source) event.preventDefault();
}, true);
