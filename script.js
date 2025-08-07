function myfunon() {
  let bulb = document.getElementById("bulb");
  bulb.src = "images/bulb-on.png";
  bulb.classList.add("glow");
}

function myfunoff() {
  let bulb = document.getElementById("bulb");
  bulb.src = "images/bulb-off.png";
  bulb.classList.remove("glow");
}
