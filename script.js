const preguntaElemento = document.getElementById("pregunta");
const opcionesElemento = document.getElementById("opciones");
const scoreElemento = document.getElementById("score");
const vidasElemento = document.getElementById("vidas");
const nextBtn = document.getElementById("nextBtn");
const gameOver = document.getElementById("gameOver");
const finalScore = document.getElementById("finalScore");
const explicacionElemento = document.getElementById("explicacion");

let preguntaActual = Math.floor(Math.random() * preguntas.length);
let score = 0;
let vidas = 3;

function cargarPregunta() {

  nextBtn.classList.add("hidden");

  explicacionElemento.classList.add("hidden");
  explicacionElemento.innerHTML = "";

  const pregunta = preguntas[preguntaActual];

  preguntaElemento.innerText = pregunta.pregunta;

  opcionesElemento.innerHTML = "";

  pregunta.opciones.forEach(opcion => {

    const boton = document.createElement("button");

    boton.innerText = opcion;

    boton.classList.add("opcion");

    boton.addEventListener("click", () =>
      seleccionarRespuesta(boton, pregunta.correcta)
    );

    opcionesElemento.appendChild(boton);

  });

}

function seleccionarRespuesta(botonSeleccionado, correcta) {

  const botones = document.querySelectorAll(".opcion");

  const pregunta = preguntas[preguntaActual];

  botones.forEach(boton => {

    boton.disabled = true;

    if (boton.innerText === correcta) {
      boton.classList.add("correcta");
    }

  });

  if (botonSeleccionado.innerText === correcta) {

    score += 10;

    scoreElemento.innerText = score;

  } else {

    botonSeleccionado.classList.add("incorrecta");

    vidas--;

    actualizarVidas();

    if (vidas === 0) {

      terminarJuego();

      return;

    }

  }

  explicacionElemento.innerHTML = pregunta.explicacion;

  explicacionElemento.classList.remove("hidden");

  nextBtn.classList.remove("hidden");

}

function actualizarVidas() {

  let corazones = "";

  for (let i = 0; i < vidas; i++) {

    corazones += "❤️";

  }

  vidasElemento.innerText = corazones;

}

nextBtn.addEventListener("click", () => {

  preguntaActual = Math.floor(Math.random() * preguntas.length);

  cargarPregunta();

});

function terminarJuego() {

  document.querySelector(".quiz-box").classList.add("hidden");

  gameOver.classList.remove("hidden");

  finalScore.innerText = score;

}

function reiniciarJuego() {

  preguntaActual = 0;
  score = 0;
  vidas = 3;

  scoreElemento.innerText = 0;

  actualizarVidas();

  gameOver.classList.add("hidden");

  document.querySelector(".quiz-box").classList.remove("hidden");

  cargarPregunta();

}

cargarPregunta();