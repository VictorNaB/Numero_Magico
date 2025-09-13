let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 100;

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    // Restringir números negativos y mayores a 100
    if (numeroDeUsuario < 1 || numeroDeUsuario > 100 || isNaN(numeroDeUsuario)) {
        asignarTextoElemento('p', 'Ya no hay marcha atras ingresa un número entre 1 y 100.');
        limpiarCaja();
        return;
    }
    if (intentos > 10) {
        asignarTextoElemento('p', 'Has Perdido alcanzaste el máximo de 10 intentos asume las consecuencias. El número secreto era ' + numeroSecreto + '.');
        document.getElementById('reiniciar').removeAttribute('disabled');
        return;
    }
    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p', `Felicidades, acertaste el numero en ${intentos} ${(intentos === 1) ? 'Intento' : 'Intentos'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        //El usuario no acerto
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento('p', 'El numero secreto es menor pierdes territorio');
        } else {
            asignarTextoElemento('p', 'El numero secreto es mayor pierdes territorio');
        }
        intentos++;
        limpiarCaja();
    }
    return;
}

function limpiarCaja() {
    document.querySelector('#valorUsuario').value = '';
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    //Si ya sorteamos todos los numeros
    if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento('p', 'Ya se sortearon todos los numeross posibles');
    } else {
        // Si el numero generado esta incluido en la lista
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto();
        } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function condicionesIniciales() {
    asignarTextoElemento('h1', 'Bienvenido a No Game no Life');
    asignarTextoElemento('p', `Bienvenido. Lo siguiente que enfrentarás no es un simple pasatiempo, 
    es un juego donde tu territorio está en riesgo. Dispondrás únicamente de 10 oportunidades para demostrar tu ingenio. 
    Cada vez que falles, perderás una parte de tu dominio… hasta quedar sin nada.
    Si crees tener el valor y la mente afilada, presiona el botón de Iniciar.
    Si no estás preparado… abandona ahora mismo, cobarde. El rango del desafío es del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego() {
    //limpiar caja
    limpiarCaja();
    //Indiacar mensaje de intervalos de numero de numeros
    condicionesIniciales();
    //Generar el numero aleatorio
    //inicializar el numero de intentos
    condicionesIniciales();
    //Deshabilitar el boton de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled', 'true');

}

condicionesIniciales();

// Permitir usar Enter para verificar intento
document.getElementById('valorUsuario').addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        verificarIntento();
    }
});