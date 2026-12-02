document.addEventListener("DOMContentLoaded", () => {
  const nextLevel = document.getElementById("nextLevel");
  const virtualGarden = document.getElementById("virtualGarden");
  const earnedReward = document.getElementById("earnedreward");
  const restartBtn = document.getElementById("restartBtn");
  const nextPage = new URLSearchParams(window.location.search).get("next");
  const allowPages = [
    "level1.html",
    "level2.html",
    "level3.html",
    "level4.html",
  ];
  nextLevel.addEventListener("click", () => {
    nextLevel.href = allowPages.includes(nextPage)
      ? `./${nextPage}`
      : "./index.html";
  });

  if (document.referrer.includes("level1.html")) {
    earnedReward.textContent = "🌱 🌿 🍀";

    virtualGarden.addEventListener("click", () => {
      window.location.href = "mygarden.html";
    });
    restartBtn.addEventListener("click", () => {
      localStorage.removeItem("status1");
      window.location.href = "level1.html";
    });
  } else if (document.referrer.includes("level2.html")) {
    earnedReward.textContent = "🌸 🌻 🌷";

    virtualGarden.addEventListener("click", () => {
      window.location.href = "mygarden.html";
    });
    restartBtn.addEventListener("click", () => {
      localStorage.removeItem("status2");
      window.location.href = "level2.html";
    });
  } else if (document.referrer.includes("level3.html")) {
    earnedReward.textContent = "🦋 🐞 🐝";

    virtualGarden.addEventListener("click", () => {
      window.location.href = "mygarden.html";
    });
    restartBtn.addEventListener("click", () => {
      localStorage.removeItem("status3");
      window.location.href = "level3.html";
    });
  }
});
