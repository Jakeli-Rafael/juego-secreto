let numeroSecreto = 0;

let intentos = 0;

let listaNumerosSorteados = [];

let numeroMaximo = 10;



console.log(numeroSecreto);



function asignarTextosElemento(elemento, texto) {

    let elementoHTML = document.querySelector(elemento);

    elementoHTML.innerHTML = texto;

}



function verificarIntento() {

    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);





    if (numeroDeUsuario === numeroSecreto) {

        asignarTextosElemento('p', `Acertaste el número en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);

        document.getElementById('reiniciar').removeAttribute('disabled');

    } else {

        //El usuario no acertó.

        if (numeroDeUsuario > numeroSecreto) {

            asignarTextosElemento('p', 'El número secreto es menor');



        } else {

            asignarTextosElemento('p', 'El número secreto es mayor');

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

    // Si el numero generado esta incluido en la lista

    if (listaNumerosSorteados.length == numeroMaximo) {

        asignarTextosElemento('p', 'Ya se sortearon todos los números posibles');

    } else {

        if (listaNumerosSorteados.includes(numeroGenerado)) {

            return generarNumeroSecreto()

        } else {

            listaNumerosSorteados.push(numeroGenerado);

            return numeroGenerado;

        }

    }





}



function condicionesIniciales() {



    asignarTextosElemento('h1', 'Juego del número secreto!');

    asignarTextosElemento('p', `Indica un número del 1 al ${numeroMaximo}`);

    numeroSecreto = generarNumeroSecreto();

    intentos = 1;



}



function reiniciarJuego() {

    //limpiar caja

    limpiarCaja();

    //Indicar mensaje de intervalos de números

    //Generar el número aleatorio

    //Inicializar el número intentos

    condicionesIniciales();

    //Desabilitar el botón de nuevo juego

    document.querySelector('#reiniciar').setAttribute('disabled', 'true');

}



asignarTextosElemento('h1', 'Juego del número secreto!');

asignarTextosElemento('p', `Indica un número del 1 al ${numeroMaximo}`);