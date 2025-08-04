console.log("prueba")

// Variables
const palabras = ["javascript", "programar", "juego", "computadora", "codigo"];
let palabraActual = "";
let palabraOculta = [];
let intentosFallidos = 0;
let errores = [];

// Estructura Html
document.body.innerHTML = `
    <h1>Encuentra la Palabra Oculta</h1>
    <div id="palabra"></div>
    <br><br>
    <input type="text" id="letra" maxlength="1" placeholder="Letra">
    <br><br>
    <button id="verificar">Verificar</button>
    <button id="random">Random</button>
    <br><br>
    <div id="intentos">Tries: 0 / 6</div>
    <div id="errores">Mistakes: </div>
`;

// Referencias
const palabraEl = document.getElementById("palabra");
const letraInputEl = document.getElementById("letra");
const btnVerificarEl = document.getElementById("verificar");
const btnRandomEl = document.getElementById("random");
const intentosEl = document.getElementById("intentos");
const erroresEl = document.getElementById("errores");

// Funciones

function iniciarJuego() {
  intentosFallidos = 0;
  errores = [];
  palabraActual = palabras[Math.floor(Math.random() * palabras.length)];
  palabraOculta = Array(palabraActual.length).fill("_");
  
  palabraEl.textContent = palabraOculta.join(" ");
  intentosEl.textContent = `Tries: ${intentosFallidos} / 6`;
  erroresEl.textContent = `Mistakes: ${errores.join(", ")}`;
  letraInputEl.value = "";
}

function verificarLetra() {
  let letra = letraInputEl.value.toLowerCase();

  // Validar si es letra
  if (letra.length !== 1) {
    alert("Por favor ingresa una sola letra válida");
    return;
  }

  // Si la letra está en la palabra
  if (palabraActual.includes(letra)) {
    for (let i = 0; i < palabraActual.length; i++) {
      if (palabraActual[i] === letra) {
        palabraOculta[i] = letra;
      }
    }
  } 
  // Si la letra no esta
  else {
    if (!errores.includes(letra)) { // evita repetir errores
      intentosFallidos++;
      errores.push(letra);
    }
  }

  // actualiza pantalla
  palabraEl.textContent = palabraOculta.join(" ");
  intentosEl.textContent = `Tries: ${intentosFallidos} / 6`;
  erroresEl.textContent = `Mistakes: ${errores.join(", ")}`;
  letraInputEl.value = "";

    // Verificar si ganó o perdio
  if (!palabraOculta.includes("_")) {
    alert("🎉 ¡Ganaste!");
    iniciarJuego();
  }
  if (intentosFallidos >= 6) {
    alert(`💀 Game Over. La palabra era: ${palabraActual}`);
    iniciarJuego();
  }
}

// botones
btnVerificarEl.addEventListener("click", verificarLetra);
btnRandomEl.addEventListener("click", iniciarJuego)


iniciarJuego();




