const music =
document.getElementById("BGM")

document.addEventListener("click", () => {
  music.play();
}, {once:true});