const form = document.getElementById('passwordForm');
if (form) {
  const screen = document.getElementById('passwordScreen');
  const birthday = document.getElementById('birthdayPage');
  const input = document.getElementById('passwordInput');
  const message = document.getElementById('passwordMessage');
  const song = document.getElementById('pageOneSong');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (input.value === '0812') {
      screen.classList.add('hidden');
      birthday.classList.remove('hidden');
      try { await song.play(); } catch (_) {
        message.textContent = 'Tap anywhere to start the birthday song 🎵';
        document.addEventListener('click', () => song.play().catch(() => {}), { once: true });
      }
    } else {
      message.textContent = 'Oops! That code is not correct. Try again, please 💗';
      input.value = '';
      input.focus();
    }
  });
}
// Stop any page-one audio before leaving; the song exists only on index.html.
window.addEventListener('pagehide', () => {
  const song = document.getElementById('pageOneSong');
  if (song) { song.pause(); song.currentTime = 0; }
});



document.addEventListener("play", function (event) {
    if (event.target.tagName === "VIDEO") {
        document.querySelectorAll("video").forEach(function (video) {
            if (video !== event.target) {
                video.pause();
            }
        });
    }
}, true);
