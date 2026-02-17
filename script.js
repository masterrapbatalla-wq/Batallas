const formatos = ["2x2", "4x4", "8x8", "30 segundos", "60 segundos"];

const tematicas = [

"Amor","Barrio","Dinero","Futuro","Infancia",

"Dios","Tecnología","Calle","Miedo","Sueños",

"Fama","Poder","Mentira","Verdad","Familia"

];

let nombre1, nombre2;

let formatoElegido = "";

let conTematica = false;

let temaElegido = "";

// IR A FORMATO

function irFormato(){

  nombre1 = document.getElementById("name1").value;

  nombre2 = document.getElementById("name2").value;

  if(nombre1 === "" || nombre2 === ""){

    alert("Ingresa los dos nombres");

    return;

  }

  document.getElementById("nombresSection").classList.add("hidden");

  document.getElementById("formatoSection").classList.remove("hidden");

  document.getElementById("formatoOpciones").innerHTML = `

    <button onclick="elegirFormato()">Elegir</button>

    <button onclick="formatoAleatorio()">Aleatorio</button>

  `;

}

// VOLVER

function volverNombres(){

  document.getElementById("formatoSection").classList.add("hidden");

  document.getElementById("nombresSection").classList.remove("hidden");

}

function volverFormato(){

  document.getElementById("tematicaSection").classList.add("hidden");

  document.getElementById("formatoSection").classList.remove("hidden");

}

function volverTematica(){

  document.getElementById("resumenSection").classList.add("hidden");

  document.getElementById("tematicaSection").classList.remove("hidden");

}

// FORMATO

function elegirFormato(){

  let botones = "";

  formatos.forEach(f=>{

    botones += `<button onclick="seleccionarFormato('${f}')">${f}</button>`;

  });

  document.getElementById("formatoOpciones").innerHTML = botones;

}

function seleccionarFormato(f){

  formatoElegido = f;

  avanzarTematica();

}

function formatoAleatorio(){

  formatoElegido = formatos[Math.floor(Math.random()*formatos.length)];

  document.getElementById("formatoOpciones").innerHTML = `

    <div class="opcion-blanca">${formatoElegido}</div>

    <button onclick="avanzarTematica()">Avanzar</button>

  `;

}

function avanzarTematica(){

  document.getElementById("formatoSection").classList.add("hidden");

  document.getElementById("tematicaSection").classList.remove("hidden");

  document.getElementById("tematicaOpciones").innerHTML = `

    <button onclick="sinTematica()">Sin temática</button>

    <button onclick="conTematicaFuncion()">Con temática</button>

  `;

}

// TEMÁTICA

function sinTematica(){

  conTematica = false;

  mostrarResumen();

}

function conTematicaFuncion(){

  conTematica = true;

  document.getElementById("tematicaOpciones").innerHTML = `

    <button onclick="elegirTematica()">Elegir</button>

    <button onclick="tematicaAleatoria()">Aleatorio</button>

  `;

}

function elegirTematica(){

  let botones = "";

  tematicas.forEach(t=>{

    botones += `<button onclick="seleccionarTematica('${t}')">${t}</button>`;

  });

  document.getElementById("tematicaOpciones").innerHTML = botones;

}

function seleccionarTematica(t){

  temaElegido = t;

  mostrarResumen();

}

function tematicaAleatoria(){

  temaElegido = tematicas[Math.floor(Math.random()*tematicas.length)];

  mostrarResumen();

}

// RESUMEN

function mostrarResumen(){

  document.getElementById("tematicaSection").classList.add("hidden");

  document.getElementById("resumenSection").classList.remove("hidden");

  let texto = `

  <span class="opcion-blanca">🔥 ${nombre1} vs ${nombre2} 🔥</span>

  <br><br>

  <span class="amarillo">Formato:</span> 

  <span class="opcion-blanca">${formatoElegido}</span>

  <br><br>

  <span class="amarillo">Temática:</span> 

  <span class="opcion-blanca">

  ${conTematica ? temaElegido : "Sin temática"}

  </span>

  `;

  document.getElementById("resumenTexto").innerHTML = texto;

}

// INICIAR

function empezarBatalla(){

  document.getElementById("resumenSection").classList.add("hidden");

  document.getElementById("inicioBatalla").classList.remove("hidden");

  let empieza = Math.random() < 0.5 ? nombre1 : nombre2;

  document.getElementById("quienEmpieza").innerHTML =

  `🔥 Empieza: ${empieza} 🔥`;

}