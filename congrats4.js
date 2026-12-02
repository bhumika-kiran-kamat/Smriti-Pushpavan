document.addEventListener("DOMContentLoaded", () => {
  const virtualGarden = document.getElementById("virtualGarden");
  const earnedReward = document.getElementById("earnedreward");
  const restartBtn = document.getElementById("restartBtn");

  if (document.referrer.includes("level4.html")) {
    earnedReward.textContent = "🏆 🌳✨";
    virtualGarden.addEventListener("click", () => {
      window.location.href = "mygarden.html";
    });
    restartBtn.addEventListener("click", () => {
      localStorage.removeItem("status4");
      window.location.href = "level4.html";
    });
  }
});
