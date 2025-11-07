function restar() {
    let n1 = parseFloat(document.getElementById("num1").value);
    let n2 = parseFloat(document.getElementById("num2").value);

    if (isNaN(n1) || isNaN(n2)) {
        document.getElementById("resultado").innerHTML = "Por favor, ingresa números válidos";
        return;
    }

    let resta = n1 - n2;
    document.getElementById("resultado").innerHTML = "Resultado: " + resta;
}