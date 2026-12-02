document.addEventListener("DOMContentLoaded", () => {
  const myGarden = document.getElementById("myGarden");

  if (
    localStorage.getItem("status4") === "true" &&
    localStorage.getItem("status3") === "true" &&
    localStorage.getItem("status2") === "true" &&
    localStorage.getItem("status1") === "true"
  ) {
    const image = document.createElement("img");
    image.src = "assets/mygarden4.png";
    image.className = "w-full min-h-screen h-full";
    myGarden.appendChild(image);
  } else if (
    localStorage.getItem("status3") === "true" &&
    localStorage.getItem("status2") === "true" &&
    localStorage.getItem("status1") === "true"
  ) {
    const image = document.createElement("img");
    image.src = "assets/mygarden3.png";
    image.className = "w-full min-h-screen h-full";
    myGarden.appendChild(image);
  } else if (
    localStorage.getItem("status2") === "true" &&
    localStorage.getItem("status1") === "true"
  ) {
    const image = document.createElement("img");
    image.src = "assets/mygarden2.png";
    image.className = "w-full min-h-screen h-full";
    myGarden.appendChild(image);
  } else if (localStorage.getItem("status1") === "true") {
    const image = document.createElement("img");
    image.src = "assets/mygarden1.png";
    image.className = "w-full min-h-screen h-full";
    myGarden.appendChild(image);
  } else {
    const image = document.createElement("img");
    image.src = "assets/mygarden0.png";
    image.className = "w-full min-h-screen h-full";
    myGarden.appendChild(image);
  }
});
