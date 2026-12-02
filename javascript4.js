document.addEventListener("DOMContentLoaded", () => {
  const backface = document.querySelectorAll(".backface");

  const box = document.querySelectorAll(".box");
  const moves = document.getElementById("moves");
  let matches = document.getElementById("matches");

  const timer = document.getElementById("timer");

  const progressBar = document.getElementById("progress");

  const emoji = [
    "🌴",
    "🏡",
    "🪴",
    "🪨",
    "🕸️",
    "🪺",
    "🌰",
    "🍁",
    "🌵",
    "🌿",
    "🍄",
    "🌳",
  ];
  const emojis = [...emoji, ...emoji];
  const level = JSON.parse(localStorage.getItem("level")) || [];
  let match = 0;
  let move = 0;
  let time = 85;
  let progress = 0;
  let timeFlag = false;
  let firstClick = null;
  let secondClick = null;

  if (localStorage.getItem("status4") === "true") {
    window.location.href = "restart.html?levels=4";
  }
  swap(emojis);

  function flip(box) {
    box.classList.add("rotate-y-180");
  }
  function swap(emojis) {
    backface.forEach((backface, index) => {
      backface.textContent = emojis[index];
    });
    for (let i = 0; i <= emojis.length - 1; i++) {
      let j = Math.floor(Math.random() * (emojis.length - i)) + i;
      [emojis[i], emojis[j]] = [emojis[j], emojis[i]];
    }
    backface.forEach((backface, index) => {
      backface.textContent = emojis[index];
    });
    math(box);
  }
  function math(box) {
    box.forEach((box) => {
      box.addEventListener("click", () => {
        if (timeFlag === false) {
          timeFlag = true;
          const interval = setInterval(() => {
            time--;

            timer.textContent = time + "s";
            if (time <= 0) {
              clearInterval(interval);
              timeFlag = false;
              localstorage();
              window.location.href = "scoreboard.html";
            }
          }, 1000);
        }

        if (firstClick == null) {
          firstClick = box;
          flip(box);
        } else {
          if (box == firstClick) return;
          secondClick = box;
          flip(box);
        }
        if (!firstClick || !secondClick) {
          return;
        }
        if (firstClick && secondClick) {
          move++;

          moves.textContent = move;
        }

        if (
          firstClick.querySelector(".backface").textContent ==
          secondClick.querySelector(".backface").textContent
        ) {
          match++;
          if (match == 12) {
            setTimeout(() => {
              localStorage.setItem("status4", "true");
              localStorage.setItem("status3", "true");
              localStorage.setItem("status2", "true");
              localStorage.setItem("status1", "true");
              level.push(4);
              localstorage();
              window.location.href = "congrats4.html";
            }, 200);
          }
          matches.textContent = match + " / 12";
          progress = (match / 12) * 100;
          progressBar.style.width = progress + "%";

          firstClick.style.pointerEvents = "none";
          secondClick.style.pointerEvents = "none";

          firstClick = null;
          secondClick = null;
        } else {
          let card1 = firstClick;
          let card2 = secondClick;

          setTimeout(() => {
            card1.classList.remove("rotate-y-180");
            card2.classList.remove("rotate-y-180");
            firstClick = null;
            secondClick = null;
          }, 500);
        }
      });
    });
  }
  function localstorage() {
    localStorage.setItem("level", JSON.stringify(level));
    localStorage.setItem("move4", JSON.stringify(move));
    localStorage.setItem("match4", JSON.stringify(match));
  }
});
