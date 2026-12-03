


// BOTON COMPROBAR
document.getElementById("btnComprobar").addEventListener("click", comprobarNumero);

// BOTON LIMPIAR
document.getElementById("btnLimpiar").addEventListener("click", limpiarFormulario);

// LIMPIAR RESULTADO CUANDO SE ESCRIBE OTRO DATO
document.getElementById("numero").addEventListener("input", function() {
    document.getElementById("resultado").innerHTML = "";
});

// PERMITIR COMPROBAR CON ENTER
document.getElementById("numero").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        comprobarNumero();
    }
});


function comprobarNumero() {

    // ENTRADAS
    let numero = document.getElementById("numero").value.trim();
    let resultado = document.getElementById("resultado");

    // VALIDACION DE CAMPO VACIO
    if (numero === "") {
        mostrarError("El campo esta vacio. Ingresa un numero.");
        return;
    }

    // VALIDACION DE LETRAS, SIMBOLOS Y ESPACIOS
    if (!/^[0-9]+$/.test(numero)) {
        mostrarError("Entrada no valida. Escribe solamente numeros enteros positivos.");
        return;
    }

    

    // CONVERTIR A NUMERO
    numero = Number(numero);

    // VALIDACION DE NUMERO SEGURO
    if (!Number.isSafeInteger(numero)) {
        mostrarError("El numero ingresado es demasiado grande.");
        return;
    }

    // VALIDACION DE LIMITE DE PROCESAMIENTO
    if (numero > 1000000000) {
        mostrarError("El numero supera el limite permitido de 1,000,000,000.");
        return;
    }

   
    // GUARDAR ULTIMO NUMERO
    ultimoNumero = numero;

    // VALIDACION DEL CERO
    if (numero === 0) {
        resultado.innerHTML =
            "<h3>El numero 0 no es primo ni compuesto</h3>" +
            "<p>Porque los numeros primos y compuestos deben ser enteros mayores que 1.</p>" +
            "<p>El cero no cumple esta condicion.</p>";

        resultado.className = "especial";
        return;
    }

    // VALIDACION DEL UNO
    if (numero === 1) {
        resultado.innerHTML =
            "<h3>El numero 1 no es primo ni compuesto</h3>" +
            "<p>Porque solamente tiene un divisor positivo: el 1.</p>" +
            "<p>Un numero primo necesita exactamente dos divisores positivos diferentes.</p>";

        resultado.className = "especial";
        return;
    }

    // PROCESO: BUSCAR TODOS LOS DIVISORES
    let divisores = [];

    for (let i = 1; i <= Math.sqrt(numero); i++) {

        if (numero % i === 0) {

            divisores.push(i);

            // BUSCAR EL DIVISOR COMPLEMENTARIO
            let otroDivisor = numero / i;

            if (otroDivisor !== i) {
                divisores.push(otroDivisor);
            }
        }
    }

    // ORDENAR DIVISORES
    divisores.sort(function(a, b) {
        return a - b;
    });

    // CONTAR DIVISORES
    let cantidad = divisores.length;

    // MOSTRAR DIVISORES
    let listaDivisores = divisores.join(", ");

    // RESULTADO: NUMERO PRIMO
    if (cantidad === 2) {

        resultado.innerHTML =
            "<h3>" + numero + " ES UN NUMERO PRIMO</h3>" +

            "<p class='explicacion'>" +
            "Porque solamente tiene dos divisores exactos:</p>" +

            "<p class='divisores'>" + listaDivisores + "</p>" +

            "<p class='explicacion'>" +
            "Cantidad de divisores: " + cantidad + "</p>" +

            "<p class='explicacion'>" +
            "Comprobacion: " + numero + " / 1 = " + numero +
            " y " + numero + " / " + numero + " = 1.</p>" +

            "<p class='explicacion'>" +
            "Por eso solamente puede dividirse exactamente entre 1 y el mismo numero.</p>";

        resultado.className = "primo";

    } else {

        // BUSCAR UN DIVISOR PROPIO
        let divisor = divisores[1];
        let cociente = numero / divisor;

        // RESULTADO: NUMERO COMPUESTO
        resultado.innerHTML =
            "<h3>" + numero + " ES UN NUMERO COMPUESTO</h3>" +

            "<p class='explicacion'>" +
            "Porque tiene mas de dos divisores exactos:</p>" +

            "<p class='divisores'>" + listaDivisores + "</p>" +

            "<p class='explicacion'>" +
            "Cantidad de divisores: " + cantidad + "</p>" +

            "<p class='explicacion'>" +
            "Comprobacion: " + numero + " / " + divisor +
            " = " + cociente + ".</p>" +

            "<p class='explicacion'>" +
            "Esto demuestra que puede dividirse exactamente entre otros numeros ademas de 1 y el mismo numero.</p>";

        resultado.className = "compuesto";
    }
}


// FUNCION PARA MOSTRAR ERRORES
function mostrarError(mensaje) {

    let resultado = document.getElementById("resultado");

    resultado.innerHTML = "<h3>" + mensaje + "</h3>";
    resultado.className = "error";
}


// FUNCION PARA LIMPIAR EL FORMULARIO
function limpiarFormulario() {

    document.getElementById("numero").value = "";
    document.getElementById("resultado").innerHTML = "";


}
