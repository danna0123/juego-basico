let puntos = 0;
let aciertos = 0;

function iniciar() {
    puntos = 0;
    aciertos = 0;
    jugar();
}

function jugar() {
    let numero = Math.floor(Math.random() * 10) + 1;
    let respuesta = prompt("Adivina un numero del 1 al 10:\nPuntos: " + puntos + " | Aciertos: " + aciertos);
    
    if (respuesta === null) {
        mostrarResumen();
        return;
    }
    
    respuesta = parseInt(respuesta);
    
    if (respuesta === numero) {
        aciertos++;
        puntos += 10;
        alert("Correcto! Numero: " + numero + "\nGanaste 10 puntos");
    } else {
        alert("Incorrecto! Numero: " + numero);
    }
    
    let continuar = prompt("Deseas jugar otra ronda?\n\nsi o no");
    
    if (continuar === null || continuar.toLowerCase().trim() === "no") {
        mostrarResumen();
    } else {
        jugar();
    }
}

function mostrarResumen() {
    console.log("Juego Terminado\n\nAciertos: " + aciertos + "\nPuntos Totales: " + puntos);
}
