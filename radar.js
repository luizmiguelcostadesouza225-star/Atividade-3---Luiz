function verificarVelocidade() {

let inPermição = document.getElementById("inPermição")
let inTransmissor = document.getElementById("inTransmissor")
let outResultado = document.getElementById("outResultado")

let permição = Number(inPermição.value)
let transmissor = Number(inTransmissor.value)

let limite = permição * 1.2

if (transmissor <= permição) {
    outResultado.textContent = "Sem Multa"
} else if (transmissor <= limite) {
    outResultado.textContent = "Multa Leve"
} else {
    outResultado.textContent = "Multa Grave"
}

}

let verificar = document.getElementById("verificar")
verificar.addEventListener("click", verificarVelocidade)