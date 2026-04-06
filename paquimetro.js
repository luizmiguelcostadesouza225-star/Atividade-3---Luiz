function calcularTempo() {

    let inResultado = document.getElementById("inResultado")
    let outTempo = document.getElementById("outTempo")
    let outTroco = document.getElementById("outTroco")
    
    let resultado = Number(inResultado.value)
    
    if (resultado < 1) {
        outTempo.textContent = "resultado Insuficiente"
        outTroco.textContent = ""
        return
    }
    
    let tempo
    let troco
    
    if (resultado >= 3) {
        tempo = 120
        troco = valor - 3
    } else if (valor >= 1.75) {
        tempo = 60
        troco = valor - 1.75
    } else {
        tempo = 30
        troco = valor - 1
    }
    
    outTempo.textContent = "Tempo: " + tempo + " minutos"
    outTroco.textContent = "Troco R$: " + troco
    
    }
    
    let efetuar = document.getElementById("efetuar")
    efetuar.addEventListener("click", calcularTempo)