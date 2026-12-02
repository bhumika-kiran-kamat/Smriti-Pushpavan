document.addEventListener("DOMContentLoaded", () => {
  const mygardenBtn = document.getElementById("opengarden");
  const level2 = document.getElementById("level2");
  const level3 = document.getElementById("level3");
  const level4 = document.getElementById("level4");
  mygardenBtn.addEventListener("click", () => {
    window.location.href = "mygardenhome.html";
  });
  level2.addEventListener("click", () => {
    if (localStorage.getItem("status1") === "true") {
      window.location.href = "./level2.html";
    } else {
      alert("complete previous levels");
    }
  });
  level3.addEventListener("click", () => {
    if (
      localStorage.getItem("status1") === "true" &&
      localStorage.getItem("status2") === "true"
    ) {
      window.location.href = "./level3.html";
    } else {
      alert("complete previous levels");
    }
  });
  level4.addEventListener("click", () => {
    if (
      localStorage.getItem("status1") === "true" &&
      localStorage.getItem("status2") === "true" &&
      localStorage.getItem("status3") === "true"
    ) {
      window.location.href = "./level4.html";
    } else {
      alert("complete previous levels");
    }
  });
});
