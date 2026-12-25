(() => {
 const audio = document.querySelector("#main-audio");
 const button = document.querySelector("#start-music");
 const status = document.querySelector("#music-status");
 async function startMusic() {
  try {
   await audio.play();
  } catch {
   status.textContent = "Toca reproducir en el control de audio para empezar la canción.";
  }
 }
 function updateControls() {
  const playing = !audio.paused;
  button.textContent = playing ? "La música está sonando ♡" : "Toca para escuchar ♡";
  button.classList.toggle("is-playing", playing);
  if (playing) status.textContent = "La canción sigue mientras recorres las postales.";
 }
 button.addEventListener("click", startMusic);
 audio.addEventListener("play", updateControls);
 audio.addEventListener("pause", updateControls);
 audio.addEventListener("ended", startMusic);
 document.addEventListener("pointerdown", startMusic, {once:true});
 startMusic();
})();