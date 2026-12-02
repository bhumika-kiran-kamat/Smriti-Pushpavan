document.addEventListener("DOMContentLoaded", () => {
  const matches = document.getElementById("matches");
  const moves = document.getElementById("moves");
  const restartBtn = document.getElementById("restartBtn");
  const footer = document.getElementById("footer");

  const params = new URLSearchParams(window.location.search);
  const level = params.get("levels");

  const move1 = JSON.parse(localStorage.getItem("move1"));
  const match1 = JSON.parse(localStorage.getItem("match1"));
  const move2 = JSON.parse(localStorage.getItem("move2"));
  const match2 = JSON.parse(localStorage.getItem("match2"));
  const move3 = JSON.parse(localStorage.getItem("move3"));
  const match3 = JSON.parse(localStorage.getItem("match3"));
  const move4 = JSON.parse(localStorage.getItem("move4"));
  const match4 = JSON.parse(localStorage.getItem("match4"));

  if (level === "4") {
    moves.textContent = move4;
    matches.textContent = match4 + " / 12";
    restartBtn.addEventListener("click", () => {
      localStorage.removeItem("status4");
      window.location.href = "level4.html";
    });
    footer.textContent = match4 + " pairs found";
  } else if (level === "3") {
    moves.textContent = move3;
    matches.textContent = match3 + " / 10";
    restartBtn.addEventListener("click", () => {
      localStorage.removeItem("status3");
      window.location.href = "level3.html";
    });
    footer.textContent = match3 + " pairs found";
  } else if (level === "2") {
    moves.textContent = move2;
    matches.textContent = match2 + " / 8";
    restartBtn.addEventListener("click", () => {
      localStorage.removeItem("status2");
      window.location.href = "level2.html";
    });
    footer.textContent = match2 + " pairs found";
  } else if (level === "1") {
    moves.textContent = move1;
    matches.textContent = match1 + " / 6";
    restartBtn.addEventListener("click", () => {
      localStorage.removeItem("status1");
      localStorage.removeItem("level");
      window.location.href = "level1.html";
    });
    footer.textContent = match1 + " pairs found";
  }
});
