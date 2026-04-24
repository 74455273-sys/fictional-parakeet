function verificar() {
  let r1 = document.getElementById("p1").value.toLowerCase();
  let r2 = document.getElementById("p2").value;

  if (r1 === "colegio" && r2 === "15") {
    document.getElementById("login").style.display = "none";
    document.getElementById("main").style.display = "block";
    document.getElementById("musica").play();
  } else {
    alert("Respuestas incorrectas 💔");
  }
}

function abrir() {
  document.querySelector(".tapa").style.transform = "rotateX(180deg)";
  document.getElementById("carta").classList.add("mostrar");
}

/* corazones */
setInterval(() => {
  let c = document.createElement("span");
  c.innerHTML = "❤️";
  c.style.left = Math.random() * 100 + "vw";
  c.style.fontSize = Math.random() * 20 + 10 + "px";

  document.querySelector(".corazones").appendChild(c);

  setTimeout(() => c.remove(), 5000);
}, 300);