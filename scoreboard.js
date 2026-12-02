document.addEventListener("DOMContentLoaded", () => {
  const matches = document.getElementById("matches");
  const moves = document.getElementById("moves");
  const restartBtn = document.getElementById("restartBtn");
  const footer = document.getElementById("footer");

  const move1 = JSON.parse(localStorage.getItem("move1"));
  const match1 = JSON.parse(localStorage.getItem("match1"));
  const move2 = JSON.parse(localStorage.getItem("move2"));
  const match2 = JSON.parse(localStorage.getItem("match2"));
  const move3 = JSON.parse(localStorage.getItem("move3"));
  const match3 = JSON.parse(localStorage.getItem("match3"));
  const move4 = JSON.parse(localStorage.getItem("move4"));
  const match4 = JSON.parse(localStorage.getItem("match4"));

  if (document.referrer.includes("level4.html")) {
    moves.textContent = move4;
    matches.textContent = match4 + " / 12";
    restartBtn.addEventListener("click", () => {
      localStorage.removeItem("status4");
      localStorage.removeItem("level");
      window.location.href = "level4.html";
    });
    footer.textContent = match4 + " pairs found—keep those eyes peeled!";
  } else if (document.referrer.includes("level3.html")) {
    moves.textContent = move3;
    matches.textContent = match3 + " / 10";
    restartBtn.addEventListener("click", () => {
      localStorage.removeItem("status3");
      window.location.href = "level3.html";
    });
    footer.textContent = match3 + " pairs found—keep those eyes peeled!";
  } else if (document.referrer.includes("level2.html")) {
    moves.textContent = move2;
    matches.textContent = match2 + " / 8";
    restartBtn.addEventListener("click", () => {
      localStorage.removeItem("status2");
      window.location.href = "level2.html";
    });
    footer.textContent = match2 + " pairs found—keep those eyes peeled!";
  } else if (document.referrer.includes("level1.html")) {
    moves.textContent = move1;
    matches.textContent = match1 + " / 6";
    restartBtn.addEventListener("click", () => {
      localStorage.removeItem("status1");
      localStorage.removeItem("level");
      window.location.href = "level1.html";
    });
    footer.textContent = match1 + " pairs found—keep those eyes peeled!";
  }
});
