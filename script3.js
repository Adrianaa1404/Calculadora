function multiplicar() {

    let num1 = Number(document.getElementById("numero1").value);
    let num2 = Number(document.getElementById("numero2").value);

    let multiplicar = num1 * num2;

    document.getElementById("resultado").innerHTML = "Resultado: " + multiplicar;
}