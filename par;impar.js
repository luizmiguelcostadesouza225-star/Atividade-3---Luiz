function verificar() {

    let number = document.getElementById("number").value;
    let valor = document.getElementById("valor");

    if (number % 2 == 0) {
        valor.innerHTML = "O number é PAR.";
    } else {
        valor.innerHTML = "O number é ÍMPAR.";
    }

}