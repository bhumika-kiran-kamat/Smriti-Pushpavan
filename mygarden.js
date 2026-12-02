document.addEventListener("DOMContentLoaded", () => {
  const myGarden = document.getElementById("myGarden");
  const completedLevels = JSON.parse(localStorage.getItem("level")) || [];
  if (completedLevels.includes(4)) {
    image = document.createElement("img");
    image.src = "assets/mygarden4.png";
    image.className = "w-full min-h-screen h-full";
    myGarden.appendChild(image);
  } else if (completedLevels.includes(3)) {
    image = document.createElement("img");
    image.src = "assets/mygarden3.png";
    image.className = "w-full min-h-screen h-full";
    myGarden.appendChild(image);
  } else if (completedLevels.includes(2)) {
    image = document.createElement("img");
    image.src = "assets/mygarden2.png";
    image.className = "w-full min-h-screen h-full";
    myGarden.appendChild(image);
  } else if (completedLevels.includes(1)) {
    image = document.createElement("img");
    image.src = "assets/mygarden1.png";
    image.className = "w-full min-h-screen h-full";
    myGarden.appendChild(image);
  }
});
