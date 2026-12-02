document.addEventListener("DOMContentLoaded", () => {
  const playBtn = document.getElementById("playNowBtn");

  playBtn.addEventListener("click", () => {
    window.location.href = "home.html";
  });
});
